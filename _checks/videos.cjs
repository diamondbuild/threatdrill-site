const assert = require("node:assert/strict");
const fs = require("node:fs");
const {join} = require("node:path");
const vm = require("node:vm");
const file = name => join(__dirname, "..", name);
const read = name => fs.readFileSync(file(name), "utf8");
const data = (name, key) => vm.runInNewContext(read(name) + "\n" + key, {}, {timeout:1000});
const items = data("academy/lessons.js","videoLessons");
const {paths} = data("academy.js","courseGuide");
const page = read("academy/index.html");
const home = read("index.html");
assert.ok(home.includes('href="/academy/"'));
assert.equal(items.length,5);
assert.equal(new Set(items.map(i => i.key)).size,items.length);
assert.equal(new Set(items.map(i => i.practice)).size,items.length);
assert.equal(page.match(/class="choice"/g).length,items.length);
assert.doesNotMatch(page, /Private review|Studio\/|Publishing-notes|Voice preset/);
new vm.Script(read("academy/player.js"));
const asset = p => assert.ok(fs.statSync(file("academy/"+p)).size>10000, p);
asset("First-Look.mp4");
for (const [i,item] of items.entries()) {
  assert.ok(paths.some(p => p.id === item.practice),item.practice);
  assert.ok(item.url.startsWith("https://"));
  assert.ok(page.split('class="choice"')[i+1].includes(item.key+"-Wide.jpg"));
  for (const mode of [0,1]) {
    const stem = item.key + (mode ? "-Preview" : "");
    asset((mode ? "Previews/" : "Lessons/") + stem + ".mp4");
    asset("Thumbnails/" + item.key + (mode ? "-Vertical" : "-Wide") + ".jpg");
    const vtt = read("academy/Subtitles/" + stem + ".vtt");
    assert.match(vtt,/^WEBVTT\n\n/);
    const words = vtt.trim().split(/\n\n/).slice(1).map(cue => {
      const [,time,...lines] = cue.split("\n");
      assert.match(time,/^\d\d:\d\d:\d\d\.\d{3} --> \d\d:\d\d:\d\d\.\d{3}$/);
      return lines.join(" ");
    });
    assert.equal(words.join(" "), item.transcripts[mode].join(" "));
    assert.equal(item.chapters[mode].length, item.transcripts[mode].length);
    assert.equal(item.chapters[mode][0][0],0);
    const [min,sec]=item.length[mode].split(":").map(Number);
    let previous=-1;
    for (const [start,title] of item.chapters[mode]) {
      assert.ok(start>previous && start<min*60+sec && title);
      previous=start;
    }
  }
}
console.log("Academy videos OK. 5 lessons, 5 previews, trailer, covers, chapters, caption text, sources and practice IDs.");
