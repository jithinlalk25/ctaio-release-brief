---
title: "Claude Code 2.1.353: what to check before you run it unattended"
product: Claude Code
version: 2.1.353
source: https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md
generated: 2026-12-21T13:54:37.727Z
claims_verified: 7
---

# Claude Code 2.1.353: what to check before you run it unattended

The changes in Claude Code 2.1.353 that matter for CI, headless runs and sandboxed agents. Each statement below was checked against the changelog line it cites.

## `find` with `-prune` and `-delete` is now refused

Fixed `find` commands in the Bash tool that use both `-prune` and `-delete` deleting files in the pruned folder (macOS and Linux); such commands are now refused. [F15]

**What to check (our advice, not from the changelog):** Search your agent prompts and scripts for `find` commands that combine these two flags, since they will now be refused instead of running.

## `/rewind` after `/resume` could overwrite or delete files

Fixed `/rewind` overwriting or deleting files that only the previous conversation edited, after `/resume` into a conversation with no checkpoints. [F16]

**What to check (our advice, not from the changelog):** Commit your work before rewinding a resumed session, and confirm your agents are on a version that includes this fix.

## `claude purge` touched files shared with similarly named projects

Fixed `claude purge` deleting memory and other files shared with a similarly named project (it now leaves and lists them), and skipping some subfolders' sessions. [F19]

**What to check (our advice, not from the changelog):** Before running `claude purge` in cleanup jobs, check which projects have similar names and read the list of files it leaves in place.

## Invalid managed `sandbox` value turned the sandbox on

Fixed an invalid managed `sandbox` value, such as `false`, turning the sandbox on and blocking all sites on macOS (regression in 2.1.352). [F11]

**What to check (our advice, not from the changelog):** If you push managed settings to macOS machines, check that your `sandbox` value is valid and that network access behaves as you expect.

## Headless JSON output with background turns

Added `earlier_results` to `claude -p --output-format json`, holding the answers of earlier turns when background work starts another turn. Fixed `claude -p` and the SDK returning an empty result when a reply switched to a fallback model partway through. Fixed `structured_output` missing from `claude -p --output-format json --json-schema` when background work or another session's message started a later turn. [F2][F24][F25]

**What to check (our advice, not from the changelog):** Test your pipeline's JSON parsing on runs where background work starts extra turns, and check that it reads the result and `structured_output` rather than assuming a single turn.

## Plugin data deleted before `pluginRedirects` could move it

Fixed a plugin's settings, secrets and data being deleted before managed `pluginRedirects` could move the plugin, when its old marketplace stopped listing it and `forceRemoveDeletedPlugins` was on. [F12]

**What to check (our advice, not from the changelog):** If you set `forceRemoveDeletedPlugins` in managed settings, back up plugin settings and secrets before you change or retire a marketplace.

## `mcp_tool` hooks can now block when their server is lost

Changed `mcp_tool` hooks to block the action they guard in some cases when their server's connection or session is lost; set `"onFailure": "continue"` on the hook to let the action go ahead. [F109]

**What to check (our advice, not from the changelog):** Decide per hook whether an unattended run should stop or continue when its MCP server is unreachable, and set `"onFailure": "continue"` only where letting the action proceed is safe.

## Regressions fixed here

Found by code, not by a model. If you are pinned to one of these versions, this release fixes bugs it introduced:

- **2.1.337**: 1 fixed [F120]
- **2.1.348**: 3 fixed [F13][F14][F88]
- **2.1.352**: 2 fixed [F11][F116]

## Sources

Changelog lines for 2.1.353, quoted as published:

- **F15** Fixed `find` commands in the Bash tool that use both `-prune` and `-delete` deleting files in the pruned folder (macOS and Linux); such commands are now refused
- **F16** Fixed `/rewind` overwriting or deleting files that only the previous conversation edited, after `/resume` into a conversation with no checkpoints
- **F19** Fixed `claude purge` deleting memory and other files shared with a similarly named project (it now leaves and lists them), and skipping some subfolders' sessions
- **F11** Fixed an invalid managed `sandbox` value, such as `false`, turning the sandbox on and blocking all sites on macOS (regression in 2.1.352)
- **F2** Added `earlier_results` to `claude -p --output-format json`: the answers of earlier turns, when background work starts another turn
- **F24** Fixed `claude -p` and the SDK returning an empty result when a reply switched to a fallback model partway through
- **F25** Fixed `structured_output` missing from `claude -p --output-format json --json-schema` when background work or another session's message started a later turn
- **F12** Fixed a plugin's settings, secrets and data being deleted before managed `pluginRedirects` could move the plugin, when its old marketplace stopped listing it and `forceRemoveDeletedPlugins` was on
- **F109** Changed `mcp_tool` hooks to block the action they guard in some cases when their server's connection or session is lost; set `"onFailure": "continue"` on the hook to let the action go ahead
- **F120** [VSCode] Fixed Claude on models before Opus 4.8 sometimes repeating an edit because of an editor error that the edit had already fixed (regression in 2.1.337)
- **F13** Fixed subagents starting in an empty folder after the folder Claude Code was started in is renamed or removed (regression in 2.1.348)
- **F14** Fixed `--teleport` refusing to switch to a cloud session's branch after a push from elsewhere, such as GitHub's Update branch: it now takes the session's own last commit (regression in 2.1.348)
- **F88** Windows: Fixed most cases of scripts failing to move files right after you stopped a command in a slow Git repository (regression in 2.1.348)
- **F116** Self-hosted runner: Fixed auto mode sessions moving to an older model behind a gateway that answers their safety check with a 403 (regression in 2.1.352)
