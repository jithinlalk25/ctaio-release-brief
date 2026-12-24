---
title: "Claude Code 2.1.358: what to check before you run it unattended"
product: Claude Code
version: 2.1.358
source: https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md
generated: 2026-12-24T10:30:39.258Z
claims_verified: 1
---

# Claude Code 2.1.358: what to check before you run it unattended

The changes in Claude Code 2.1.358 that matter for CI, headless runs and sandboxed agents. Each statement below was checked against the changelog line it cites.

## Windows auto mode now checks `rm` with unwritten targets in Git Bash

On Windows, auto mode was improved to check an `rm` in Git Bash whose target isn't written out, such as `cd out && rm -rf *`, instead of asking or refusing. [F1]

**What to check (our advice, not from the changelog):** If you run auto mode on Windows with Git Bash, test a few delete commands with wildcard or indirect targets in a throwaway directory and confirm the outcome matches what your unattended jobs should allow.

## Sources

Changelog lines for 2.1.358, quoted as published:

- **F1** Windows: Improved auto mode to check an `rm` in Git Bash whose target isn't written out, such as `cd out && rm -rf *`, instead of asking or refusing
