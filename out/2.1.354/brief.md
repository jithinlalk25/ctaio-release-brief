---
title: "Claude Code 2.1.354: what to check before you run it unattended"
product: Claude Code
version: 2.1.354
source: https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md
generated: 2026-12-21T22:07:21.899Z
claims_verified: 6
---

# Claude Code 2.1.354: what to check before you run it unattended

The changes in Claude Code 2.1.354 that matter for CI, headless runs and sandboxed agents. Each statement below was checked against the changelog line it cites.

## Default Opus and Sonnet changed on several providers

Opus and Sonnet moved to 5.6 on Google Cloud's Agent Platform and most Bedrock regions, and with no quota, requests fail or hang. On the self-hosted runner, the default Opus and Sonnet changed, and without access or quota, sessions can fail, hang or switch model. The default Opus now requires data retention, unless your organization is confirmed for zero data retention with it. [F13][F144][F9]

**What to check (our advice, not from the changelog):** Check that unattended environments set `ANTHROPIC_DEFAULT_OPUS_MODEL` and `ANTHROPIC_DEFAULT_SONNET_MODEL` explicitly, and confirm your data retention status before upgrading.

## Several `claude -p` exit and background-work bugs fixed

`claude -p` could exit before a background subagent reported back. It could stop background subagents and workflows after 10 minutes while a scheduled wakeup kept the run open. It could stay open after background work finished and then end on a second answer, because of a fallback timer Claude had set. It could print no reply when stopped by SIGTERM or Ctrl+C while waiting for background work. It could exit 1 with "No messages returned from query" when a usage-limit update arrived after the result. All of these are fixed. [F34][F35][F36][F37][F38]

**What to check (our advice, not from the changelog):** Re-run your headless jobs that use background subagents and compare exit codes and captured output against what you saw before.

## `--json-schema` success reporting and missing output fixed

`claude -p --json-schema` and workflow agents with a schema reported success when the content filter stopped the reply (a regression in 2.1.353). `claude -p --json-schema` also returned no structured output when `--agent` names an agent with a `tools` list. Both are fixed. [F24][F39]

**What to check (our advice, not from the changelog):** If any pipeline ran schema-constrained jobs on 2.1.353, look for runs marked successful that have no usable structured output.

## Worktree and uncommitted-change loss fixes

Deleting a background session no longer removes its worktree along with the uncommitted changes of another stopped session that was started inside it. A background subagent with its own worktree could edit your main checkout if it had changed nothing yet and was resumed after a usage limit or its turn limit; this is fixed. Worktrees and branches of finished agents were sometimes left behind when several agents ended at the same time; this is also fixed. [F28][F29][F30]

**What to check (our advice, not from the changelog):** Before cleaning up background sessions, check worktrees for uncommitted work, and look for leftover worktrees and branches from earlier parallel runs.

## New `sandbox.filesystem.ask` setting and sandbox start-up fixes

Added `sandbox.filesystem.ask`: paths that sandboxed commands can't open until you allow them on a prompt. Separately, sandboxed commands sometimes failed to start on Linux when several sessions ran at once, and continued to run on macOS after Claude Code was killed or crashed; both are fixed. [F19][F86]

**What to check (our advice, not from the changelog):** Check whether a path listed under `sandbox.filesystem.ask` would stall a run with no one there to answer the prompt.

## `mcp_tool` hook failure behavior changed

`mcp_tool` hooks could be skipped just after their MCP server's session expired, mainly in `claude -p` and the SDK, and could stay off after a remote HTTPS server had refused connections; this is fixed. `mcp_tool` hooks now retry, so they may run twice, instead of blocking when their server restarts or its connection keeps dropping. Setting `"onFailure": "block"` blocks if the retry fails. Managed `PostToolUse` hooks can no longer turn a failed tool call into a success by rewriting its output. [F69][F128][F129]

**What to check (our advice, not from the changelog):** Decide whether each `mcp_tool` hook should fail closed with `"onFailure": "block"`, and make sure the hook can safely run twice.

## Regressions fixed here

Found by code, not by a model. If you are pinned to one of these versions, this release fixes bugs it introduced:

- **2.1.347**: 1 fixed [F27]
- **2.1.348**: 1 fixed [F108]
- **2.1.349**: 1 fixed [F26]
- **2.1.353**: 3 fixed [F24][F25][F141]

## Sources

Changelog lines for 2.1.354, quoted as published:

- **F13** Changed Opus and Sonnet to 5.6 on Google Cloud's Agent Platform and most Bedrock regions. With no quota, requests fail or hang: set `ANTHROPIC_DEFAULT_OPUS_MODEL` and `ANTHROPIC_DEFAULT_SONNET_MODEL`
- **F144** Self-hosted runner: Changed the default Opus and Sonnet; without access or quota, sessions can fail, hang or switch model. Set both `ANTHROPIC_DEFAULT_OPUS_MODEL` and `ANTHROPIC_DEFAULT_SONNET_MODEL`
- **F9** Changed the default Opus to one that requires data retention, unless your organization is confirmed for zero data retention with it; to stay on Opus 5.5, set `ANTHROPIC_DEFAULT_OPUS_MODEL`
- **F34** Fixed `claude -p` sometimes exiting before a background subagent reported back, when its Monitor or background command ended or it got a message just as it finished
- **F35** Fixed `claude -p` stopping background subagents and workflows after 10 minutes while a scheduled wakeup still kept the run open
- **F36** Fixed `claude -p` sometimes staying open after background work had finished, and then ending on a second answer, because of a fallback timer that Claude had set
- **F37** Fixed `claude -p` sometimes printing no reply when it was stopped by SIGTERM or Ctrl+C while waiting for background work
- **F38** Fixed `claude -p` exiting 1 with "No messages returned from query" when a usage-limit update arrived after the result (anthropics/claude-code#103253)
- **F24** Fixed `claude -p --json-schema` and workflow agents with a schema reporting success when the content filter stopped the reply (regression in 2.1.353)
- **F39** Fixed `claude -p --json-schema` returning no structured output when `--agent` names an agent with a `tools` list
- **F28** Fixed deleting a background session removing its worktree along with the uncommitted changes of another stopped session that was started inside it
- **F29** Fixed a background subagent with its own worktree editing your main checkout if it had changed nothing yet and was resumed after a usage limit or its turn limit
- **F30** Fixed worktrees and branches of finished agents sometimes being left behind when several agents end at the same time
- **F19** Added `sandbox.filesystem.ask`: paths that sandboxed commands can't open until you allow them on a prompt
- **F86** Fixed sandboxed commands sometimes failing to start on Linux when several sessions run at once, and continuing to run on macOS after Claude Code was killed or crashed
- **F69** Fixed `mcp_tool` hooks sometimes being skipped just after their MCP server's session expired, mainly in `claude -p` and the SDK, and staying off after a remote HTTPS server had refused connections; set `"onFailure": "block"` to block the action when the hook gives no answer
- **F128** Changed `mcp_tool` hooks to retry, so they may run twice, instead of blocking when their server restarts or its connection keeps dropping; set `"onFailure": "block"` to block if the retry fails
- **F129** Changed managed `PostToolUse` hooks: a failed tool call now stays an error when they rewrite its output, so they can't turn it into a success
- **F27** Fixed subagents limited to Read, Grep and Glob receiving your recent messages in auto mode (regression in 2.1.347)
- **F108** Windows: Fixed "EMFILE: too many open files" errors in auto mode in repositories with hundreds of git worktrees (regression in 2.1.348)
- **F26** Fixed `/code-review --base <branch>` often reviewing that branch instead of your own changes (regression in 2.1.349)
- **F25** Fixed updates through npm failing on Linux and macOS when the home folder's path has a backslash (regression in 2.1.353)
- **F141** Self-hosted runner: Fixed `git status`, `git diff` and other git reads failing without workspace trust on a split index, unless `index.sparse` is in use too (regression in 2.1.353)
