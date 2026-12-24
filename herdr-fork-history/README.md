# herdr-fork-history

Pi extension for the unofficial Herdr fork with session-aware History.
Install `dist.ts` as `~/.pi/agent/extensions/herdr-fork-history.ts`.
Run `/reload` in each already running Pi TUI.

The extension records the Pi session ID and pane ID next to the Herdr
socket, one file per process. It removes that file on session shutdown.
The fork checks these local records when opening History and when
selecting an entry. No WAW extension is required.

Source: `extensions/herdr-fork-history/dist.ts` in the Herdr fork.
License: Apache-2.0.
