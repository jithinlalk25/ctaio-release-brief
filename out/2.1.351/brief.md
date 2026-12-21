---
title: "Claude Code 2.1.351: what to check before you run it unattended"
product: Claude Code
version: 2.1.351
source: https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md
generated: 2026-12-21T14:01:19.804Z
claims_verified: 1
---

# Claude Code 2.1.351: what to check before you run it unattended

The changes in Claude Code 2.1.351 that matter for CI, headless runs and sandboxed agents. Each statement below was checked against the changelog line it cites.

## Generic bug fixes and reliability improvements

The changelog lists "Bug fixes and reliability improvements" and gives no further detail. [F1]

**What to check (our advice, not from the changelog):** Before rolling this version out to unattended jobs, run your own representative headless, permission and subagent workflows against it on a non-critical branch, since the notes don't say what changed.

## Sources

Changelog lines for 2.1.351, quoted as published:

- **F1** Bug fixes and reliability improvements
