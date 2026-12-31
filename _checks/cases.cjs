// Run with node _checks/cases.cjs from a local checkout. No dependencies needed.
const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const {runInNewContext, Script} = require("node:vm");
const read = name => readFileSync(join(__dirname, "..", name), "utf8");
const html = read("index.html");
const js = read("site.js");
new Script(js);
const cases = runInNewContext(read("cases.js") + "\nwebCases", {}, {timeout: 1000});
const keys = {
  "no-room-for-mars": ["The file limit", "Pause and clear", "Run B"],
  "inbox-echo": ["Two mailboxes are in a loop", "Pause automatic receipts", "Test B"],
  "the-third-key": ["The remote account", "Transfer the service", "Report C"]
};
const unique = values => assert.equal(new Set(values).size, values.length);
unique(cases.map(c => c.title));
unique(cases.map(c => c.slug));
unique(cases.flatMap(c => c.steps.map(s => s.question)));
assert.deepEqual(Array.from(cases, c => c.slug), Object.keys(keys));
const versions = ["styles.css", "cases.js", "academy.css", "academy.js", "learn.js", "site.js"]
  .map(asset => html.split('"' + asset + '?v=')[1]?.split('"')[0]);
assert.ok(versions[0] && versions.every(v => v === versions[0]), "Keep asset versions in sync");
assert.ok(html.includes('aria-label="Play ' + cases[0].title + '"'));
assert.ok(html.includes(cases[0].title) && html.includes(cases[0].hook));
const posters = Array.from(html.matchAll(/class="object[^"]*" src="assets\/(\w+)\.webp/g), match => match[1]);
assert.equal(posters.length, cases.length);
assert.doesNotMatch(html + js, /coming in 2\.0\.2|preview version|v2\.0\.2 preview|2,550/i);
for (const [i, item] of cases.entries()) {
  assert.equal(item.art, posters[i]);
  assert.match(item.slug, /^[a-z0-9-]+$/);
  assert.ok(item.title && item.label && item.hook && item.takeaway);
  assert.equal(item.steps.length, 3);
  for (const [n, step] of item.steps.entries()) {
    assert.ok(step.question && step.brief && step.evidence.length);
    assert.ok(step.evidence.every(row => row.length === 2 && row.every(s => typeof s === "string" && s.trim())));
    assert.ok(Number.isInteger(step.best) && step.best >= 0 && step.best < 3);
    assert.equal(step.options.length, 3);
    assert.equal(step.options[step.best][0], keys[item.slug][n]);
    unique(step.options.map(o => o[0]));
    unique(step.options.map(o => o[2]));
    for (const choice of step.options) {
      assert.equal(choice.length, 3);
      assert.ok(choice.every(s => typeof s === "string" && s.trim().length));
    }
  }
}
console.log("Web cases OK. Checked all questions, answer keys, option feedback and poster order.");
