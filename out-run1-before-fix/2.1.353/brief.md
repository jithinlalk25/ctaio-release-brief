---
title: "Claude Code 2.1.353: data-loss fixes, `claude -p` output and sandbox changes"
product: Claude Code
version: 2.1.353
source: https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md
generated: 2026-12-21T13:40:24.745Z
claims_verified: 7
---

# Claude Code 2.1.353: data-loss fixes, `claude -p` output and sandbox changes

Claude Code 2.1.353 fixes several ways agents lost files or output, and changes sandbox, proxy and MCP hook behavior. Here is what to check before running it unattended.

## Bash tool `find` with `-prune` and `-delete`

Fixed `find` commands in the Bash tool that use both `-prune` and `-delete` deleting files in the pruned folder (macOS and Linux). Such commands are now refused. [F15]

## File overwrite and deletion fixes

Fixed `/rewind` overwriting or deleting files that only the previous conversation edited, after `/resume` into a conversation with no checkpoints. Fixed `claude purge` deleting memory and other files shared with a similarly named project; it now leaves and lists them. Fixed Claude overwriting your saved edits to a small file after you @-mentioned other lines of it, and to a Jupyter notebook that you saved while Claude was reading it. [F16][F19][F18]

## `claude -p` and SDK output fixes

Fixed `claude -p` and the SDK returning an empty result when a reply switched to a fallback model partway through. Fixed `structured_output` missing from `claude -p --output-format json --json-schema` when background work or another session's message started a later turn. Added `earlier_results` to `claude -p --output-format json`: the answers of earlier turns, when background work starts another turn. [F24][F25][F2]

## Sandbox fixes and a new approval prompt

An invalid managed `sandbox` value such as `false` turned the sandbox on and blocked all sites on macOS; this was a regression in 2.1.352 and is fixed. Sandboxed commands also lost the end of an HTTPS download when the server closed the connection first, as it does for Python's `urllib`; that is fixed too. Claude Code now asks for approval when a gateway's managed settings turn on `sandbox.autoAllowBashIfSandboxed`, so check whether yours do. `claude doctor` now warns, on macOS and Linux, about a managed `sandbox.enabled: false` that turns off your own sandbox setting. [F11][F20][F110][F9]

## Subagents starting in an empty folder

Fixed subagents starting in an empty folder after the folder Claude Code was started in is renamed or removed (regression in 2.1.348). [F13]

## `x-api-key` is no longer set from `ANTHROPIC_AUTH_TOKEN` with a custom base URL

On requests that use `ANTHROPIC_AUTH_TOKEN` and a custom `ANTHROPIC_BASE_URL`, only `ANTHROPIC_API_KEY`, `apiKeyHelper` or a custom header now sets `x-api-key`. If your proxy answers 401 after the upgrade, set one of those. [F96]

## `mcp_tool` hooks and MCP tool call fixes

Changed `mcp_tool` hooks to block the action they guard in some cases when their server's connection or session is lost; set `"onFailure": "continue"` on the hook to let the action go ahead. Fixed a case where an MCP tool call could run twice after an HTTP server rejected another request's credentials. [F109][F43]

## Sources

Changelog lines for 2.1.353, quoted as published:

- **F15** Fixed `find` commands in the Bash tool that use both `-prune` and `-delete` deleting files in the pruned folder (macOS and Linux); such commands are now refused
- **F16** Fixed `/rewind` overwriting or deleting files that only the previous conversation edited, after `/resume` into a conversation with no checkpoints
- **F19** Fixed `claude purge` deleting memory and other files shared with a similarly named project (it now leaves and lists them), and skipping some subfolders' sessions
- **F18** Fixed Claude overwriting your saved edits to a small file after you @-mentioned other lines of it, and to a Jupyter notebook that you saved while Claude was reading it
- **F24** Fixed `claude -p` and the SDK returning an empty result when a reply switched to a fallback model partway through
- **F25** Fixed `structured_output` missing from `claude -p --output-format json --json-schema` when background work or another session's message started a later turn
- **F2** Added `earlier_results` to `claude -p --output-format json`: the answers of earlier turns, when background work starts another turn
- **F11** Fixed an invalid managed `sandbox` value, such as `false`, turning the sandbox on and blocking all sites on macOS (regression in 2.1.352)
- **F20** Fixed sandboxed commands losing the end of an HTTPS download when the server closes the connection first, as it does for Python's `urllib` (anthropics/claude-code#99650)
- **F110** Changed Claude Code to ask for approval when a gateway's managed settings turn on `sandbox.autoAllowBashIfSandboxed`
- **F9** Added `claude doctor` warnings on macOS and Linux for Windows-style sandbox paths in your own settings, and for a managed `sandbox.enabled: false` that turns off your own sandbox setting
- **F13** Fixed subagents starting in an empty folder after the folder Claude Code was started in is renamed or removed (regression in 2.1.348)
- **F96** Changed `x-api-key` on requests with `ANTHROPIC_AUTH_TOKEN` and a custom `ANTHROPIC_BASE_URL`: only `ANTHROPIC_API_KEY`, `apiKeyHelper` or a custom header sets it; set one if your proxy answers 401
- **F109** Changed `mcp_tool` hooks to block the action they guard in some cases when their server's connection or session is lost; set `"onFailure": "continue"` on the hook to let the action go ahead
- **F43** Fixed a case where an MCP tool call could run twice after an HTTP server rejected another request's credentials
