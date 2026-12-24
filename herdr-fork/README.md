# Herdr fork (Linux x86-64)

Unofficial build for awd on Ubuntu 24.04 / WSL2. Not an official Herdr release.

- Based on [Herdr v0.9.5](https://github.com/herdrdev/herdr/tree/v0.9.5)
  (`2ecf19a92fc3a7fff75b6ce3655ef04f4625ec01`), licensed under the
  [Apache License 2.0](LICENSE).
- Local fork commit `da0763885abf0247e2fdd4c59c6d6076eab8055b`.
  Adds a History section to the sidebar and a Python helper to list and
  resume local Pi sessions in a new tab. The helper reads session files
  under `~/.pi/agent/sessions`. Requires `python3` and `pi` on PATH.
- The helper adapts the Pi scanner from
  [itisvincent/herdr-session-history](https://github.com/itisvincent/herdr-session-history/blob/c9af5f21d1b78a1afb74c3a101dde85c1f893c63/mods/session-history/scan.sh)
  (MIT). It uses the session name or first user message, and resumes by ID.
- [Third-party notices and license texts](THIRD-PARTY-LICENSES.txt).
  The dependency inventory also includes build tools and optional components;
  inclusion does not imply that all their code is linked into the executable.

`herdr-fork-linux-x86_64.xz` contains a single stripped executable.
Verify it with `sha256sum -c SHA256SUMS` in this directory.

Files added or modified relative to Herdr v0.9.5:

    extensions/herdr-fork-history/dist.ts
    scripts/pi-history.py
    src/client/mod.rs
    src/client/shell.rs
    src/client/shell/composition.rs
    src/client/shell/endpoint_sidebar.rs
    src/client/shell/history.rs
    src/client/shell/mouse.rs
    src/client/shell/render.rs
    src/client/shell/sidebar.rs
    src/client/shell/state.rs
