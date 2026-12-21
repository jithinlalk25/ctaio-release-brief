#!/usr/bin/env node
// Builds docs/index.html (GitHub Pages) from the recorded runs: the published brief with each
// claim next to the changelog lines it was checked against, plus the run that failed.
// Usage: node site.mjs

import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";

const read = (p) => JSON.parse(readFileSync(p, "utf8"));

function loadRun(root, label) {
  if (!existsSync(root)) return [];
  return readdirSync(root).map((version) => {
    const dir = `${root}/${version}`;
    const report = read(`${dir}/report.json`);
    const draft = read(`${dir}/draft.json`);
    const facts = read(`${dir}/facts.json`);
    // claims.json holds what survived the checks; older runs only have the draft.
    const claims = existsSync(`${dir}/claims.json`) ? read(`${dir}/claims.json`) : draft.claims;
    const regs = new Map();
    for (const f of facts) for (const [, v] of f.text.matchAll(/regression in (\d+\.\d+\.\d+)/g)) regs.set(v, (regs.get(v) ?? 0) + 1);
    return { label, version, report, draft, claims, facts, regs: [...regs].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true })) };
  }).sort((a, b) => b.version.localeCompare(a.version, undefined, { numeric: true }));
}

const runs = [
  ...loadRun("out", "current"),
  ...loadRun("out-run3-verifier-false-alarms", "break 2: checker false alarms"),
  ...loadRun("out-run1-before-fix", "break 1: advice mixed into facts"),
];
const data = JSON.stringify(runs).replace(/</g, "\\u003c");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ctaio release brief: every claim traced to its source</title>
<style>
  :root { --bg:#fbfaf7; --ink:#1c1b19; --mute:#6b675f; --line:#e4e0d6; --card:#fff; --ok:#1f7a4d; --bad:#b3401f; --accent:#b8791a; }
  @media (prefers-color-scheme: dark) { :root { --bg:#15140f; --ink:#ece8df; --mute:#a39e92; --line:#2e2c25; --card:#1d1c16; --ok:#5fc48f; --bad:#f08a66; --accent:#e0a94a; } }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font:16px/1.55 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif; }
  main { max-width: 1040px; margin: 0 auto; padding: 32px 20px 80px; }
  h1 { font-size: 28px; line-height:1.2; margin: 0 0 8px; }
  h2 { font-size: 20px; margin: 40px 0 12px; }
  h3 { font-size: 16px; margin: 0 0 6px; }
  p { margin: 0 0 12px; } .mute { color: var(--mute); } a { color: var(--accent); }
  code { font: 13px ui-monospace,SFMono-Regular,Menlo,monospace; background: color-mix(in srgb, var(--ink) 8%, transparent); padding: 1px 5px; border-radius: 4px; }
  .steps { display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:10px; padding:0; margin: 16px 0; list-style:none; }
  .steps li { background:var(--card); border:1px solid var(--line); border-radius:10px; padding:12px; }
  .steps b { display:block; } .steps span { font-size:13px; color:var(--mute); } .steps i { font-style:normal; font-size:12px; color:var(--accent); }
  .tabs { display:flex; gap:8px; margin: 12px 0 16px; flex-wrap:wrap; }
  .tabs button { font:inherit; padding:8px 14px; border-radius:999px; border:1px solid var(--line); background:var(--card); color:var(--ink); cursor:pointer; }
  .tabs button[aria-pressed=true] { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
  .stats { display:grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap:10px; margin-bottom: 20px; }
  .stat { background:var(--card); border:1px solid var(--line); border-radius:10px; padding:12px; }
  .stat b { display:block; font-size:24px; } .stat span { font-size:13px; color:var(--mute); }
  .claim { background:var(--card); border:1px solid var(--line); border-radius:12px; padding:16px; margin-bottom:14px; display:grid; grid-template-columns: 1fr 1fr; gap:18px; }
  @media (max-width: 760px) { .claim { grid-template-columns: 1fr; } }
  .badge { display:inline-block; font-size:12px; font-weight:600; padding:2px 8px; border-radius:999px; margin-bottom:8px; }
  .ok { color:var(--ok); border:1px solid var(--ok); } .bad { color:var(--bad); border:1px solid var(--bad); }
  .advice { border-left:3px solid var(--accent); padding-left:10px; font-size:15px; }
  .advice small, .src small { display:block; color:var(--mute); font-size:12px; text-transform:uppercase; letter-spacing:.04em; margin-bottom:2px; }
  .src { font-size:14px; border-left:3px solid var(--line); padding-left:10px; margin-bottom:10px; overflow-wrap:anywhere; }
  .why { color:var(--bad); font-size:14px; }
  .scroll { overflow-x:auto; border:1px solid var(--line); border-radius:12px; background:var(--card); }
  table { border-collapse:collapse; width:100%; font-size:14px; }
  th, td { text-align:right; padding:9px 12px; border-bottom:1px solid var(--line); white-space:nowrap; }
  th:first-child, td:first-child, th:nth-child(2), td:nth-child(2) { text-align:left; }
  th { font-size:12px; color:var(--mute); font-weight:600; }
  tbody tr { cursor:pointer; } tbody tr:last-child td { border-bottom:0; }
  tbody tr[aria-selected=true] { box-shadow: inset 3px 0 0 var(--accent); background: color-mix(in srgb, var(--accent) 8%, transparent); }
  td.n-bad { color:var(--bad); font-weight:600; } td.n-ok { color:var(--ok); font-weight:600; }
</style>
</head>
<body>
<main>
  <p class="mute">Built for ctaio.dev · <a href="https://github.com/jithinlalk25/ctaio-release-brief">source on GitHub</a></p>
  <h1>A Claude Code release brief where every claim is traced to its source</h1>
  <p>An agent writes the brief. Code and a second model check each sentence against the changelog line it cites. A sentence that cannot be traced is repaired once, then dropped. This page is generated from the recorded runs.</p>

  <ol class="steps">
    <li><i>code</i><b>1. Scrape</b><span>Changelog → one id per line</span></li>
    <li><i>writer agent</i><b>2. Draft</b><span>Picks what matters, cites ids</span></li>
    <li><i>code</i><b>3. Gate</b><span>Tokens and numbers must be in the cited lines</span></li>
    <li><i>verifier agent</i><b>4. Verify</b><span>Other model, sees only claim + source</span></li>
    <li><i>writer agent</i><b>5. Repair</b><span>One retry with the reasons</span></li>
    <li><i>code</i><b>6. Publish</b><span>Drops what still fails</span></li>
  </ol>

  <h2>All runs</h2>
  <p class="mute">Every recorded run, including the two that went wrong. Click a row to see its claims. New releases are picked up hourly by <a href="https://github.com/jithinlalk25/ctaio-release-brief/actions/workflows/release-brief.yml">a GitHub Actions run</a>.</p>
  <div class="scroll"><table>
    <thead><tr><th>Release</th><th>Run</th><th>Lines read</th><th>Drafted</th><th>Failed first check</th><th>Dropped</th><th>Published</th><th>Regressions fixed</th></tr></thead>
    <tbody id="rows"></tbody>
  </table></div>
  <h2 id="detail-title"></h2>
  <p class="mute" id="note"></p>
  <div class="stats" id="stats"></div>
  <p id="regs"></p>
  <div id="claims"></div>
</main>
<script>
const RUNS = ${data};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
const fmt = (s) => esc(s).replace(/\`([^\`]+)\`/g, "<code>$1</code>");
const NOTES = {
  "current": "After both fixes: fact and advice are separate fields, and the checker must quote the exact unsupported words or its rejection is sent to a larger model.",
  "break 2: checker false alarms": "The small checker model rejected correct claims. In one case its own reason ended with 'so this is supported'. Two good claims were dropped. These are the drafted claims and the reasons given.",
  "break 1: advice mixed into facts": "First run: advice was mixed into the sentence being fact-checked, so the checker rejected most claims as overreach. These are the drafted claims and why each failed."
};
function show(i) {
  const run = RUNS[i], r = run.report;
  document.querySelectorAll("#rows tr").forEach((tr, n) => tr.setAttribute("aria-selected", n === i));
  document.getElementById("detail-title").textContent = "Claude Code " + run.version + " · " + run.label;
  document.getElementById("note").textContent = NOTES[run.label] || "";
  const stats = [
    [r.changelog_lines, "changelog lines read"], [r.claims_drafted, "claims drafted"],
    [r.failed_first_pass.length, "failed the first check"], [r.dropped_after_repair.length, "dropped after repair"],
    [r.claims_published, "claims published"]
  ];
  document.getElementById("stats").innerHTML = stats.map(([n, l]) => '<div class="stat"><b>' + n + "</b><span>" + l + "</span></div>").join("");
  document.getElementById("regs").innerHTML = run.regs.length
    ? "<b>Regressions fixed in this release</b> (found by code, not a model). Pinned to one of these? Upgrade: " +
      run.regs.map(([v, n]) => "<code>" + esc(v) + "</code> × " + n).join(" · ")
    : "";
  const facts = new Map(run.facts.map((f) => [f.id, f.text]));
  const before = run.label !== "current";
  const list = before ? run.draft.claims : run.claims;
  document.getElementById("claims").innerHTML = list.map((c) => {
    const fail = r.failed_first_pass.find((f) => f.heading === c.heading);
    const badge = fail ? '<span class="badge bad">failed first check</span>' : '<span class="badge ok">passed first check</span>';
    const why = fail ? '<p class="why">' + fail.reasons.map(esc).join("<br>") + "</p>" : "";
    const advice = c.action ? '<div class="advice"><small>What to check · our advice, not from the changelog</small>' + fmt(c.action) + "</div>" : "";
    const src = (c.cites || []).map((id) => '<div class="src"><small>' + esc(id) + " · changelog line</small>" + fmt(facts.get(id) || "(no such line)") + "</div>").join("");
    return '<article class="claim"><div>' + badge + "<h3>" + fmt(c.heading) + "</h3><p>" + fmt(c.text) + "</p>" + advice + why + "</div><div>" + src + "</div></article>";
  }).join("");
}
document.getElementById("rows").innerHTML = RUNS.map((run, i) => {
  const r = run.report, regs = run.regs.reduce((sum, [, n]) => sum + n, 0);
  const cls = (n) => (n ? "n-bad" : "");
  return '<tr tabindex="0" onclick="show(' + i + ')" onkeydown="if(event.key===&quot;Enter&quot;)show(' + i + ')"><td><b>' + esc(run.version) + "</b></td><td>" + esc(run.label) +
    "</td><td>" + r.changelog_lines + "</td><td>" + r.claims_drafted + '</td><td class="' + cls(r.failed_first_pass.length) + '">' + r.failed_first_pass.length +
    '</td><td class="' + cls(r.dropped_after_repair.length) + '">' + r.dropped_after_repair.length + '</td><td class="n-ok">' + r.claims_published + "</td><td>" + regs + "</td></tr>";
}).join("");
show(0);
</script>
</body>
</html>
`;

mkdirSync("docs", { recursive: true });
writeFileSync("docs/index.html", html);
console.log(`docs/index.html built from ${runs.length} runs`);
