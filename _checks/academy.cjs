// Run with node _checks/academy.cjs. No dependencies.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { runInNewContext, Script } = require("node:vm");
const read = file => readFileSync(join(__dirname,"..",file),"utf8");
const html = read("index.html");
const {paths, lessons, episodes, followUps} = runInNewContext(read("academy.js") + "\ncourseGuide", {}, {timeout:1000});
new Script(read("learn.js"));
const unique = arr => assert.equal(new Set(arr).size,arr.length);
unique(Array.from(html.matchAll(/\bid="([^"]+)"/g), m => m[1]));
unique(lessons.map(l=>l.id));
unique(paths.map(p=>p.path));
unique(episodes.map(e=>e.url));
assert.equal(lessons.length,53);
assert.equal(paths.length,10);
assert.equal(episodes.length,8);
const welcome = episodes[0];
assert.equal(welcome.release,null);
assert.ok(welcome.words.startsWith("Welcome to ThreatDrill Shorts."));
assert.ok(html.includes('id="cover-title">' + welcome.title + '<'));
assert.ok(html.includes('id="length">Play · 0:' + welcome.time + '<'));
assert.equal(followUps.length,5);
assert.doesNotMatch(html + read("site.js"),/\b16 (?:iPhone )?(?:investigations|cases)\b/i);
assert.match(html,/24 investigations/);
assert.match(html,/2,616 practice questions/);
for (const l of lessons) {
  assert.ok(l.goal && l.title && l.minutes >= 12 && l.minutes <= 20);
  assert.ok(["Beginner","Intermediate","Expert"].includes(l.level));
  assert.ok(paths.some(p=>p.path===l.path));
}
for (const p of [...paths,...followUps]) {
  const unit = lessons.find(l=>l.id===p.id);
  assert.ok(unit && p.q);
  if (p.episode) assert.equal(episodes[p.episode].lesson,unit.id);
  else assert.equal(unit.path,p.path);
  assert.equal(p.choices.length,2);
  unique(p.choices);
  assert.ok(p.answer===0 || p.answer===1);
  assert.equal(p.why.length,2);
  assert.ok(p.why.every(w=>w.length>30));
}
for (const [i,e] of episodes.entries()) {
  assert.match(e.url,/^https:\/\//);
  assert.ok(e.title && e.words && e.time > 0 && e.time<60);
  if (!i) continue;
  assert.match(e.source,/^https:\/\//);
  assert.equal(Date.parse(e.release),Date.UTC(2026,11,20+i,16,30));
  assert.ok(paths.some(p=>p.id===e.lesson) || followUps.some(p=>p.episode===i));
}
console.log("Academy OK. Checked 53 lessons, 15 questions, welcome video and 7 release times and lesson links.");
