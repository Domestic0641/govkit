import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { readFileSync, realpathSync, mkdtempSync, readdirSync, lstatSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve, join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isSupportedPiVersion } from "../../../lib/pi-version.mjs";
import { inspectBundledSource } from "../../../lib/pi-bundled-source.mjs";
import {
  createBashTool,
  VERSION,
  getAgentDir,
  SettingsManager,
} from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

const RULES_MARKER = "<!-- BEGIN OPENSPEC GOVERNANCE KIT -->";
const RULES_DIVERGED_WARNING = "Warning: the Governance rules this session loaded differ from `.openspec-kit/templates/agents-block.md`. Read that template's Frame Decision Rules and Working mode guidance for the latest instructions. If `AGENTS.md` is out of date, regenerate it.";
const MAIN_PROGRESS_GUIDANCE = "During longer tool work, briefly update the user on meaningful progress and what comes next. Do not narrate routine tool calls. These updates are informational and do not return control.";

async function assertCompatibleProject(cwd: string) {
  if (!isSupportedPiVersion(VERSION)) throw new Error("unsupported-pi-version");
  if (realpathSync(fileURLToPath(import.meta.url)) !== realpathSync(resolve(cwd, ".openspec-kit/pi/package/extensions/index.ts"))) {
    throw new Error("bundled-extension-source-mismatch");
  }
  await inspectBundledSource(cwd);
}

function registerMainProgressGuidance(pi: ExtensionAPI) {
  pi.on("before_agent_start", async (event, ctx) => {
    await assertCompatibleProject(ctx.cwd ?? process.cwd());
    return { systemPrompt: `${event.systemPrompt}\n\n${MAIN_PROGRESS_GUIDANCE}` };
  });
}

export function createOsgkExtension() {
  return async function osgkExtension(pi: ExtensionAPI) {
    await assertCompatibleProject(process.cwd());
    registerMainProgressGuidance(pi);
    registerActionBash(pi);
  };
}

// One finite recovery table: advice to the agent, never permission or an
// automatic retry. Keys are `code:cause` or `code`; unmapped failures stop.
const BINDING_CAUSES = ["system-prompt-missing", "session-or-worktree-changed", "history-rewritten", "history-too-long", "retained-entry-missing", "state-result-mismatch"];
const RECUR = " If the same code and cause recur after one re-establishment, treat it as stop.";
const REESTABLISH = "Re-establish once with ./osgk governance.confirm-frame from the repository root, under current owner authority." + RECUR;
const HISTORY_CHANGED = "History was branched or edited. Re-establish once from current history with ./osgk governance.confirm-frame." + RECUR;
export const FAILURE_RECOVERY: Record<string, {recovery: string, fix: string}> = {
  "osgk-context-binding-changed:system-prompt-missing": {recovery: "new-session", fix: "This session never loaded the OSGK rules. Check that AGENTS.md contains the managed block (regenerate it if not), then start a new session in this worktree."},
  "osgk-context-binding-changed:session-or-worktree-changed": {recovery: "new-session", fix: "The session or its working directory changed from the bound one. Start a new session in the governed worktree."},
  "osgk-context-binding-changed:history-rewritten": {recovery: "re-establish", fix: HISTORY_CHANGED},
  "osgk-context-binding-changed:history-too-long": {recovery: "stop", fix: "Session history exceeds the 4096 owner-message bound. Stop dependent work and report it to the owner."},
  "osgk-context-binding-changed:retained-entry-missing": {recovery: "re-establish", fix: HISTORY_CHANGED},
  "osgk-context-binding-changed:state-result-mismatch": {recovery: "re-establish", fix: HISTORY_CHANGED},
  "osgk-context-binding-changed": {recovery: "re-establish", fix: REESTABLISH},
  "osgk-context-source-changed": {recovery: "re-establish", fix: "The next owner message prepares from current source; or " + REESTABLISH[0].toLowerCase() + REESTABLISH.slice(1)},
  "osgk-context-receipt-unverified": {recovery: "re-establish", fix: REESTABLISH},
  "osgk-context-receipt-uncertain": {recovery: "re-establish", fix: REESTABLISH + " Do not replay uncertain effects."},
  "osgk-context-body-too-large": {recovery: "stop", fix: "Delivery exceeds 64 KiB and needs a kit fix. Report it to the owner."},
  "osgk-native-input-rejection-context-mismatch": {recovery: "re-establish", fix: REESTABLISH},
  "osgk-native-bash-overlap-unsupported": {recovery: "retry-safe", fix: "Rerun the command alone; do not run Bash calls in parallel."},
  "osgk-bash-settings-unreadable": {recovery: "owner-action", fix: "Ask the owner to repair the named Pi settings file."},
  "osgk-confirmation-attempt-unresolved": {recovery: "re-establish", fix: "The confirmation's recording is uncertain. Inspect the reported phase/cause, then " + REESTABLISH[0].toLowerCase() + REESTABLISH.slice(1) + " Do not replay other uncertain effects or reuse an old determination."},
  "osgk-confirmation-attempt-unresolved:loaded-definition-mismatch": {recovery: "new-session", fix: "Loaded runtime definitions disagree with current files. Preserve edits and stop dependent work. Qualify a runtime reload or fresh process before fresh confirmation; do not retry blindly. Narrow read-only diagnosis may continue."},
  "osgk-native-interruption": {recovery: "owner-action", fix: "No confirmation attempt was discovered; the command was interrupted, possibly by the owner. Report it and ask the owner whether to continue; do not retry on your own. This does not certify any unrelated command effects."},
  "osgk-native-timeout": {recovery: "owner-action", fix: "No confirmation attempt was discovered; the command reached its Bash time limit and was not interrupted by the owner. Do not rerun it: anything it started, such as a review or handoff session, may still be running. The one exception is a killed `session-handoff.mjs review-poll`: rerun the same `review-poll` command, which continues from saved state and starts nothing; never rerun `start`. Report it to the owner, and use a longer time limit (at least 660 s for `session-handoff.mjs start`) if they ask you to continue. This does not certify any unrelated command effects."},
  "osgk-automatic-preparation-unavailable": {recovery: "re-establish", fix: REESTABLISH},
};
export function failureRecovery(code: string, cause?: string | null) {
  return FAILURE_RECOVERY[`${code}:${cause}`] ?? FAILURE_RECOVERY[code] ?? {recovery: "stop", fix: "Stop dependent work and report the failure to the owner."};
}
const recoveryLine = (code: string, cause?: string | null) => {
  const {recovery, fix} = failureRecovery(code, cause);
  return `Recovery: ${recovery}. ${fix}`;
};
function bindingChanged(cause: string) {
  return Object.assign(new Error("osgk-context-binding-changed"), {osgkCause: cause});
}

// Diagnostic values are finite observations, never raw host exception text.
export function confirmationFailureDetails(observed: any) {
  const causes = ["discovery-unavailable", "multiple-attempts", "invalid-attempt", "invalid-transport-file", "attempt-missing", "completion-missing", "invalid-json", "attempt-shape", "session-mismatch", "tool-call-mismatch", "worktree-mismatch", "source-mismatch", "loaded-definition-mismatch", "source-load-unavailable", "completion-mismatch", "inspection-mismatch", "result-context-mismatch", "result-invalid", "append-uncertain", "native-interruption", "native-timeout", "verification-unavailable"];
  const phase = ["envelope", "discovery", "attempt", "source", "completion", "result", "append", "preparation"].includes(observed.phase) ? observed.phase : "result";
  const cause = causes.includes(observed.cause) ? observed.cause : "verification-unavailable";
  const tri = (value: any) => value === true || value === false ? value : "unknown";
  const details = {phase, cause, attemptPresent: tri(observed.attemptPresent), completionPresent: tri(observed.completionPresent), semanticValidated: tri(observed.semanticValidated), nativeInterruption: ["abort", "timeout", "none"].includes(observed.nativeInterruption) ? observed.nativeInterruption : "unknown", historyRecorded: tri(observed.historyRecorded), historyDurability: "unknown"};
  const beforeAttempt = (cause === "native-interruption" || cause === "native-timeout") && details.attemptPresent === false && details.completionPresent === false;
  const code = beforeAttempt ? (cause === "native-timeout" ? "osgk-native-timeout" : "osgk-native-interruption") : "osgk-confirmation-attempt-unresolved";
  const {recovery, fix: baseFix} = failureRecovery(code, cause);
  // Name the limit and its source only for a timeout the caller measured; the
  // static entry stays the fallback when no limit is known.
  const sources: Record<string, string> = {call: "set by the call", injected: "applied by the provider or another extension", unknown: "source unknown"};
  const limited = code === "osgk-native-timeout" && details.nativeInterruption === "timeout" && Number.isFinite(observed.timeoutSeconds);
  const timeoutSource = limited && observed.timeoutSource in sources ? observed.timeoutSource : "unknown";
  const fix = limited ? `The Bash time limit was ${observed.timeoutSeconds} seconds (${sources[timeoutSource]}). ` + baseFix : baseFix;
  if (limited) Object.assign(details, {timeoutSeconds: observed.timeoutSeconds, timeoutSource});
  return {status: "error", code, diagnostic: details, knownOutcome: "These fields report only observed attempt/completion/result facts; unknown does not mean absent or unserved.", recovery, fix};
}
// Where an expired Bash limit came from: the stored assistant tool call keeps
// the model's own arguments, while `execute` sees the copy a provider may have
// extended. Anything not positively identified is "unknown".
function timeoutSourceOf(ctx: any, toolCallId: string): "call" | "injected" | "unknown" {
  try {
    const stored = ctx.sessionManager.getBranch().flatMap((entry: any) => entry?.type === "message" && entry.message?.role === "assistant" && Array.isArray(entry.message.content) ? entry.message.content : [])
      .filter((part: any) => part?.type === "toolCall" && part.id === toolCallId);
    if (stored.length !== 1) return "unknown";
    return typeof stored[0].arguments?.timeout === "number" ? "call" : "injected";
  } catch { return "unknown"; }
}
const nativeCause = (interruption: string) => interruption === "timeout" ? "native-timeout" : interruption === "abort" ? "native-interruption" : null;
function finiteVerifierCause(error: any, phase: string) {
  if (error?.code === "fact-implementation-invalid") return "loaded-definition-mismatch";
  if (error?.code === "ENOENT") return phase === "completion" ? "completion-missing" : phase === "attempt" ? "attempt-missing" : "source-load-unavailable";
  if (error instanceof SyntaxError) return "invalid-json";
  const known = ["multiple-attempts", "invalid-attempt", "invalid-transport-file", "attempt-shape", "session-mismatch", "tool-call-mismatch", "worktree-mismatch", "source-mismatch", "completion-mismatch", "inspection-mismatch"];
  return known.includes(error?.message) ? error.message : phase === "discovery" ? "discovery-unavailable" : phase === "source" ? "source-load-unavailable" : "verification-unavailable";
}

const NATIVE_FAILURE_FIX = "The bash command failed, so the working state is not confirmed. Run `./osgk governance.confirm-frame` as its own bash call, then run other commands separately; do not replay effects.";

// Pi 1.x returns a non-zero bash exit as `isError: true`; Pi 0.84.4 throws it.
export function nativeFailureOf(toolResult: any, thrown: any) {
  if (thrown) return thrown;
  if (toolResult?.isError !== true) return undefined;
  const text = (Array.isArray(toolResult.content) ? toolResult.content : []).map((part: any) => part?.type === "text" ? part.text : "").join("\n");
  return new Error(text || "Native bash reported a failure.");
}

// Public Pi delivery and tool bridge. Shared CGF assembly owns observations
// and validation; Pi owns native ancestry. No semantic routing or pending store.
export function registerActionBash(pi: ExtensionAPI, createBash: typeof createBashTool = createBashTool) {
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
    if (forceFresh) { historyUncertain = false; lastFailure = null; }
    eventReason = event.reason ?? "startup";
  });
  pi.on("session_tree", (_event: any, ctx: any) => {
    coveredUsers = userEntries(ctx).map((entry: any) => entry.id);
    awaitingOrdinaryInput = false;
    retainedBinding = null;
    currentDelivery = null;
    forceFresh = true;
    historyUncertain = false;
    lastFailure = null;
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
  function failureDelivery(code: string, cause: string | null = null, detail: any = null, origin: any = null) {
    // A follow-on receipt uncertainty takes its origin's class and fix.
    // The headline class matches the attached details, and a receipt
    // uncertainty takes its origin's advice.
    const advice = code === "osgk-context-receipt-uncertain" && origin ? origin.advice ?? recoveryLine(origin.code, origin.cause)
      : detail?.recovery ? `Recovery: ${detail.recovery}. ${detail.fix}` : recoveryLine(code, cause);
    // An exact repeat does not cite itself.
    const followsFrom = origin && !(origin.code === code && origin.cause === cause) ? ` Follows from ${origin.code}${origin.cause ? ": " + origin.cause : ""}.` : "";
    return {failed: true, message: {role: "custom", customType: "osgk.cgf", display: false,
      content: `Automatic Governance instructions are unavailable (${code}${cause ? ": " + cause : ""}). ${advice}${followsFrom}\n\nFrame-dependent work is paused. Previous determinations and failed delivery grant no current permission. Known native effects may be uncertain. You may inspect the failure and obtain fresh instructions with ./osgk governance.confirm-frame from the repository root if current tools/source qualification is available. Use only a successfully delivered current result and normal approval/workflow gates. Do not replay uncertain effects or infer permission from historical clarification records. If fresh qualification is unavailable, report the concrete blocker. Narrow read-only diagnosis does not require restored frame-dependent permission. Do not repeat a failed confirmation without new evidence.` + (detail ? "\n\n" + JSON.stringify(detail) : "")}};
  }
  // Most recent failure for follow-on attribution; cleared wherever
  // recording uncertainty clears. In memory only.
  let lastFailure: {code: string, cause: string | null, advice?: string} | null = null;
  function markProjectionFailure(ctx: any, diagnostic: string, cause: string | null = null, advice?: string) {
    // Never project or retain host exception text, paths or private arguments.
    const previous = lastFailure;
    diagnostic = ["osgk-context-body-too-large", "osgk-context-binding-changed", "osgk-context-source-changed", "osgk-context-receipt-uncertain", "osgk-context-receipt-unverified", "osgk-confirmation-attempt-unresolved"].includes(diagnostic) ? diagnostic : "osgk-automatic-preparation-unavailable";
    cause = diagnostic === "osgk-context-binding-changed" && BINDING_CAUSES.includes(cause as string) ? cause : null;
    historyUncertain = true;
    lastFailure = {code: diagnostic, cause, ...(advice ? {advice} : {})};
    try { pi.appendEntry("osgk.cgf-failed", {schema:"osgk-cgf-failure/v1",sessionId:ctx.sessionManager.getSessionId(),worktree:ctx.cwd,diagnostic:diagnostic.slice(0,1024),...(cause ? {cause} : {})}); }
    catch { /* No claim of durable failure recording; reuse stays uncertain. */ }
    // A follow-on names its origin: a receipt uncertainty or a repeat.
    const followOn = previous && (diagnostic === "osgk-context-receipt-uncertain" || (previous.code === diagnostic && previous.cause === cause));
    // A chain of follow-ons keeps naming the first failure.
    if (followOn) lastFailure = previous;
    return {code: diagnostic, cause, origin: followOn ? previous : null};
  }
  async function qualifiedKernel(ctx: any) {
    const base = resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime");
    const {readInstructionSource, instructionSection, instructionPresent} = await import(pathToFileURL(resolve(base, "template.mjs")).href);
    const policy = await readInstructionSource(ctx.cwd, ".openspec-kit/templates/agents-block.md");
    const kernel = ["frame-decision-rules", "working-mode-guidance"].map(anchor =>
      instructionSection(policy, anchor, true));
    const prompt = ctx.getSystemPrompt?.();
    if (kernel.every(body => instructionPresent(prompt, body))) return {kernel, rulesDiverged: false};
    // Loaded rules that diverge from the template warn and continue; only
    // rules that were never loaded fail closed.
    if (typeof prompt === "string" && prompt.includes(RULES_MARKER)) return {kernel, rulesDiverged: true};
    throw bindingChanged("system-prompt-missing");
  }
  async function projectDelivery(ctx: any, delivery: any) {
    if (delivery.projected && !delivery.failed) return null;
    if (ctx.signal?.aborted) throw new Error("osgk-context-receipt-uncertain");
    if (!delivery.failed && (!delivery.record || delivery.historyRecorded !== true)) throw new Error("osgk-context-receipt-uncertain");
    if (Buffer.byteLength(delivery.message.content) > 64 * 1024) throw new Error("osgk-context-body-too-large");
    if (delivery.record && delivery.historyRecorded === true) {
      const {createHash} = await import("node:crypto");
      const {actionSourceIdentity} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/action.mjs")).href);
      if (ctx.sessionManager.getSessionId() !== delivery.record.native.sessionId || ctx.cwd !== delivery.record.worktree) throw bindingChanged("session-or-worktree-changed");
      if (await actionSourceIdentity(ctx.cwd, delivery.loaded) !== delivery.record.sourceIdentity) throw new Error("osgk-context-source-changed");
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
      if (prior && !stateEntry?.data?.native?.toolCallId) throw bindingChanged("retained-entry-missing");
      const binding = {sessionId: receipt.sessionId, worktree: receipt.worktree, sourceIdentity: receipt.sourceIdentity, entryId: visible[0].id, kernel: delivery.kernel, rulesDiverged: delivery.rulesDiverged, state: delivery.record.result.state, action: delivery.record.action, stateToolCallId: stateEntry?.data?.native?.toolCallId ?? null};
      retainedBinding = {...binding, ...await sourceSnapshot(ctx, binding, delivery.loaded)};
    }
    delivery.projected = delivery.historyRecorded === true && !delivery.failed;
    // Ephemeral initial projection only; no chat event or persistent message.
    return delivery.message;
  }
  async function sourceSnapshot(ctx: any, binding: any, loaded: any) {
    const {actionSourceIdentity} = await import(pathToFileURL(resolve(ctx.cwd, '.openspec-kit/lib/agent-action-runtime/action.mjs')).href);
    if (await actionSourceIdentity(ctx.cwd, loaded) !== binding.sourceIdentity) throw new Error('osgk-context-source-changed');
    return {loaded};
  }
  async function replaceBindingState(ctx: any, state: any, toolCallId: string, sourceIdentity: string) {
    if (!retainedBinding) return;
    if (retainedBinding.sourceIdentity !== sourceIdentity) { retainedBinding = null; return; }
    const binding = {...retainedBinding, state, stateToolCallId:toolCallId};
    retainedBinding = {...binding, ...await sourceSnapshot(ctx, binding, binding.loaded)};
  }
  pi.on("context", async (event: any, ctx: any) => {
    const messages = event.messages.filter((message: any) => message.role !== "custom" || message.customType !== "osgk.cgf");
    const initialProjections: any[] = [];
    try {
      // Native persistence, not message_end, owns occurrence and final content.
      const users = userEntries(ctx);
      const ids = users.map((entry: any) => entry.id);
      if (ids.length > 4096) throw bindingChanged("history-too-long");
      if (ids.some((id: any) => typeof id !== "string" || !id)
        || new Set(ids).size !== ids.length || coveredUsers.some((id, index) => ids[index] !== id)) {
        throw bindingChanged("history-rewritten");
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
          if (ctx.sessionManager.getSessionId() !== currentDelivery.record.native.sessionId || ctx.cwd !== currentDelivery.record.worktree) throw bindingChanged("session-or-worktree-changed");
          if (await actionSourceIdentity(ctx.cwd, currentDelivery.loaded) !== currentDelivery.record.sourceIdentity) {
            // A correlated new occurrence prepares from current source, including
            // replacement of an ordinary preparation that became stale.
            currentDelivery = null;
            retainedBinding = null;
            awaitingOrdinaryInput = false;
          }
          if (currentDelivery && !awaitingOrdinaryInput && !currentDelivery.projected) historyUncertain = true;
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
        const {instructionPresent} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/template.mjs")).href);
        const prompt = ctx.getSystemPrompt?.();
        if (ctx.sessionManager.getSessionId() !== retainedBinding.sessionId || ctx.cwd !== retainedBinding.worktree) throw bindingChanged("session-or-worktree-changed");
        if (!ctx.sessionManager.getBranch().some((entry: any) => entry.id === retainedBinding.entryId)) throw bindingChanged("retained-entry-missing");
        if (retainedBinding.rulesDiverged ? !(typeof prompt === "string" && prompt.includes(RULES_MARKER))
          : !retainedBinding.kernel?.every((body: string) => instructionPresent(prompt, body))) throw bindingChanged("system-prompt-missing");
        // The initial body supplies current state once. Later requests need the
        // actual current validation result, not just a loaded policy kernel.
        if (!initialProjections.length && retainedBinding.stateToolCallId) {
          const matches = (message: any) => message?.role === "toolResult" && message.toolCallId === retainedBinding.stateToolCallId;
          // A compaction may summarize the result; only its single native
          // record for the same call, never the summary, then qualifies state.
          const compactedFromRecord = (branch: any[]) => {
            const compaction = branch.findLastIndex((entry: any) => entry.type === "compaction");
            if (compaction < 0) return false;
            const kept = branch.findIndex((entry: any) => entry.id === branch[compaction].firstKeptEntryId);
            const keptIndex = kept < 0 || kept === compaction ? compaction : kept;
            const results = branch.map((entry: any, index: number) => ({entry, index})).filter(({entry}) => entry.type === "message" && matches(entry.message));
            const records = branch.filter((entry: any) => entry.type === "custom" && entry.customType === "osgk.action"
              && entry.data?.native?.toolCallId === retainedBinding.stateToolCallId);
            return results.length === 1 && results[0].index < keptIndex && results[0].entry.message.isError !== true
              && records.length === 1 && JSON.stringify(records[0].data?.result?.state) === JSON.stringify(retainedBinding.state);
          };
          const outgoing = messages.filter(matches);
          const branch = ctx.sessionManager.getBranch();
          const visible = branch.filter((entry: any) => entry.type === "message" && matches(entry.message));
          if (outgoing.length === 0 ? !compactedFromRecord(branch)
            : outgoing.length !== 1 || visible.length !== 1 || outgoing[0].isError || visible[0].message.isError
              || JSON.stringify(outgoing[0].content) !== JSON.stringify(visible[0].message.content)) throw bindingChanged("state-result-mismatch");
        }
      }
      if (!currentDelivery) {
        return {messages: [...messages, ...initialProjections]};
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
          const {kernel, rulesDiverged} = await qualifiedKernel(ctx);
          const binding = {sessionId: manual.sessionId, worktree: manual.worktree, sourceIdentity: manual.sourceIdentity, entryId: visible[0].id, kernel, rulesDiverged, state: manual.state, action: manual.action, stateToolCallId: manual.stateToolCallId};
          retainedBinding = {...binding, ...await sourceSnapshot(ctx, binding, await loadAction(ctx.cwd))};
          currentDelivery = null; // Retain failure history and recording uncertainty.
          return {messages};
        }
        delete delivery.manual; // Lost, modified or stale results cannot certify recovery.
      }
      const projected = await projectDelivery(ctx, delivery);
      return {messages: [...messages, ...initialProjections, ...(projected ? [projected] : [])]};
    } catch (error) {
      const original = currentDelivery?.failed ? currentDelivery : null;
      const failure = markProjectionFailure(ctx, error instanceof Error ? error.message : "unknown", (error as any)?.osgkCause);
      // A failed preparation is re-delivered as itself, not as a new follow-on.
      currentDelivery = original && failure.code === "osgk-context-receipt-uncertain" ? original
        : failureDelivery(failure.code, failure.cause, null, failure.origin);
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
      else {
        forceFresh = false;
        if (record?.result?.determination) { historyUncertain = false; lastFailure = null; }
      }
      const {renderActionDelivery} = await import(pathToFileURL(resolve(base, "render.mjs")).href);
      const {kernel, rulesDiverged} = await qualifiedKernel(ctx);
      currentDelivery = {record, loaded, preparationId, historyRecorded, kernel, rulesDiverged, projected: false, message: {role:"custom", customType: "osgk.cgf", display: false,
        content: (rulesDiverged ? RULES_DIVERGED_WARNING + "\n\n" : "") + "Automatic pre-model Governance context (not a tool invocation).\n\n" + renderActionDelivery(result.presentation, {historyRecorded, reason}),
        details: {deliveryId: envelope.deliveryId, invocationId: record?.invocationId ?? null, osgk: {...result, renderedAgent: undefined, presentation: undefined, invocation: undefined, historyRecorded, historyReason: reason, historyDurability: "unknown", effects: [{id:"native-action-entry-append",attempted:Boolean(record && native.verified),outcome:historyRecorded===true?"performed":historyRecorded===false?"unavailable":"uncertain",durability:"unknown",reason}]}}}};
      return;
    } catch (error) {
      const message = error instanceof Error ? error.message : "unknown";
      // A qualified context failure keeps its own code and cause; only other
      // exceptions become preparation-unavailable with a verifier cause.
      const details = message.startsWith("osgk-context-") ? null : confirmationFailureDetails({phase: "preparation", cause: finiteVerifierCause(error, "source")});
      const failure = markProjectionFailure(ctx, message, (error as any)?.osgkCause, details ? `Recovery: ${details.recovery}. ${details.fix}` : undefined);
      currentDelivery = failure.code.startsWith("osgk-context-")
        ? failureDelivery(failure.code, failure.cause, null, failure.origin)
        : failureDelivery("osgk-automatic-preparation-unavailable", null, details, failure.origin);
      return;
    }
  }
  pi.on("before_agent_start", async (_event: any, ctx: any) => {
    coveredUsers = userEntries(ctx).map((entry: any) => entry.id);
    awaitingOrdinaryInput = true;
    await prepareDelivery(ctx);
  });
  const parameters = Type.Object({command: Type.String(), timeout: Type.Optional(Type.Number({description: "Timeout in seconds. Optional; a model provider may apply a default limit (for example 120 s under claude-bridge). Pass an explicit timeout for long-running commands."}))});
  pi.registerTool({
    name: "bash",
    label: "Bash",
    description: "Execute bash commands through Pi's native bash tool. Run calls one at a time: a call made while another is still running is refused. A model provider may apply a default timeout, so pass an explicit timeout for long-running commands.",
    parameters,
    async execute(toolCallId, params, signal, onUpdate, ctx) {
      if (active) throw new Error("osgk-native-bash-overlap-unsupported. " + recoveryLine("osgk-native-bash-overlap-unsupported"));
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
          throw new Error(`osgk-bash-settings-unreadable: ${scope} settings ${kind} error. ` + recoveryLine("osgk-bash-settings-unreadable"));
        }
        const native = createBash(ctx.cwd, {shellPath: settings.getShellPath(), spawnHook: spawn => {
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
        if (diagnostic.nativeInterruption === "timeout") {
          diagnostic.timeoutSeconds = params.timeout;
          diagnostic.timeoutSource = timeoutSourceOf(ctx, toolCallId);
        }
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
              nativeError = nativeFailureOf(toolResult, nativeError);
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
              throw new Error("osgk-native-input-rejection-context-mismatch. " + recoveryLine("osgk-native-input-rejection-context-mismatch"));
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
            if (nativeError) {
              // A failed native command confirms nothing: adopt no state and retire any earlier frame.
              retainedBinding = null;
              currentDelivery = null;
              markProjectionFailure(ctx, "osgk-confirmation-attempt-unresolved");
              const failure = {...(transport.failure ?? {status:"error",code:result.code??"native-tool-error",diagnostic:"Native bash reported a failure.",knownOutcome:"Use only the visible recorded result; do not infer successful delivery.",fix:NATIVE_FAILURE_FIX}),nativeDiagnostic:confirmationFailureDetails({...diagnostic,cause:"verification-unavailable"}).diagnostic};
              throw Object.assign(new Error(JSON.stringify(failure)),{osgk:failure});
            }
            if (result.determination) {
              currentDelivery = null; // Valid state, even without reusable recording.
              await replaceBindingState(ctx, result.state, toolCallId, qualifiedSourceIdentity ?? '');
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
          const {TARGET_REFUSALS} = await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/interfaces.mjs")).href);
          if (record.result.kind === 'error' && TARGET_REFUSALS.has(record.result.code)) {
            // A fully correlated target refusal is a served non-effect. Like a
            // rejected argv, it neither enters native history nor invalidates
            // the earlier qualified state and retained binding.
            throw Object.assign(new Error(JSON.stringify(transport.failure)), {osgk: transport.failure, targetRefusal: true});
          }
          // Validated state supersedes current confirmation context.
          // Retire it before append: recording uncertainty does not undo validity.
          if (nativeError) {
            // A failed native command confirms nothing: adopt no state and retire any earlier frame.
            retainedBinding = null;
            currentDelivery = null;
          } else if (record.result.determination) {
            currentDelivery = null;
            await replaceBindingState(ctx, record.result.state, toolCallId, record.sourceIdentity);
          }
          if (record.result.kind === 'instructions-served' && retainedBinding
            && record.sourceIdentity !== retainedBinding.sourceIdentity) {
            // Explicit current-source retrieval is an adoption boundary. Its
            // visible result must not be followed by the older-source frame.
            retainedBinding = null;
            currentDelivery = null;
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
          if (record.result.determination && historyRecorded === true) {forceFresh = false; historyUncertain = false; lastFailure = null;}
          const effects = [{id:"native-action-entry-append",attempted:true,outcome:historyRecorded===true?"performed":"uncertain",durability:"unknown",reason}];
          let rendered = transport.presentation ? (await import(pathToFileURL(resolve(ctx.cwd, ".openspec-kit/lib/agent-action-runtime/render.mjs")).href)).renderActionDelivery(transport.presentation,{historyRecorded,reason}) : transport.renderedAgent;
          if (historyRecorded !== true) rendered += "\n\nNative verification diagnostic:\n" + JSON.stringify(confirmationFailureDetails({...diagnostic, cause: "append-uncertain"}).diagnostic);
          if (nativeError) {
            const nativeDiagnostic = confirmationFailureDetails({...diagnostic,cause:nativeCause(diagnostic.nativeInterruption)??"verification-unavailable"}).diagnostic;
            const failure = {...(transport.failure ?? {status:"error",code:record.result.code??"native-tool-error",diagnostic:"Native bash reported a failure.",knownOutcome:"Use only the visible recorded result; do not infer successful delivery.",fix:NATIVE_FAILURE_FIX}),nativeDiagnostic,effects,historyRecorded,historyReason:reason,historyDurability:"unknown"};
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
            const details = confirmationFailureDetails({...diagnostic, cause: nativeCause(diagnostic.nativeInterruption)});
            nativeError.message += "\n\n" + JSON.stringify(details);
            nativeError.osgkNative = details;
          }
          throw nativeError; // Unrelated Bash failure is not history corruption.
        }
        return toolResult;
        } catch (error) {
          if (knownAttempts && !verifiedNonServing && !(error as any)?.targetRefusal) {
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

export default createOsgkExtension();
