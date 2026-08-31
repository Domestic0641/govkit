import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import {
  createAgentSession,
  DefaultResourceLoader,
  getAgentDir,
  ModelRuntime,
  SessionManager,
} from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

const PROVIDER = "openai-codex";
const TIMEOUT_MS = 180_000;
const MAX_PACKET_BYTES = 96 * 1024;
const READ_ONLY_TOOLS = ["read", "grep", "find", "ls"] as const;

const PROFILES = {
  "stage-1-reviewer": {
    model: "gpt-5.6-sol",
    reasoning: "medium",
    label: "Stage 1 Advisory",
    instruction:
      "Review only the frozen packet and referenced repository files. Challenge correctness, completeness, safety, evidence, and simpler alternatives. Do not mutate anything. Return exactly one advisory result beginning with 'Stage 1 Advisory:'.",
  },
  "fresh-reader": {
    model: "gpt-5.6-terra",
    reasoning: "low",
    label: "Fresh Reader Result",
    instruction:
      "Use only the restricted documentation packet and referenced repository files. Report comprehension problems, missing prerequisites, or ambiguities without editing. Return exactly one result beginning with 'Fresh Reader Result:'.",
  },
} as const;

type Profile = keyof typeof PROFILES;

function assertInput(packet: string, profile: Profile, model: string, reasoning: string) {
  const fixed = PROFILES[profile];
  if (!fixed) throw new Error("unsupported-profile");
  if (!packet.trim() || Buffer.byteLength(packet, "utf8") > MAX_PACKET_BYTES) throw new Error("invalid-packet");
  if (model !== fixed.model || reasoning !== fixed.reasoning) throw new Error("unsupported-profile-configuration");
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

export default function osgkIsolatedReview(pi: ExtensionAPI) {
  let active = false;

  pi.registerTool({
    name: "osgk_isolated_review",
    label: "OSGK Isolated Review",
    description:
      "Run one frozen OSGK Stage 1 or Fresh Reader packet in one fresh, read-only, no-session Pi child. Inputs cannot select provider, tools, cwd, sessions, or child count.",
    parameters: Type.Object({
      packet: Type.String({ description: "Complete frozen role packet" }),
      profile: Type.Union([Type.Literal("stage-1-reviewer"), Type.Literal("fresh-reader")]),
      model: Type.String({ description: "Exact model required by the selected profile" }),
      reasoning: Type.String({ description: "Exact reasoning level required by the selected profile" }),
    }),
    async execute(_toolCallId, params, signal) {
      if (active) throw new Error("isolated-review-already-active");
      const fixed = assertInput(params.packet, params.profile as Profile, params.model, params.reasoning);
      active = true;

      const cwd = process.cwd();
      const startedAt = new Date().toISOString();
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort("timeout"), TIMEOUT_MS);
      const onParentAbort = () => controller.abort("cancelled");
      signal?.addEventListener("abort", onParentAbort, { once: true });
      let session: any;
      let observedProvider: string | null = null;
      let observedModel: string | null = null;

      try {
        const modelRuntime = await ModelRuntime.create({ signal: controller.signal });
        const model = modelRuntime.getModel(PROVIDER, fixed.model);
        if (!model) throw new Error("required-model-unavailable");
        const auth = await modelRuntime.checkAuth(PROVIDER);
        if (auth.status !== "ready") throw new Error("required-provider-unavailable");

        const resourceLoader = new DefaultResourceLoader({
          cwd,
          agentDir: getAgentDir(),
          noExtensions: true,
          noSkills: true,
          noPromptTemplates: true,
          noThemes: true,
          noContextFiles: true,
          systemPrompt: fixed.instruction,
        });
        await resourceLoader.reload();

        ({ session } = await createAgentSession({
          cwd,
          model,
          thinkingLevel: fixed.reasoning,
          tools: [...READ_ONLY_TOOLS],
          sessionManager: SessionManager.inMemory(cwd),
          resourceLoader,
          modelRuntime,
        }));

        const unsubscribe = session.subscribe((event: any) => {
          if (event.type === "message_start" && event.message?.role === "assistant") {
            observedProvider = event.message.provider ?? observedProvider;
            observedModel = event.message.model ?? observedModel;
          }
          if (controller.signal.aborted && session?.isStreaming) void session.abort();
        });
        try {
          await Promise.race([
            session.prompt(params.packet),
            new Promise((_, reject) =>
              controller.signal.addEventListener(
                "abort",
                () => reject(new Error(String(controller.signal.reason ?? "cancelled"))),
                { once: true },
              ),
            ),
          ]);
        } finally {
          unsubscribe();
        }

        const output = assistantText(session.messages);
        if (!output.startsWith(`${fixed.label}:`) || output.length > MAX_PACKET_BYTES) throw new Error("invalid-child-output");
        if (observedProvider !== PROVIDER || observedModel !== fixed.model) throw new Error("runtime-identity-mismatch");

        return {
          content: [{ type: "text", text: output }],
          details: {
            schema: "osgk-isolated-review-result/v1",
            result: "complete",
            profile: params.profile,
            requested: { provider: PROVIDER, model: fixed.model, reasoning: fixed.reasoning },
            selected: { provider: PROVIDER, model: fixed.model, reasoning: fixed.reasoning },
            observed: { provider: observedProvider, model: observedModel, reasoning: null },
            tools: READ_ONLY_TOOLS,
            session: "in-memory-fresh",
            cwd,
            startedAt,
            completedAt: new Date().toISOString(),
            terminated: true,
          },
        };
      } catch (error) {
        if (session?.isStreaming) await session.abort().catch(() => undefined);
        throw new Error(`osgk-isolated-review-failed:${error instanceof Error ? error.message : "unknown"}`);
      } finally {
        clearTimeout(timer);
        signal?.removeEventListener("abort", onParentAbort);
        session?.dispose();
        active = false;
      }
    },
  });
}
