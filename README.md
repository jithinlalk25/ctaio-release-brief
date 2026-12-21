# ctaio-release-brief

Turns a Claude Code release into a short brief for ctaio.dev readers (engineers who run coding agents unattended). Every factual sentence is traced to a changelog line by code and by a second model before anything is published.

```bash
node pipeline.mjs            # latest release
node pipeline.mjs 2.1.353    # a specific release
```

Node 22+, no npm dependencies. Agents run through `claude -p` (your Claude Code login), or the Anthropic API when `ANTHROPIC_API_KEY` is set.

## Steps

| # | Step | Run by | Input → output |
|---|------|--------|----------------|
| 1 | Scrape | code | Claude Code `CHANGELOG.md` → `facts.json`, one id per changelog line |
| 2 | Draft | writer agent (Sonnet) | facts → `draft.json`: 4 to 7 claims, each with `text` (fact), `action` (advice) and `cites` |
| 3 | Gate | code | rejects a claim with no citation, an unknown id, a code token or number that is not in the cited lines, or hype wording |
| 4 | Verify | verifier agent (Haiku) | sees only each claim and its cited lines, returns supported / overreach / unsupported |
| 5 | Repair | writer agent | failed claims go back once with the reasons, then steps 3 and 4 run again |
| 6 | Publish | code | `brief.md` and `report.json`. Claims that still fail are dropped. Fewer than 3 verified claims: nothing is published and the run exits 1 |

The verifier is a different model from the writer and never sees the draft, so it cannot be talked into agreeing with it. A missing verdict counts as a failure.

## See it

Live page built from the recorded runs: https://jithinlalk25.github.io/ctaio-release-brief/

`node site.mjs` rebuilds it from `out/` into `docs/index.html`. Each published claim sits next to the changelog lines it was checked against, and the failed first run is kept beside the fixed one.

## Trigger

`.github/workflows/release-brief.yml` checks hourly for a Claude Code release that has no brief yet. When it finds one it runs the pipeline with the `ANTHROPIC_API_KEY` repo secret, rebuilds the page and commits. If fewer than 3 claims verify, the pipeline exits 1, the run fails and GitHub emails the owner. Without the secret the run skips with a warning.

The API path ran on GitHub for 2.1.351 (see the Actions tab). Its first attempt was refused: that release has one changelog line and the rule demanded 3 verified claims. The minimum is now capped at the number of changelog lines. The other recorded runs used `claude -p`.

## Regressions table

Code, not a model, reads "regression in X.Y.Z" out of the changelog and lists which earlier versions this release repairs. Someone pinned to one of those versions gets a reason to upgrade that they can verify in one click.

## Where it broke

First run (`out-run1-before-fix/`): the verifier failed 5 of 7 claims as "overreach". The writer prompt asked for "what changed and what the reader should do", so advice was mixed into the sentence being fact-checked. The repair step then removed the advice, and the published brief was the changelog reworded, which is of no use to the reader.

Fix: the claim was split into two fields. `text` is the fact and is the only thing the verifier judges. `action` is one sentence of advice, printed under a "What to check (our advice, not from the changelog)" label, and still held by the code gate to the tokens and numbers in the cited lines. Second run (`out/`): 7 of 7 passed on the first pass, with the advice kept.

Second break (`out-run3-verifier-false-alarms/`): after I added the heading to the code gate and took tools away from the agents, the small checker model rejected 3 correct claims and 2 were dropped. Its verdicts contradicted its own reasons: one said "The claim matches; no added cause or scope is present, so this is supported" under the verdict "overreach". Because the pipeline fails closed, a noisy checker silently deletes good content.

Fix: the checker now writes its reason before its verdict and must copy the exact words of the claim that the source does not support. Code checks that those words really are in the claim. A rejection without that evidence goes to the larger model once, and its answer stands. Third run (`out/`): 7 of 7 passed.

## Safety

The changelog is untrusted input. Agents run with no tools, no MCP servers and in an empty temp folder. The changelog is wrapped as data in the prompt. The title and intro are written by code, since nothing checks them. The gate rejects markup and links in model-written fields.

## Not done

- The publish step writes a file. It does not open a pull request against the site.
- The verifier checks support, not importance: it cannot tell whether the writer picked the right 7 of 137 lines.
- Three releases tested. The checker's false-alarm rate is not measured; it needs a labelled set of claims.
