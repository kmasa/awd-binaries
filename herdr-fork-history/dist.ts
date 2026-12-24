// Local Pi session identity for the Herdr fork's History sidebar.
import { writeFileSync, rmSync } from "node:fs";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  const { HERDR_SOCKET_PATH, HERDR_PANE_ID } = process.env;
  if (!HERDR_SOCKET_PATH || !HERDR_PANE_ID) return;

  const file = `${HERDR_SOCKET_PATH}.pi-${process.pid}`;
  pi.on("session_start", (_event, ctx) => {
    if (ctx.mode !== "tui") return;
    writeFileSync(file, JSON.stringify({
      pane: HERDR_PANE_ID,
      session: ctx.sessionManager.getSessionId(),
    }), { mode: 0o600 });
  });
  pi.on("session_shutdown", () => rmSync(file, { force: true }));
}
