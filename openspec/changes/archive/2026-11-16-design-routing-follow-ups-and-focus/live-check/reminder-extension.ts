/**
 * Test-only Pi extension for the A6a live focus check (design D7).
 *
 * It injects the one reserve line of `routing.focus-reminder`
 * (roadmaps/action-framework-conversion/workspace/drafts/routing.md) once per
 * owner message, built from the session label file `.osgk-session-label` at
 * the root of the session's checkout and nothing else. It verifies, records,
 * blocks and classifies nothing.
 *
 * Load it only in the scratch live check, as a second `-e`. Never install it.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const TAIL = "If this message is a new request or switches target or mode, route it first.";

function labelLine(cwd: string): string {
	let text: string;
	try {
		text = readFileSync(join(cwd, ".osgk-session-label"), "utf8");
	} catch {
		return "READ-ONLY · no label";
	}
	const fields: Record<string, string> = {};
	for (const raw of text.split(/\r?\n/)) {
		const m = /^([a-z]+):\s*(.*)$/.exec(raw.trim());
		if (m) fields[m[1]] = m[2];
	}
	switch (fields.mode) {
		case "GOVERNED":
			return `GOVERNED · ${fields.target ?? ""} · ${fields.action ?? ""}`;
		case "DIRECT":
			return `DIRECT · ${fields.scope ?? ""}`;
		case "OPERATE":
			return `OPERATE · ${fields.operation ?? ""}`;
		default:
			return "READ-ONLY · no label";
	}
}

export default function (pi: ExtensionAPI) {
	pi.on("before_agent_start", async (event, ctx) => {
		if (event.messageType !== "user") return;
		return {
			message: {
				customType: "osgk-focus-reminder",
				content: `${labelLine(ctx.cwd)}. ${TAIL}`,
				display: true,
			},
		};
	});
}
