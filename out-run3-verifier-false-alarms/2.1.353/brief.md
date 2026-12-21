---
title: "Claude Code 2.1.353: what to check before you run it unattended"
product: Claude Code
version: 2.1.353
source: https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md
generated: 2026-12-21T13:47:46.461Z
claims_verified: 5
---

# Claude Code 2.1.353: what to check before you run it unattended

The changes in Claude Code 2.1.353 that matter for CI, headless runs and sandboxed agents. Each statement below was checked against the changelog line it cites.

## `/rewind` could overwrite or delete files after `/resume`

`/rewind` overwrote or deleted files that only the previous conversation edited, after `/resume` into a conversation with no checkpoints. This is fixed. [F16]

**What to check (our advice, not from the changelog):** Back up or commit work before rewinding in a resumed session on any version that lacks this fix.

## Headless `claude -p` output fixes

`claude -p` and the SDK returned an empty result when a reply switched to a fallback model partway through. `structured_output` was missing from `claude -p --output-format json --json-schema` when background work or another session's message started a later turn. Both are fixed. [F24][F25]

**What to check (our advice, not from the changelog):** Make your pipeline fail loudly on an empty result or a missing structured_output instead of treating either as success.

## `mcp_tool` hooks can now block when their connection is lost

`mcp_tool` hooks now block the action they guard in some cases when their server's connection or session is lost. Setting `"onFailure": "continue"` on the hook lets the action go ahead. [F109]

**What to check (our advice, not from the changelog):** Decide for each hook whether a lost connection should stop the agent or let it continue, and set that explicitly.

## `x-api-key` is set differently behind a custom base URL

On requests with `ANTHROPIC_AUTH_TOKEN` and a custom `ANTHROPIC_BASE_URL`, `x-api-key` is now set only by `ANTHROPIC_API_KEY`, `apiKeyHelper` or a custom header. The changelog says to set one of these if your proxy answers 401. [F96]

**What to check (our advice, not from the changelog):** After upgrading, test headless jobs that go through a proxy and watch for 401 responses.

## Invalid managed `sandbox` value

Fixed an invalid managed `sandbox` value, such as `false`, turning the sandbox on and blocking all sites on macOS (regression in 2.1.352). [F11]

**What to check (our advice, not from the changelog):** Check your managed settings for invalid sandbox values, and confirm network access works on your macOS machines.

## Sources

Changelog lines for 2.1.353, quoted as published:

- **F16** Fixed `/rewind` overwriting or deleting files that only the previous conversation edited, after `/resume` into a conversation with no checkpoints
- **F24** Fixed `claude -p` and the SDK returning an empty result when a reply switched to a fallback model partway through
- **F25** Fixed `structured_output` missing from `claude -p --output-format json --json-schema` when background work or another session's message started a later turn
- **F109** Changed `mcp_tool` hooks to block the action they guard in some cases when their server's connection or session is lost; set `"onFailure": "continue"` on the hook to let the action go ahead
- **F96** Changed `x-api-key` on requests with `ANTHROPIC_AUTH_TOKEN` and a custom `ANTHROPIC_BASE_URL`: only `ANTHROPIC_API_KEY`, `apiKeyHelper` or a custom header sets it; set one if your proxy answers 401
- **F11** Fixed an invalid managed `sandbox` value, such as `false`, turning the sandbox on and blocking all sites on macOS (regression in 2.1.352)
