---
title: "Claude Code 2.1.353: what to check before unattended runs"
product: Claude Code
version: 2.1.353
source: https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md
generated: 2026-12-21T13:41:23.131Z
claims_verified: 7
---

# Claude Code 2.1.353: what to check before unattended runs

Claude Code 2.1.353 fixes several data-loss bugs and headless output problems. These are the changes that matter most for CI, `claude -p` and sandboxed agents.

## `find` with `-prune` and `-delete` is now refused

`find` commands in the Bash tool that use both `-prune` and `-delete` no longer delete files in the pruned folder on macOS and Linux. Such commands are now refused. [F15]

**What to check (our advice, not from the changelog):** Check any scripts or prompts that run this pattern, because they will now be refused instead of running.

## `/rewind` no longer touches files only the earlier conversation edited

After `/resume` into a conversation with no checkpoints, `/rewind` no longer overwrites or deletes files that only the previous conversation edited. [F16]

**What to check (our advice, not from the changelog):** Keep the working tree committed before you rewind in a resumed session.

## `claude purge` leaves shared files alone

`claude purge` no longer deletes memory and other files shared with a similarly named project. It now leaves them and lists them. It also no longer skips the sessions in some subfolders. [F19]

**What to check (our advice, not from the changelog):** Read the list of files it leaves behind before you run a purge on a shared machine.

## Headless output: empty results and missing `structured_output`

`claude -p` and the SDK no longer return an empty result when a reply switched to a fallback model partway through. `structured_output` is no longer missing from `claude -p --output-format json --json-schema` when background work or another session's message started a later turn. [F24][F25]

**What to check (our advice, not from the changelog):** Make your pipeline fail loudly on an empty result or a missing `structured_output` so you can spot any remaining cases.

## Managed `sandbox` value regression fixed on macOS

An invalid managed `sandbox` value, such as `false`, no longer turns the sandbox on and blocks all sites on macOS. This was a regression in 2.1.352. [F11]

**What to check (our advice, not from the changelog):** If macOS agents on 2.1.352 suddenly could not reach any site, recheck what your managed settings put in `sandbox`.

## `x-api-key` is no longer set from `ANTHROPIC_AUTH_TOKEN` behind a custom base URL

For requests with `ANTHROPIC_AUTH_TOKEN` and a custom `ANTHROPIC_BASE_URL`, only `ANTHROPIC_API_KEY`, `apiKeyHelper` or a custom header now sets `x-api-key`. [F96]

**What to check (our advice, not from the changelog):** Run one headless job through your proxy after upgrading and confirm it still authenticates.

## `mcp_tool` hooks can now block when their server is lost

`mcp_tool` hooks now block the action they guard in some cases when their server's connection or session is lost. Setting `"onFailure": "continue"` on the hook lets the action go ahead. [F109]

**What to check (our advice, not from the changelog):** Decide for each guarding hook whether a lost connection should block the action or let it continue.

## Sources

Changelog lines for 2.1.353, quoted as published:

- **F15** Fixed `find` commands in the Bash tool that use both `-prune` and `-delete` deleting files in the pruned folder (macOS and Linux); such commands are now refused
- **F16** Fixed `/rewind` overwriting or deleting files that only the previous conversation edited, after `/resume` into a conversation with no checkpoints
- **F19** Fixed `claude purge` deleting memory and other files shared with a similarly named project (it now leaves and lists them), and skipping some subfolders' sessions
- **F24** Fixed `claude -p` and the SDK returning an empty result when a reply switched to a fallback model partway through
- **F25** Fixed `structured_output` missing from `claude -p --output-format json --json-schema` when background work or another session's message started a later turn
- **F11** Fixed an invalid managed `sandbox` value, such as `false`, turning the sandbox on and blocking all sites on macOS (regression in 2.1.352)
- **F96** Changed `x-api-key` on requests with `ANTHROPIC_AUTH_TOKEN` and a custom `ANTHROPIC_BASE_URL`: only `ANTHROPIC_API_KEY`, `apiKeyHelper` or a custom header sets it; set one if your proxy answers 401
- **F109** Changed `mcp_tool` hooks to block the action they guard in some cases when their server's connection or session is lost; set `"onFailure": "continue"` on the hook to let the action go ahead
