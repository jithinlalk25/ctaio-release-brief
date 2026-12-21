---
title: "Claude Code 2.1.352: what to check before you run it unattended"
product: Claude Code
version: 2.1.352
source: https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md
generated: 2026-12-21T13:54:44.692Z
claims_verified: 7
---

# Claude Code 2.1.352: what to check before you run it unattended

The changes in Claude Code 2.1.352 that matter for CI, headless runs and sandboxed agents. Each statement below was checked against the changelog line it cites.

## `claude -p` results were truncated

Fixed `claude -p` results holding only the last part of Claude's answer, or nothing when the reply ends in thinking. [F20]

**What to check (our advice, not from the changelog):** Re-run any pipeline that parses `claude -p` output and confirm it now receives the full answer.

## Headless, SDK and cloud sessions lost earlier conversation on resume

Fixed headless, SDK and cloud sessions losing their earlier conversation on resume, for example after an empty message or a background job's report. [F16]

**What to check (our advice, not from the changelog):** Check any automation that resumes sessions and verify the earlier context is still present after resume.

## Worktree removal and `claude purge` data loss

Fixed removing a worktree deleting the files of a disk or folder mounted inside it (Linux and WSL). Fixed `claude purge` deleting the sessions of another project with a similar path, such as `my_app` when purging `my-app`; any memory that the two share is still deleted. [F21][F22]

**What to check (our advice, not from the changelog):** Review any cleanup scripts that remove worktrees or run `claude purge`, and check for mounts inside worktrees and for projects with similar paths.

## Shell variable commands were briefly asking for permission or refused with `-p`

Fixed Bash commands that set a shell variable, such as `X=1; ls`, briefly asking for permission (or being refused with `-p`) early in a session (regression in 2.1.333). [F14]

**What to check (our advice, not from the changelog):** Check CI logs for permission refusals on commands that set variables, and confirm they no longer occur.

## Permission rules can target one MCP tool parameter

Added support in settings files for deny and ask rules on one parameter of an MCP tool, such as `mcp__github__create_pull_request(repo:acme*)`. [F2]

**What to check (our advice, not from the changelog):** Review which MCP tools your agents can call and consider whether a rule on a single parameter would narrow their access.

## Self-hosted runner

Self-hosted runner: Changed (breaking) log text, so update your alerts. may be severed and NOT reaching the child are gone; look for WARNING lines with NOT delivered or never acked. Also changed (breaking) EnterWorktree, with workspace trust, to refuse a submodule or a repository the session didn't start with; use cd, or add the --add-dir option in your wrapper. [F92][F93]

**What to check (our advice, not from the changelog):** Update your log alerts and adjust any wrapper that relied on EnterWorktree reaching a submodule or another repository.

## Sandbox: Node network access and localhost ports

Added `sandbox.network.allowLocalPorts` to let sandboxed commands on macOS connect to specific localhost ports. In the macOS and Linux sandbox, when Node's `fetch` and `https` can't reach an allowed host, Claude is told to retry with `NODE_USE_ENV_PROXY=1`, which sandbox auto-allow now accepts. [F5][F75]

**What to check (our advice, not from the changelog):** If sandboxed jobs make Node network calls or need localhost access, test them against the new setting and the `NODE_USE_ENV_PROXY=1` behavior.

## Regressions fixed here

Found by code, not by a model. If you are pinned to one of these versions, this release fixes bugs it introduced:

- **2.1.333**: 1 fixed [F14]
- **2.1.348**: 1 fixed [F13]
- **2.1.349**: 3 fixed [F11][F12][F95]

## Sources

Changelog lines for 2.1.352, quoted as published:

- **F20** Fixed `claude -p` results holding only the last part of Claude's answer, or nothing when the reply ends in thinking (anthropics/claude-code#117290, anthropics/claude-code#117229)
- **F16** Fixed headless, SDK and cloud sessions losing their earlier conversation on resume, for example after an empty message or a background job's report
- **F21** Fixed removing a worktree deleting the files of a disk or folder mounted inside it (Linux and WSL)
- **F22** Fixed `claude purge` deleting the sessions of another project with a similar path, such as `my_app` when purging `my-app`; any memory that the two share is still deleted
- **F14** Fixed Bash commands that set a shell variable, such as `X=1; ls`, briefly asking for permission (or being refused with `-p`) early in a session (regression in 2.1.333)
- **F2** Added support in settings files for deny and ask rules on one parameter of an MCP tool, such as `mcp__github__create_pull_request(repo:acme*)`
- **F92** Self-hosted runner: Changed (breaking) log text, so update your alerts. `may be severed` and `NOT reaching the child` are gone; look for `WARNING` lines with `NOT delivered` or `never acked`
- **F93** Self-hosted runner: Changed (breaking) `EnterWorktree`, with workspace trust, to refuse a submodule or a repository the session didn't start with; use `cd`, or add `--add-dir <path>` in your wrapper
- **F5** Added `sandbox.network.allowLocalPorts` to let sandboxed commands on macOS connect to specific localhost ports
- **F75** Improved Node's `fetch` and `https` in the macOS and Linux sandbox: when they can't reach an allowed host, Claude is told to retry with `NODE_USE_ENV_PROXY=1`, which sandbox auto-allow now accepts
- **F13** Fixed `builtin: not found` lines in Bash output when `CLAUDE_CODE_SHELL` is a wrapper script that starts a plain `sh` (regression in 2.1.348)
- **F11** Fixed Claude in Chrome replacing a page you were filling in more often than before when you asked for another website after `/compact` (regression in 2.1.349)
- **F12** Fixed git commands asking every time below a home folder that is a git repository: the prompt now names a command that lets you trust that repository and end the questions (regression in 2.1.349)
- **F95** [VSCode] Fixed "string not found" after changing a proposed edit of text with direction marks, such as Hebrew or Arabic (regression in 2.1.349)
