import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { readFileSync, realpathSync, mkdtempSync, readdirSync, lstatSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve, join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { MINIMUM_PI_VERSION, isSupportedPiVersion } from "../../../lib/pi-version.mjs";
import { inspectBundledSource } from "../../../lib/pi-bundled-source.mjs";
import {
  createAgentSession,
  createBashTool,
  VERSION,
  DefaultResourceLoader,
  getAgentDir,
  ModelRuntime,
  SessionManager,
  SettingsManager,
} from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

const PROVIDER = "openai-codex";
const PROTOCOL_SCHEMA = "osgk-pi-isolated-review-protocol/v4";
const PROTOCOL_REVISION = "osgk-bundled-review-v4";
const TIMEOUT_MS = 600_000;
const MAX_PACKET_BYTES = 96 * 1024;
const READ_ONLY_TOOLS = ["read", "grep", "find", "ls"] as const;
const STAGE_1_REASONING = ["low", "medium", "high", "xhigh"] as const;
const MAIN_PROGRESS_GUIDANCE = "During longer tool work, briefly update the user on meaningful progress and what comes next. Do not narrate routine tool calls. These updates are informational and do not return control.";

type Dependencies = {
  createAgentSession: typeof createAgentSession;
  DefaultResourceLoader: typeof DefaultResourceLoader;
  getAgentDir: typeof getAgentDir;
  ModelRuntime: typeof ModelRuntime;
  SessionManager: typeof SessionManager;
  SettingsManager: typeof SettingsManager;
};

const DEFAULT_DEPENDENCIES: Dependencies = {
  createAgentSession,
  DefaultResourceLoader,
  getAgentDir,
  ModelRuntime,
  SessionManager,
  SettingsManager,
};

const PROFILES = {
  "stage-1-reviewer": {
    label: "Stage 1 Advisory",
    instruction:
      "Review only the frozen packet and referenced repository files. Challenge correctness, completeness, safety, evidence, and simpler alternatives. Do not mutate anything. Return exactly one advisory result beginning with 'Stage 1 Advisory:'.",
  },
} as const;

type Profile = keyof typeof PROFILES;

async function assertCompatibleProject(cwd: string) {
  let protocol: any;
  try {
    protocol = JSON.parse(readFileSync(resolve(cwd, ".openspec-kit/config/pi-isolated-review-protocol.json"), "utf8"));
  } catch {
    throw new Error("compatible-osgk-protocol-unavailable");
  }
  if (protocol?.schema !== PROTOCOL_SCHEMA || protocol?.contractRevision !== PROTOCOL_REVISION || protocol?.extension?.entry !== ".pi/extensions/osgk.ts" || protocol?.extension?.source !== ".openspec-kit/pi/package/extensions/index.ts" || protocol?.provider !== PROVIDER || protocol?.minimumPiVersion !== MINIMUM_PI_VERSION || protocol?.piVersion !== undefined) {
    throw new Error("incompatible-osgk-protocol");
  }
  if (!Array.isArray(protocol.profiles) || protocol.profiles.length !== Object.keys(PROFILES).length || !Object.keys(PROFILES).every((profile) => protocol.profiles.includes(profile))) {
    throw new Error("incompatible-osgk-profiles");
  }
  if (!isSupportedPiVersion(VERSION)) throw new Error("unsupported-pi-version");
  if (realpathSync(fileURLToPath(import.meta.url)) !== realpathSync(resolve(cwd, protocol.extension.source))) {
    throw new Error("bundled-extension-source-mismatch");
  }
  await inspectBundledSource(cwd);
  return protocol;
}

function assertInput(packet: string, profile: Profile, model: string, reasoning: string) {
  const fixed = PROFILES[profile];
  if (!fixed) throw new Error("unsupported-profile");
  if (!packet.trim() || Buffer.byteLength(packet, "utf8") > MAX_PACKET_BYTES) throw new Error("invalid-packet");
  const supported = typeof model === "string" && model.length > 0 && model === model.trim()
    && STAGE_1_REASONING.includes(reasoning as any);
  if (!supported) throw new Error("unsupported-profile-configuration");
  return fixed;
}

function assistantText(messages: any[]): string {
  const message = [...messages].reverse().find((entry) => entry?.role === "assistant");
  return (message?.content ?? [])
    .filter((entry: any) => entry?.type === "text")
    .map((entry: any) => entry.text)
    .join("")
    .trim();
}

function abortError(signal: AbortSignal) {
  return new Error(String(signal.reason ?? "cancelled"));
}

async function abortable<T>(work: Promise<T>, signal: AbortSignal): Promise<T> {
  if (signal.aborted) throw abortError(signal);
  return await Promise.race([
    work,
    new Promise<never>((_, reject) =>
      signal.addEventListener("abort", () => reject(abortError(signal)), { once: true }),
    ),
  ]);
}

function registerMainProgressGuidance(pi: ExtensionAPI) {
  pi.on("before_agent_start", async (event, ctx) => {
    await assertCompatibleProject(ctx.cwd ?? process.cwd());
    return { systemPrompt: `${event.systemPrompt}\n\n${MAIN_PROGRESS_GUIDANCE}` };
  });
}

export function createOsgkIsolatedReview(
  dependencies: Dependencies = DEFAULT_DEPENDENCIES,
  timeoutMs = TIMEOUT_MS,
) {
  return async function osgkIsolatedReview(pi: ExtensionAPI) {
  await assertCompatibleProject(process.cwd());
  registerActionBash(pi);
  registerMainProgressGuidance(pi);
  let active = false;

  pi.registerTool({
    name: "osgk_isolated_review",
    label: "OSGK Isolated Review",
    description:
      "Run one frozen OSGK Stage 1 packet in one fresh, read-only, no-session Pi child. Inputs cannot select provider, tools, cwd, sessions, or child count.",
    parameters: Type.Object({
      packet: Type.String({ description: "Complete frozen role packet" }),
      profile: Type.Literal("stage-1-reviewer"),
      model: Type.String({ description: "Exact model required by the selected profile" }),
      reasoning: Type.String({ description: "Exact reasoning level required by the selected profile" }),
    }),
    async execute(_toolCallId, params, signal) {
      if (active) throw new Error("isolated-review-already-active");
      const fixed = assertInput(params.packet, params.profile as Profile, params.model, params.reasoning);
      active = true;

      const cwd = process.cwd();
      const startedAt = new Date().toISOString();
      const startedMs = Date.now();
      let timeoutPhase = "setup";
      let lastActivity = "setup";
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort("timeout"), timeoutMs);
      const onParentAbort = () => controller.abort("cancelled");
      signal?.addEventListener("abort", onParentAbort, { once: true });
      let session: any;
      let observedProvider: string | null = null;
      let observedModel: string | null = null;

      try {
        if (signal?.aborted) controller.abort("cancelled");
        await abortable(assertCompatibleProject(cwd), controller.signal);
        const modelRuntime = await abortable(dependencies.ModelRuntime.create({ signal: controller.signal }), controller.signal);
        const model = modelRuntime.getModel(PROVIDER, params.model);
        if (!model) throw new Error("required-model-unavailable");
        const auth = await abortable(modelRuntime.checkAuth(PROVIDER, { signal: controller.signal }), controller.signal);
        if (!auth) throw new Error("required-provider-unavailable");

        const reviewerSettings = dependencies.SettingsManager.inMemory({
          packages: [], extensions: [], skills: [], prompts: [], themes: [],
        });
        const resourceLoader = new dependencies.DefaultResourceLoader({
          cwd,
          agentDir: dependencies.getAgentDir(),
          settingsManager: reviewerSettings,
          noExtensions: true,
          noSkills: true,
          noPromptTemplates: true,
          noThemes: true,
          noContextFiles: true,
          systemPrompt: fixed.instruction,
        });
        await abortable(resourceLoader.reload(), controller.signal);

        const sessionCreation = dependencies.createAgentSession({
          cwd,
          model,
          thinkingLevel: params.reasoning,
          tools: [...READ_ONLY_TOOLS],
          sessionManager: dependencies.SessionManager.inMemory(cwd),
          resourceLoader,
          settingsManager: reviewerSettings,
          modelRuntime,
        }).then((created) => {
          if (controller.signal.aborted) {
            created.session.dispose();
            throw abortError(controller.signal);
          }
          return created;
        });
        ({ session } = await abortable(sessionCreation, controller.signal));

        timeoutPhase = "review";
        const unsubscribe = session.subscribe((event: any) => {
          if (event.type === "message_start" && event.message?.role === "assistant") {
            observedProvider = event.message.provider ?? observedProvider;
            observedModel = event.message.model ?? observedModel;
            lastActivity = "assistant-message";
          } else if (event.type === "tool_execution_start" || event.type === "tool_execution_end") {
            lastActivity = "tool-execution";
          } else if (event.type === "message_end") {
            lastActivity = "message-end";
          }
          if (controller.signal.aborted && session?.isStreaming) void session.abort();
        });
        try {
          await abortable(session.prompt(params.packet), controller.signal);
        } finally {
          unsubscribe();
        }

        const output = assistantText(session.messages);
        if (!output.startsWith(`${fixed.label}:`) || !output.slice(fixed.label.length + 1).trim() || output.length > MAX_PACKET_BYTES) throw new Error("invalid-child-output");
        if (observedProvider !== PROVIDER || observedModel !== params.model) throw new Error("runtime-identity-mismatch");

        return {
          content: [{ type: "text", text: output }],
          details: {
            schema: "osgk-isolated-review-result/v1",
            result: "complete",
            profile: params.profile,
            requested: { provider: PROVIDER, model: params.model, reasoning: params.reasoning },
            selected: { provider: PROVIDER, model: params.model, reasoning: params.reasoning },
            observed: { provider: observedProvider, model: observedModel, reasoning: null },
            tools: [...READ_ONLY_TOOLS],
            session: "in-memory-fresh",
            cwd,
            startedAt,
            completedAt: new Date().toISOString(),
            terminated: true,
          },
        };
      } catch (error) {
        if (session?.isStreaming) await session.abort().catch(() => undefined);
        const reason = error instanceof Error ? error.message : "unknown";
        const diagnostic = reason === "timeout"
          ? `timeout:${timeoutPhase}:elapsed-ms=${Date.now() - startedMs}:last-activity=${lastActivity}`
          : reason;
        throw new Error(`osgk-isolated-review-failed:${diagnostic}`);
      } finally {
        clearTimeout(timer);
        signal?.removeEventListener("abort", onParentAbort);
        session?.dispose();
        active = false;
      }
    },
  });
  };
}

// Diagnostic values are finite observations, never raw host exception text.
export function confirmationFailureDetails(observed: any) {
  const causes = ["discovery-unavailable", "multiple-attempts", "invalid-attempt", "invalid-transport-file", "attempt-missing", "completion-missing", "invalid-json", "attempt-shape", "session-mismatch", "tool-call-mismatch", "worktree-mismatch", "source-mismatch", "loaded-definition-mismatch", "source-load-unavailable", "completion-mismatch", "inspection-mismatch", "result-context-mismatch", "result-invalid", "append-uncertain", "native-interruption", "verification-unavailable"];
  const phase = ["envelope", "discovery", "attempt", "source", "completion", "result", "append", "preparation"].includes(observed.phase) ? observed.phase : "result";
  const cause = causes.includes(observed.cause) ? observed.cause : "verification-unavailable";
  const tri = (value: any) => value === true || value === false ? value : "unknown";
  const details = {phase, cause, attemptPresent: tri(observed.attemptPresent), completionPresent: tri(observed.completionPresent), semanticValidated: tri(observed.semanticValidated), nativeInterruption: ["abort", "timeout", "none"].includes(observed.nativeInterruption) ? observed.nativeInterruption : "unknown", historyRecorded: tri(observed.historyRecorded), historyDurability: "unknown"};
  const beforeAttempt = cause === "native-interruption" && details.attemptPresent === false && details.completionPresent === false;
  const fix = beforeAttempt
    ? "No confirmation attempt was discovered. Preserve otherwise qualified context, inspect the interruption and proceed only under sufficient current authority. This does not certify any unrelated command effects."
    : cause === "loaded-definition-mismatch"
    ? "Loaded runtime definitions disagree with current files. Preserve edits and stop dependent work. Qualify a runtime reload or fresh process before fresh confirmation; do not retry blindly. Narrow read-only diagnosis may continue."
    : "Stop dependent work and inspect the reported phase/cause. Preserve validated results separately from recording uncertainty. Do not replay uncertain effects or reuse an old determination; narrow read-only diagnosis may continue.";
  return {status: "error", code: beforeAttempt ? "osgk-native-interruption" : "osgk-confirmation-attempt-unresolved", diagnostic: details, knownOutcome: "These fields report only observed attempt/completion/result facts; unknown does not mean absent or unserved.", fix};
}
function finiteVerifierCause(error: any, phase: string) {
  if (error?.code === "fact-implementation-invalid") return "loaded-definition-mismatch";
  if (error?.code === "ENOENT") return phase === "completion" ? "completion-missing" : phase === "attempt" ? "attempt-missing" : "source-load-unavailable";
  if (error instanceof SyntaxError) return "invalid-json";
  const known = ["multiple-attempts", "invalid-attempt", "invalid-transport-file", "attempt-shape", "session-mismatch", "tool-call-mismatch", "worktree-mismatch", "source-mismatch", "completion-mismatch", "inspection-mismatch"];
  return known.includes(error?.message) ? error.message : phase === "discovery" ? "discovery-unavailable" : phase === "source" ? "source-load-unavailable" : "verification-unavailable";
}

// Public Pi delivery and tool bridge. Shared CGF assembly owns observations
// and validation; Pi owns native ancestry. No semantic routing or pending store.
export function registerActionBash(pi: ExtensionAPI) {
  const version = VERSION;
  let forceFresh = true;
  let eventReason = "startup";
  let active = false;
  let historyUncertain = false;
  let currentDelivery: any = null; // Current turn transport only, never semantic/pending state.
  let coveredUsers: string[] = [];
  let awaitingOrdinaryInput = false;
  let retainedBinding: any = null;
  const userEntries = (ctx: any) => ctx.sessionManager.getBranch().filter((entry: any) => entry.type === "message" && entry.message?.role === "user");
  pi.on("session_start", (event: any, ctx: any) => {
    coveredUsers = userEntries(ctx).map((entry: any) => entry.id);
    awaitingOrdinaryInput = false;
    retainedBinding = null;
    currentDelivery = null;
    // Process startup is neutral: reuse still requires the native history
    // validator. Explicit discontinuities remain fresh.
    forceFresh = !["startup", "resume", "reload"].includes(event.reason ?? "startup");
    if (forceFresh) historyUncertain = false;
    eventReason = event.reason ?? "startup";
  });
  pi.on("session_tree", (_event: any, ctx: any) => {
    coveredUsers = userEntries(ctx).map((entry: any) => entry.id);
    awaitingOrdinaryInput = false;
    retainedBinding = null;
    currentDelivery = null;
    forceFresh = true;
    historyUncertain = false;
    eventReason = "tree";
  });
  // Also cover fork/switch requests before the matching session_start arrives.
  for (const event of ["session_before_fork", "session_before_switch"] as const) pi.on(event, () => {
    currentDelivery = null; forceFresh = true; eventReason = event;
  });
  async function envelopeFor(ctx: any, correlation: any, awaitingUsers: string[] = []) {
    const manager = ctx.sessionManager;
    const branch = manager.getBranch();
    const resultCallIds = branch.flatMap((entry: any) => entry.type === "message" && entry.message?.role === "toolResult" ? [entry.message.toolCallId] : []);
    const {nativeDeliveries} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/confirmation.mjs")).href);
    const deliveryIds = nativeDeliveries(branch);
    const lastDetermination = branch.findLastIndex((entry: any) => entry.customType === "osgk.action" && entry.data?.result?.determination);
    const lastOwner = branch.findLastIndex((entry: any) => entry.type === "message" && entry.message?.role === "user");
    // A newly delivered occurrence awaiting its first attempt is not a failed
    // projection. Historical question-consumption entries grant no exception.
    const awaitingFirst = awaitingUsers.includes(branch[lastOwner]?.id)
      && !branch.slice(lastOwner+1).some((entry: any) => entry.customType === "osgk.action" || entry.customType === "osgk.cgf-failed");
    const missingProjection = lastOwner > lastDetermination && !awaitingFirst
      && !branch.slice(lastOwner+1).some((entry: any) => entry.customType === "osgk.cgf-delivery" && deliveryIds.includes(entry.data?.deliveryId));
    const failedDelivery = missingProjection || branch.some((entry: any, index: number) => index > lastDetermination && entry.type === "custom" && entry.customType === "osgk.cgf-failed");
    let entries = branch.filter((entry: any) => entry.type === "custom" && entry.customType === "osgk.action").map((entry: any) => ({id: entry.id, data: entry.data}));
    const {relevantNativeEntries} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/working-session.mjs")).href);
    entries = relevantNativeEntries(entries, resultCallIds, deliveryIds);
    const relevantIds = new Set(entries.map((entry: any) => entry.id));
    if (manager.getLeafId()) relevantIds.add(manager.getLeafId());
    return {
      schema: "osgk-pi-action-context/v1", piVersion: version,
      sessionId: manager.getSessionId(), sessionFile: manager.getSessionFile() ?? null,
      headerId: manager.getHeader()?.id ?? null, ...correlation, cwd: ctx.cwd,
      leafId: manager.getLeafId(), ancestors: branch.filter((entry: any) => relevantIds.has(entry.id)).map((entry: any) => entry.id),
      eventReason, forceFreshContext: forceFresh || historyUncertain || failedDelivery,
      history: historyUncertain ? null : {entries, resultCallIds: resultCallIds.filter((id: string) => entries.some((entry: any) => entry.data?.native?.toolCallId === id)), deliveryIds: deliveryIds.filter((id: string) => entries.some((entry: any) => entry.data?.native?.deliveryId === id))},
      paseoAgent: process.env.PASEO_AGENT_ID ?? null,
    };
  }
  function failureDelivery(code: string, detail: any = null) {
    return {failed: true, message: {role: "custom", customType: "osgk.cgf", display: false,
      content: `Automatic Governance instructions are unavailable (${code}). Frame-dependent work is paused. Previous determinations and failed delivery grant no current permission. Known native effects may be uncertain. You may inspect the failure and obtain fresh instructions with ./osgk governance.confirm-frame from the repository root if current tools/source qualification is available. Use only a successfully delivered current result and normal approval/workflow gates. Do not replay uncertain effects or infer permission from historical clarification records. If fresh qualification is unavailable, report the concrete blocker. Narrow read-only diagnosis does not require restored frame-dependent permission. Do not repeat a failed confirmation without new evidence.` + (detail ? "\n\n" + JSON.stringify(detail) : "")}};
  }
  function markProjectionFailure(ctx: any, diagnostic: string) {
    // Never project or retain host exception text, paths or private arguments.
    diagnostic = ["osgk-context-body-too-large", "osgk-context-binding-changed", "osgk-context-receipt-uncertain", "osgk-context-receipt-unverified", "osgk-confirmation-attempt-unresolved"].includes(diagnostic) ? diagnostic : "osgk-automatic-preparation-unavailable";
    historyUncertain = true;
    try { pi.appendEntry("osgk.cgf-failed", {schema:"osgk-cgf-failure/v1",sessionId:ctx.sessionManager.getSessionId(),worktree:ctx.cwd,diagnostic:diagnostic.slice(0,1024)}); }
    catch { /* No claim of durable failure recording; reuse stays uncertain. */ }
  }
  async function qualifiedKernel(ctx: any) {
    const base = resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime");
    const {readInstructionSource, instructionSection, instructionPresent} = await import(pathToFileURL(resolve(base, "template.mjs")).href);
    const policy = await readInstructionSource(ctx.cwd, ".openspec-kit/standards/governed-routing.md");
    const kernel = ["frame-decision-rules", "working-mode-guidance"].map(anchor =>
      instructionSection(policy, anchor, true).replaceAll("](../../.agents/", "](.agents/").replaceAll("](../../AGENTS.md#", "](#"));
    if (!kernel.every(body => instructionPresent(ctx.getSystemPrompt?.(), body))) throw new Error("osgk-context-binding-changed");
    return kernel;
  }
  async function projectDelivery(ctx: any, delivery: any) {
    if (delivery.projected && !delivery.failed) return null;
    if (ctx.signal?.aborted) throw new Error("osgk-context-receipt-uncertain");
    if (!delivery.failed && (!delivery.record || delivery.historyRecorded !== true)) throw new Error("osgk-context-receipt-uncertain");
    if (Buffer.byteLength(delivery.message.content) > 64 * 1024) throw new Error("osgk-context-body-too-large");
    if (delivery.record && delivery.historyRecorded === true) {
      const {createHash} = await import("node:crypto");
      const {actionSourceIdentity} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/action.mjs")).href);
      if (ctx.sessionManager.getSessionId() !== delivery.record.native.sessionId || ctx.cwd !== delivery.record.worktree
        || await actionSourceIdentity(ctx.cwd, delivery.loaded) !== delivery.record.sourceIdentity) throw new Error("osgk-context-binding-changed");
      const receipt = {schema:"osgk-cgf-delivery/v1",scope:"model-bound-context-projection",providerAcceptance:"not-observed",durability:"unknown",deliveryId:delivery.record.native.deliveryId,invocationId:delivery.record.invocationId,
        preparationId:delivery.preparationId,sessionId:delivery.record.native.sessionId,worktree:delivery.record.worktree,
        sourceIdentity:delivery.record.sourceIdentity,outputSha256:delivery.record.output.sha256,
        bodyBytes:Buffer.byteLength(delivery.message.content),bodySha256:createHash("sha256").update(delivery.message.content).digest("hex")};
      let visible = ctx.sessionManager.getBranch().filter((entry: any) => entry.type === "custom" && entry.customType === "osgk.cgf-delivery" && entry.data?.deliveryId === receipt.deliveryId);
      if (visible.length === 0) {
        pi.appendEntry("osgk.cgf-delivery", receipt);
        visible = ctx.sessionManager.getBranch().filter((entry: any) => entry.type === "custom" && entry.customType === "osgk.cgf-delivery" && entry.data?.deliveryId === receipt.deliveryId);
      }
      if (visible.length !== 1 || JSON.stringify(visible[0].data) !== JSON.stringify(receipt)) throw new Error("osgk-context-receipt-uncertain");
      const {nativeDeliveries} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/confirmation.mjs")).href);
      if (!nativeDeliveries(ctx.sessionManager.getBranch()).includes(receipt.deliveryId)) throw new Error("osgk-context-receipt-unverified");
      const prior = delivery.record.priorDeterminationRef;
      const stateEntry = prior ? ctx.sessionManager.getBranch().find((entry: any) => entry.id === prior.entryId && entry.data?.invocationId === prior.invocationId) : null;
      if (prior && !stateEntry?.data?.native?.toolCallId) throw new Error("osgk-context-binding-changed");
      retainedBinding = {sessionId: receipt.sessionId, worktree: receipt.worktree, sourceIdentity: receipt.sourceIdentity, entryId: visible[0].id, kernel: delivery.kernel, state: delivery.record.result.state, action: delivery.record.action, stateToolCallId: stateEntry?.data?.native?.toolCallId ?? null};
    }
    delivery.projected = delivery.historyRecorded === true && !delivery.failed;
    // Ephemeral initial projection only; no chat event or persistent message.
    return delivery.message;
  }
  async function withinTurnReminder(ctx: any, binding: any) {
    const {renderWithinTurnReminder} = await import(pathToFileURL(resolve(ctx.cwd, '.openspec-kit/lib/agent-action-runtime/governance-family.mjs')).href);
    const text = await renderWithinTurnReminder(ctx.cwd, {state:binding?.state, selectedAction:binding?.action});
    return text === null ? null : {role:"user", content:[{type:"text", text}], timestamp:Date.now()};
  }
  pi.on("context", async (event: any, ctx: any) => {
    const messages = event.messages.filter((message: any) => message.role !== "custom" || message.customType !== "osgk.cgf");
    const initialProjections: any[] = [];
    try {
      // Native persistence, not message_end, owns occurrence and final content.
      const users = userEntries(ctx);
      const ids = users.map((entry: any) => entry.id);
      if (ids.length > 4096 || ids.some((id: any) => typeof id !== "string" || !id)
        || new Set(ids).size !== ids.length || coveredUsers.some((id, index) => ids[index] !== id)) {
        throw new Error("osgk-context-binding-changed");
      }
      const incoming = users.slice(coveredUsers.length);
      if (incoming.length) {
        // Correlate every occurrence in order; identical messages are not deduplicated.
        let cursor = 0;
        for (const entry of incoming) {
          while (cursor < messages.length && JSON.stringify(messages[cursor]) !== JSON.stringify(entry.message)) cursor++;
          if (cursor === messages.length) throw new Error("osgk-context-receipt-unverified");
          cursor++;
        }
        if (currentDelivery?.record) {
          const {actionSourceIdentity} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/action.mjs")).href);
          if (ctx.sessionManager.getSessionId() !== currentDelivery.record.native.sessionId || ctx.cwd !== currentDelivery.record.worktree
            || await actionSourceIdentity(ctx.cwd, currentDelivery.loaded) !== currentDelivery.record.sourceIdentity) throw new Error("osgk-context-binding-changed");
          if (!awaitingOrdinaryInput && !currentDelivery.projected) historyUncertain = true;
        }
        // Reuse the ordinary hook preparation for the first occurrence only.
        // Every additional delivered occurrence gets its own initial projection,
        // in native order; do not collapse a batch into its newest message.
        const reuseOrdinaryPreparation = awaitingOrdinaryInput;
        awaitingOrdinaryInput = false;
        coveredUsers = ids; // Failed attempts remain observed; never replay a batch.
        for (let index = 0; index < incoming.length; index++) {
          if (!reuseOrdinaryPreparation || index > 0) await prepareDelivery(ctx, incoming);
          if (!currentDelivery) throw new Error("osgk-context-receipt-unverified");
          currentDelivery.users = [incoming[index].id];
          const projected = await projectDelivery(ctx, currentDelivery);
          if (projected) initialProjections.push(projected);
          if (currentDelivery.failed) throw new Error("osgk-context-receipt-uncertain");
        }
      } else if (awaitingOrdinaryInput) {
        throw new Error("osgk-context-receipt-unverified");
      }
      if (retainedBinding && !currentDelivery?.failed) {
        const {loadAction, actionSourceIdentity} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/action.mjs")).href);
        const {instructionPresent} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/template.mjs")).href);
        if (ctx.sessionManager.getSessionId() !== retainedBinding.sessionId || ctx.cwd !== retainedBinding.worktree
          || !ctx.sessionManager.getBranch().some((entry: any) => entry.id === retainedBinding.entryId)
          || !retainedBinding.kernel?.every((body: string) => instructionPresent(ctx.getSystemPrompt?.(), body))
          || await actionSourceIdentity(ctx.cwd, await loadAction(ctx.cwd)) !== retainedBinding.sourceIdentity) throw new Error("osgk-context-binding-changed");
        // The initial body supplies current state once. Later requests need the
        // actual current validation result, not just a loaded policy kernel.
        if (!initialProjections.length && retainedBinding.stateToolCallId) {
          const matches = (message: any) => message?.role === "toolResult" && message.toolCallId === retainedBinding.stateToolCallId;
          const outgoing = messages.filter(matches);
          const visible = ctx.sessionManager.getBranch().filter((entry: any) => entry.type === "message" && matches(entry.message));
          if (outgoing.length !== 1 || visible.length !== 1 || outgoing[0].isError || visible[0].message.isError
            || JSON.stringify(outgoing[0].content) !== JSON.stringify(visible[0].message.content)) throw new Error("osgk-context-binding-changed");
        }
      }
      if (!currentDelivery) {
        const reminder = !initialProjections.length && !historyUncertain ? await withinTurnReminder(ctx, retainedBinding) : null;
        return {messages: [...messages, ...initialProjections, ...(reminder ? [reminder] : [])]};
      }
      const delivery = currentDelivery;
      if (delivery.failed && delivery.manual) {
        const manual = delivery.manual;
        const matches = (message: any) => message?.role === "toolResult" && message.toolCallId === manual.toolCallId
          && !message.isError && JSON.stringify(message.content) === JSON.stringify([{type: "text", text: manual.rendered}]);
        const outgoing = messages.filter((message: any) => message?.role === "toolResult" && message.toolCallId === manual.toolCallId);
        const visible = ctx.sessionManager.getBranch().filter((entry: any) => entry.type === "message" && entry.message?.role === "toolResult" && entry.message.toolCallId === manual.toolCallId);
        const {loadAction, actionSourceIdentity} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/action.mjs")).href);
        if (!ctx.signal?.aborted && outgoing.length === 1 && visible.length === 1 && matches(outgoing[0]) && matches(visible[0].message)
          && ctx.sessionManager.getBranch().some((entry: any) => entry.id === manual.leafId)
          && !ctx.sessionManager.getBranch().slice(ctx.sessionManager.getBranch().findIndex((entry: any) => entry.id === manual.leafId) + 1)
            .some((entry: any) => entry.customType === "osgk.cgf-failed" || (entry.customType === "osgk.action" && entry.data?.family === "governance.confirm-frame"))
          && ctx.sessionManager.getSessionId() === manual.sessionId && ctx.cwd === manual.worktree
          && await actionSourceIdentity(ctx.cwd, await loadAction(ctx.cwd)) === manual.sourceIdentity) {
          const kernel = await qualifiedKernel(ctx);
          retainedBinding = {sessionId: manual.sessionId, worktree: manual.worktree, sourceIdentity: manual.sourceIdentity, entryId: visible[0].id, kernel, state: manual.state, action: manual.action, stateToolCallId: manual.stateToolCallId};
          currentDelivery = null; // Retain failure history and recording uncertainty.
          return {messages};
        }
        delete delivery.manual; // Lost, modified or stale results cannot certify recovery.
      }
      const projected = await projectDelivery(ctx, delivery);
      const reminder = !initialProjections.length && !projected && !delivery.failed && !historyUncertain ? await withinTurnReminder(ctx, retainedBinding) : null;
      return {messages: [...messages, ...initialProjections, ...(projected ? [projected] : []), ...(reminder ? [reminder] : [])]};
    } catch (error) {
      markProjectionFailure(ctx, error instanceof Error ? error.message : "unknown");
      currentDelivery = failureDelivery("osgk-context-projection-unavailable");
      return {messages:[...messages,currentDelivery.message]};
    }
  });
  async function prepareDelivery(ctx: any, incoming: any[] = []) {
    currentDelivery = null;
    try {
      const base = resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime");
      const {randomUUID} = await import("node:crypto");
      const {nativeContext} = await import(pathToFileURL(resolve(base, "session.mjs")).href);
      const {loadAction, actionSourceIdentity} = await import(pathToFileURL(resolve(base, "action.mjs")).href);
      const loaded = await loadAction(ctx.cwd);
      const sourceIdentity = await actionSourceIdentity(ctx.cwd, loaded);
      const envelope = await envelopeFor(ctx, {origin: "pre-model", deliveryId: randomUUID()}, incoming.map((entry: any) => entry.id));
      const native = await nativeContext(ctx.cwd, {OSGK_PI_ACTION_CONTEXT: JSON.stringify(envelope)});
      const {runConfirmFrame} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/config/agent-actions/governance/command.mjs")).href);
      const result = await runConfirmFrame([], ctx.cwd, () => {throw new Error("unexpected-pre-model-input");}, {native, loaded, sourceIdentity});
      const record = result.invocation;
      let preparationId: string | null = null;
      let historyRecorded: boolean | "unknown" = false;
      let reason = native.reason ?? "Native invocation unavailable.";
      if (record && native.verified) {
        try {
          pi.appendEntry("osgk.action", record);
          const visible = ctx.sessionManager.getBranch().filter((entry: any) => entry.type === "custom" && entry.customType === "osgk.action" && entry.data?.invocationId === record.invocationId);
          historyRecorded = visible.length === 1 ? true : "unknown";
          preparationId = visible.length === 1 ? visible[0].id : null;
          reason = historyRecorded === true ? "Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability." : "Native append visibility is ambiguous.";
        } catch { historyRecorded = "unknown"; reason = "Pre-model append failed or listener threw; no automatic retry."; }
      }
      if (historyRecorded !== true) historyUncertain = true;
      else forceFresh = false;
      const {renderActionDelivery} = await import(pathToFileURL(resolve(base, "render.mjs")).href);
      const kernel = await qualifiedKernel(ctx);
      currentDelivery = {record, loaded, preparationId, historyRecorded, kernel, projected: false, message: {role:"custom", customType: "osgk.cgf", display: false,
        content: "Automatic pre-model Governance context (not a tool invocation).\n\n" + renderActionDelivery(result.presentation, {historyRecorded, reason}),
        details: {deliveryId: envelope.deliveryId, invocationId: record?.invocationId ?? null, osgk: {...result, renderedAgent: undefined, presentation: undefined, invocation: undefined, historyRecorded, historyReason: reason, historyDurability: "unknown", effects: [{id:"native-action-entry-append",attempted:Boolean(record && native.verified),outcome:historyRecorded===true?"performed":historyRecorded===false?"unavailable":"uncertain",durability:"unknown",reason}]}}}};
      return;
    } catch (error) {
      markProjectionFailure(ctx, error instanceof Error ? error.message : "unknown");
      currentDelivery = failureDelivery("osgk-automatic-preparation-unavailable", confirmationFailureDetails({phase: "preparation", cause: finiteVerifierCause(error, "source")}));
      return;
    }
  }
  pi.on("before_agent_start", async (_event: any, ctx: any) => {
    coveredUsers = userEntries(ctx).map((entry: any) => entry.id);
    awaitingOrdinaryInput = true;
    await prepareDelivery(ctx);
  });
  const parameters = Type.Object({command: Type.String(), timeout: Type.Optional(Type.Number({description: "Timeout in seconds (optional, no default timeout)"}))});
  pi.registerTool({
    name: "bash",
    label: "Bash",
    description: "Execute bash commands through Pi's native bash tool.",
    parameters,
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      if (active) throw new Error("osgk-native-bash-overlap-unsupported");
      active = true;
      try {
        const manager = ctx.sessionManager;
        let envelope: any;
        try { envelope = await envelopeFor(ctx, {toolCallId}); } catch { envelope = null; }
        const bounded = envelope !== null && Buffer.byteLength(JSON.stringify(envelope)) <= 64 * 1024 && isSupportedPiVersion(version);
        if (!bounded) markProjectionFailure(ctx, "osgk-confirmation-attempt-unresolved");
        const directory = bounded ? mkdtempSync(join(tmpdir(), "osgk-confirmation-")) : null;
        let primaryFailed = false;
        let primaryError: any = null;
        try {
        const settings = SettingsManager.create(ctx.cwd, getAgentDir(), {projectTrusted: ctx.isProjectTrusted()});
        const settingsError = settings.drainErrors()[0];
        if (settingsError) {
          // Do not expose upstream messages: they can contain settings or paths.
          const scope = settingsError.scope === "project" ? "project" : "global";
          const kind = settingsError.error instanceof SyntaxError ? "parse" : "read";
          throw new Error(`osgk-bash-settings-unreadable: ${scope} settings ${kind} error`);
        }
        const native = createBashTool(ctx.cwd, {shellPath: settings.getShellPath(), spawnHook: spawn => {
          const env = {...spawn.env};
          delete env.OSGK_PI_ACTION_CONTEXT;
          delete env.OSGK_PI_CONFIRMATION_TRANSPORT;
          if (bounded) {
            env.OSGK_PI_ACTION_CONTEXT = JSON.stringify(envelope);
            env.OSGK_PI_CONFIRMATION_TRANSPORT = directory;
          }
          const kit = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
          env.OSGK_RUNTIME_NODE = process.execPath;
          env.OSGK_RUNTIME_ENTRY = resolve(kit, "bin/openspec-native.mjs");
          env.OSGK_RUNTIME_GUARD = resolve(kit, "lib/openspec-runtime/bash-init.sh");
          env.BASH_ENV = env.OSGK_RUNTIME_GUARD;
          delete env["BASH_FUNC_openspec%%"];
          return {...spawn, command: `. "$OSGK_RUNTIME_GUARD" || exit 1\n${spawn.command}`, env};
        }});
        let toolResult: any, nativeError: any;
        try { toolResult = await native.execute(toolCallId, params, signal, onUpdate); }
        catch (error) { nativeError = error; }
        let transport: any;
        let knownAttempts = false;
        let qualifiedSourceIdentity: string | null = null;
        let verifiedNonServing = false;
        const diagnostic: any = {phase: "discovery", cause: "verification-unavailable", attemptPresent: "unknown", completionPresent: "unknown", semanticValidated: "unknown", historyRecorded: "unknown",
          nativeInterruption: signal?.aborted ? "abort" : nativeError && params.timeout !== undefined && String(nativeError.message).endsWith(`Command timed out after ${params.timeout} seconds`) ? "timeout" : nativeError ? "unknown" : "none"};
        const unresolved = (cause: string) => {
          diagnostic.cause = cause;
          const details = confirmationFailureDetails(diagnostic);
          return Object.assign(new Error(JSON.stringify(details)), {osgk: details});
        };
        if (directory) {
          // Private evidence owns confirmation recognition. Enumeration failure
          // is uncertainty, not evidence that no attempt occurred.
          try {
            const attempts = readdirSync(directory);
            diagnostic.attemptPresent = attempts.length > 0;
            if (!attempts.length) { diagnostic.completionPresent = false; diagnostic.semanticValidated = false; }
            if (attempts.length) {
              knownAttempts = true;
              if (attempts.length !== 1) throw Error("multiple-attempts");
              if (!/^[a-f0-9-]{36}$/.test(attempts[0])) throw Error("invalid-attempt");
              diagnostic.phase = "attempt";
              const path = join(directory, attempts[0]);
              const readBounded = (name: string, limit: number) => {
                const file = join(path, name), stat = lstatSync(file);
                if (name === "result.json") diagnostic.completionPresent = true;
                if (!stat.isFile() || stat.isSymbolicLink() || stat.size > limit) throw Error("invalid-transport-file");
                return JSON.parse(readFileSync(file, "utf8"));
              };
              if (!lstatSync(path).isDirectory() || lstatSync(path).isSymbolicLink()) throw Error("invalid-attempt");
              const attempt = readBounded("attempt.json", 4096);
              if (!attempt || typeof attempt !== "object" || Array.isArray(attempt) || Object.keys(attempt).sort().join(",") !== "id,schema,sessionId,sourceIdentity,toolCallId,worktree"
                || attempt.schema !== "osgk-confirmation-attempt/v1" || attempt.id !== attempts[0]) throw Error("attempt-shape");
              if (attempt.sessionId !== envelope.sessionId) throw Error("session-mismatch");
              if (attempt.toolCallId !== toolCallId) throw Error("tool-call-mismatch");
              if (attempt.worktree !== ctx.cwd) throw Error("worktree-mismatch");
              diagnostic.phase = "source";
              const {loadAction, actionSourceIdentity} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/action.mjs")).href);
              if (attempt.sourceIdentity !== await actionSourceIdentity(ctx.cwd, await loadAction(ctx.cwd))) throw Error("source-mismatch");
              qualifiedSourceIdentity = attempt.sourceIdentity;
              diagnostic.phase = "completion";
              transport = readBounded("result.json", 256 * 1024);
              if (transport?.schema !== "osgk-action-transport/v1") throw Error("completion-mismatch");
              if (transport.inspectionOnly === true) {
                if (Object.keys(transport).sort().join(",") !== "inspectionOnly,schema,semanticServing"
                  || transport.semanticServing !== false) throw Error("inspection-mismatch");
                verifiedNonServing = true;
                if (nativeError) throw nativeError;
                return toolResult; // Canonical help, positively before semantic serving.
              }
              if (transport.failure && !nativeError) nativeError = new Error(JSON.stringify(transport.failure));
            }
          } catch (error) {
            if (verifiedNonServing) throw error;
            currentDelivery = null;
            markProjectionFailure(ctx, "osgk-confirmation-attempt-unresolved");
            if ((error as any)?.code === "ENOENT" && diagnostic.phase === "completion") diagnostic.completionPresent = false;
            throw unresolved(finiteVerifierCause(error, diagnostic.phase));
          }
        }
        // Native recording requires private attempt evidence. Ordinary stdout,
        // even transport-shaped JSON, cannot certify an action invocation.
        try {
        if (bounded && knownAttempts && transport?.schema === "osgk-action-transport/v1") {
          diagnostic.phase = "result";
          if (transport.inputRejectedBeforeServing === true) {
            let rejectionVerified = false;
            try {
              const {verifiedInputRejection} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/interfaces.mjs")).href);
              const {loadAction, actionSourceIdentity} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/action.mjs")).href);
              rejectionVerified = Boolean(nativeError) && verifiedInputRejection(transport, envelope, await actionSourceIdentity(ctx.cwd, await loadAction(ctx.cwd)));
            } catch { /* Unavailable qualification must not preserve reuse. */ }
            if (!rejectionVerified) {
              historyUncertain = true;
              throw new Error("osgk-native-input-rejection-context-mismatch");
            }
            // Rejected argv does not invalidate an earlier qualified result.
            // Preserve the tool error, and create no native action/result entry.
            verifiedNonServing = true;
            throw Object.assign(new Error(JSON.stringify(transport.failure)), {osgk: transport.failure});
          }
          if (transport.invocation === null) {
            const {validateWorkingResult} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/contracts.mjs")).href);
            const result = validateWorkingResult(transport.result);
            diagnostic.semanticValidated = Boolean(result.determination);
            if (result.determination) {
              currentDelivery = null; // Valid state, even without reusable recording.
              if (retainedBinding) { retainedBinding.state = result.state; retainedBinding.stateToolCallId = toolCallId; }
            }
            markProjectionFailure(ctx, "osgk-confirmation-attempt-unresolved");
            return {...toolResult,content:[{type:"text",text:transport.presentation?(await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/render.mjs")).href)).renderActionDelivery(transport.presentation,{historyRecorded:false,reason:result.historyReason}):transport.renderedAgent}],details:{...toolResult?.details,osgk:result}};
          }
          const {validateActionInvocation} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/contracts.mjs")).href);
          const record = validateActionInvocation(transport.invocation);
          diagnostic.semanticValidated = Boolean(record.result.determination);
          if (record.native.sessionId !== envelope.sessionId) throw unresolved("session-mismatch");
          if (record.native.toolCallId !== toolCallId) throw unresolved("tool-call-mismatch");
          if (record.worktree !== ctx.cwd) throw unresolved("worktree-mismatch");
          if (qualifiedSourceIdentity !== null && record.sourceIdentity !== qualifiedSourceIdentity) throw unresolved("source-mismatch");
          // Validated state supersedes current confirmation context.
          // Retire it before append: recording uncertainty does not undo validity.
          if (record.result.determination) {
            currentDelivery = null;
            if (retainedBinding) { retainedBinding.state = record.result.state; retainedBinding.stateToolCallId = toolCallId; }
          }
          diagnostic.phase = "append";
          let historyRecorded: boolean | "unknown" = false;
          let reason = "Native append unavailable.";
          try {
            pi.appendEntry("osgk.action", record);
            const visible = manager.getBranch().filter((entry: any) => entry.type === "custom" && entry.customType === "osgk.action" && entry.data?.invocationId === record.invocationId);
            historyRecorded = visible.length === 1 ? true : "unknown";
            reason = historyRecorded === true ? "Entry visible in native memory; Pi may defer disk persistence." : "Append returned without one visible native entry.";
          } catch {
            historyRecorded = "unknown";
            reason = "Append failed or listener threw; memory/disk outcome is ambiguous. No automatic retry.";
          }
          diagnostic.historyRecorded = historyRecorded;
          if (historyRecorded !== true) markProjectionFailure(ctx, "osgk-confirmation-attempt-unresolved");
          else forceFresh = false;
          if (record.result.determination && historyRecorded === true) {forceFresh = false; historyUncertain = false;}
          const effects = [{id:"native-action-entry-append",attempted:true,outcome:historyRecorded===true?"performed":"uncertain",durability:"unknown",reason}];
          let rendered = transport.presentation ? (await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/render.mjs")).href)).renderActionDelivery(transport.presentation,{historyRecorded,reason}) : transport.renderedAgent;
          if (historyRecorded !== true) rendered += "\n\nNative verification diagnostic:\n" + JSON.stringify(confirmationFailureDetails({...diagnostic, cause: "append-uncertain"}).diagnostic);
          if (nativeError) {
            const nativeDiagnostic = confirmationFailureDetails({...diagnostic,cause:["abort","timeout"].includes(diagnostic.nativeInterruption)?"native-interruption":"verification-unavailable"}).diagnostic;
            const failure = {...(transport.failure ?? {status:"error",code:record.result.code??"native-tool-error",diagnostic:"Native bash reported a failure.",knownOutcome:"Use only the visible recorded result; do not infer successful delivery.",fix:"Report the native failure and stop dependent work; do not replay effects."}),nativeDiagnostic,effects,historyRecorded,historyReason:reason,historyDurability:"unknown"};
            throw Object.assign(new Error(JSON.stringify(failure)),{osgk:{...record.result,effects,nativeDiagnostic,historyRecorded,historyReason:reason,historyDurability:"unknown",invocationId:record.invocationId}});
          }
          if (currentDelivery?.failed && record.result.kind === "instructions-served") {
            const {loadAction, actionSourceIdentity} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/action.mjs")).href);
            if (record.sourceIdentity === await actionSourceIdentity(ctx.cwd, await loadAction(ctx.cwd))) {
              // Reconcile only against the finalized native and outgoing result.
              currentDelivery.manual = {toolCallId, rendered, sessionId: envelope.sessionId, worktree: ctx.cwd, sourceIdentity: record.sourceIdentity, leafId: manager.getLeafId(), state: record.result.state, action: record.action, stateToolCallId: record.result.state ? toolCallId : null};
            }
          }
          return {...toolResult, content:[{type:"text",text:rendered}], details:{...toolResult?.details,osgk:{...record.result,...(historyRecorded !== true ? {nativeDiagnostic: confirmationFailureDetails({...diagnostic, cause: "append-uncertain"}).diagnostic} : {}),effects,...(record.result.determination && historyRecorded===true?{kind:"determination-recorded"}:{}),historyRecorded,historyReason:reason,historyDurability:"unknown",invocationId:record.invocationId}}};
        }
        if (nativeError) {
          // An inspected empty private directory is a non-serving boundary,
          // not grounds to discard otherwise qualified history.
          if (["abort", "timeout"].includes(diagnostic.nativeInterruption)) {
            const details = confirmationFailureDetails({...diagnostic, cause: "native-interruption"});
            nativeError.message += "\n\n" + JSON.stringify(details);
            nativeError.osgkNative = details;
          }
          throw nativeError; // Unrelated Bash failure is not history corruption.
        }
        return toolResult;
        } catch (error) {
          if (knownAttempts && !verifiedNonServing) {
            currentDelivery = null;
            markProjectionFailure(ctx, "osgk-confirmation-attempt-unresolved");
            if (!(error as any)?.osgk) throw unresolved(diagnostic.phase === "result" ? "result-invalid" : "verification-unavailable");
          }
          throw error;
        }
        } catch (error) {
          primaryFailed = true;
          primaryError = error;
          throw error;
        } finally {
          if (directory) try { rmSync(directory, {recursive:true, force:true}); }
          catch {
            currentDelivery = null;
            markProjectionFailure(ctx, "osgk-confirmation-attempt-unresolved");
            const cleanup = {
              ...confirmationFailureDetails({phase:"result",cause:"verification-unavailable"}),
              knownOutcome:"Private confirmation transport cleanup failed. An earlier result or native effect may exist; do not infer absence or replay it.",
              fix:"Stop dependent work, inspect qualified native history and report the private cleanup limit. Do not retry blindly.",
            };
            if (primaryError instanceof Error) {
              try {
                const original = JSON.parse(primaryError.message);
                if (!original || typeof original !== "object" || Array.isArray(original)) throw Error("not-structured");
                primaryError.message = JSON.stringify({...original,cleanup});
              } catch {
                primaryError.message += "\n\nPrivate confirmation transport cleanup failed; temporary data may remain. Stop dependent work and do not replay effects.";
              }
              (primaryError as any).osgkCleanup = cleanup;
            } else if (!primaryFailed) throw Object.assign(new Error(JSON.stringify(cleanup)), {osgk:cleanup});
          }
        }
      } finally { active = false; }
    },
  });
}

export default createOsgkIsolatedReview();
