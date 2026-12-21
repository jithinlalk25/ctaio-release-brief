---
title: "Claude Code 2.1.353: what to check before you run it unattended"
product: Claude Code
version: 2.1.353
source: https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md
generated: 2026-12-21T13:48:42.743Z
claims_verified: 7
---

# Claude Code 2.1.353: what to check before you run it unattended

The changes in Claude Code 2.1.353 that matter for CI, headless runs and sandboxed agents. Each statement below was checked against the changelog line it cites.

## Bash `find` with `-prune` and `-delete` is now refused

`find` commands in the Bash tool that use both `-prune` and `-delete` deleted files in the pruned folder on macOS and Linux. Such commands are now refused. [F15]

**What to check (our advice, not from the changelog):** Check any agent prompts or scripts that rely on `find` with pruning and deletion, since those commands will now be refused.

## Data loss fixes in `/rewind` and `claude purge`

`/rewind` no longer overwrites or deletes files that only the previous conversation edited, after `/resume` into a conversation with no checkpoints. `claude purge` no longer deletes memory and other files shared with a similarly named project; it leaves them and lists them. It also no longer skips some subfolders' sessions. [F16][F19]

**What to check (our advice, not from the changelog):** Review any automation that calls `claude purge` or resumes sessions before `/rewind`, and keep copies of work you cannot regenerate.

## Headless `claude -p` JSON output

`claude -p --output-format json` now has `earlier_results`, the answers of earlier turns when background work starts another turn. Fixed: `claude -p` and the SDK returning an empty result when a reply switched to a fallback model partway through. Fixed: `structured_output` missing from `claude -p --output-format json --json-schema` when background work or another session's message started a later turn. [F2][F24][F25]

**What to check (our advice, not from the changelog):** Run your pipeline's JSON parsing against sessions that use background work, and decide whether it should read `earlier_results`.

## Invalid managed `sandbox` value turned the sandbox on

An invalid managed `sandbox` value, such as `false`, turned the sandbox on and blocked all sites on macOS (regression in 2.1.352). This is fixed. `claude doctor` now also warns on macOS and Linux about a managed `sandbox.enabled: false` that turns off your own sandbox setting. [F9][F11]

**What to check (our advice, not from the changelog):** Run `claude doctor` on machines that receive managed settings and confirm the sandbox state is what you intended.

## Stopped work could restart on some providers

Fixed a queued message, a background task's report or an active `/goal` restarting work you had stopped, on Bedrock, Vertex and Foundry, or with telemetry off. [F21]

**What to check (our advice, not from the changelog):** If you run on those providers or with telemetry off, confirm that a stopped run stays stopped.

## `mcp_tool` hooks can now block when the connection is lost

`mcp_tool` hooks now block the action they guard in some cases when their server's connection or session is lost. Setting `"onFailure": "continue"` on the hook lets the action go ahead. [F109]

**What to check (our advice, not from the changelog):** Decide which of your guard hooks should fail closed and which should set `"onFailure": "continue"`, so an MCP outage neither stalls nor unguards an unattended run.

## Subagents started in an empty folder

Fixed subagents starting in an empty folder after the folder Claude Code was started in is renamed or removed (regression in 2.1.348). [F13]

**What to check (our advice, not from the changelog):** If your jobs rename or clean the working folder while a session runs, check where subagents actually start.

## Sources

Changelog lines for 2.1.353, quoted as published:

- **F15** Fixed `find` commands in the Bash tool that use both `-prune` and `-delete` deleting files in the pruned folder (macOS and Linux); such commands are now refused
- **F16** Fixed `/rewind` overwriting or deleting files that only the previous conversation edited, after `/resume` into a conversation with no checkpoints
- **F19** Fixed `claude purge` deleting memory and other files shared with a similarly named project (it now leaves and lists them), and skipping some subfolders' sessions
- **F2** Added `earlier_results` to `claude -p --output-format json`: the answers of earlier turns, when background work starts another turn
- **F24** Fixed `claude -p` and the SDK returning an empty result when a reply switched to a fallback model partway through
- **F25** Fixed `structured_output` missing from `claude -p --output-format json --json-schema` when background work or another session's message started a later turn
- **F9** Added `claude doctor` warnings on macOS and Linux for Windows-style sandbox paths in your own settings, and for a managed `sandbox.enabled: false` that turns off your own sandbox setting
- **F11** Fixed an invalid managed `sandbox` value, such as `false`, turning the sandbox on and blocking all sites on macOS (regression in 2.1.352)
- **F21** Fixed a queued message, a background task's report or an active `/goal` restarting work you had stopped, on Bedrock, Vertex and Foundry, or with telemetry off
- **F109** Changed `mcp_tool` hooks to block the action they guard in some cases when their server's connection or session is lost; set `"onFailure": "continue"` on the hook to let the action go ahead
- **F13** Fixed subagents starting in an empty folder after the folder Claude Code was started in is renamed or removed (regression in 2.1.348)
