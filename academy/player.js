(() => {
  "use strict";
  const el = id => document.getElementById(id);
  const video = el("film");
  const choices = [...document.querySelectorAll(".choice")];
  const gallery = document.querySelector(".gallery");
  const mobile = matchMedia("(max-width:820px)");
  const params = new URLSearchParams(location.search);
  let selected = videoLessons.findIndex(item => item.key.toLowerCase() === params.get("lesson"));
  if (selected < 0) selected = 2;
  let format = params.get("preview") === "1" ? 1 : 0;

  function alignGallery() {
    if (gallery.scrollWidth <= gallery.clientWidth) return;
    const pick = choices[selected];
    gallery.scrollLeft += pick.getBoundingClientRect().left - gallery.getBoundingClientRect().left -
      (gallery.clientWidth - pick.offsetWidth) / 2;
  }
  function markChapter() {
    const chapters = videoLessons[selected].chapters[format];
    let current = 0;
    chapters.forEach(([time], index) => { if (time <= video.currentTime + 0.02) current = index; });
    [...el("chapters").children].forEach((button, index) => {
      const value = String(index === current);
      if (button.getAttribute("aria-current") !== value) button.setAttribute("aria-current", value);
    });
  }
  function choose(index, mode, init = false) {
    selected = index;
    format = mode;
    const item = videoLessons[index];
    const stem = item.key + (mode ? "-Preview" : "");
    const path = (mode ? "Previews/" : "Lessons/") + stem + ".mp4";
    const label = item.name + (mode ? " preview" : " lesson");
    video.pause();
    el("fallback").hidden = true;
    el("stage").classList.toggle("portrait", !!mode);
    video.setAttribute("aria-label", label);
    video.poster = "Thumbnails/" + item.key + (mode ? "-Vertical" : "-Wide") + ".jpg";
    const track = document.createElement("track");
    track.kind = "captions";
    track.label = "English";
    track.srclang = "en";
    track.src = "Subtitles/" + stem + ".vtt";
    video.replaceChildren(track);
    video.src = path;
    video.load();
    el("label").textContent = item.name;
    el("label").style.setProperty("--tint", item.color);
    el("title").textContent = item.title;
    el("desc").textContent = item.desc;
    el("duration").textContent = item.length[mode] + " · Simulation";
    el("mp4").href = path;
    el("practice").href = "/?practice=" + item.practice + "#academy";
    el("reference").href = item.url;
    el("reference").textContent = item.source + " ↗";
    el("reading").open = false;
    el("full").setAttribute("aria-pressed", String(!mode));
    el("short").setAttribute("aria-pressed", String(!!mode));
    choices.forEach((choice, i) => choice.setAttribute("aria-pressed", String(i === index)));
    el("chapters").replaceChildren();
    el("transcript").replaceChildren();
    item.chapters[mode].forEach(([start, title], i) => {
      const button = document.createElement("button");
      button.className = "cue";
      button.type = "button";
      const stamp = document.createElement("span");
      stamp.textContent = Math.floor(start / 60) + ":" + String(Math.floor(start % 60)).padStart(2, "0");
      button.append(stamp, document.createTextNode(title));
      button.onclick = () => {
        video.currentTime = start;
        video.play().catch(err => { if (err.name !== "AbortError") el("fallback").hidden = false; });
        if (mobile.matches) el("stage").scrollIntoView({block:"center"});
      };
      el("chapters").append(button);
      const p = document.createElement("p");
      const heading = document.createElement("strong");
      heading.textContent = title;
      p.append(heading, document.createTextNode(item.transcripts[mode][i]));
      el("transcript").append(p);
    });
    document.title = item.title + " | ThreatDrill Academy";
    if (!init) {
      const url = new URL(location.href);
      url.searchParams.set("lesson", item.key.toLowerCase());
      if (mode) url.searchParams.set("preview", "1");
      else url.searchParams.delete("preview");
      history.replaceState(null, "", url);
    }
    markChapter();
    alignGallery();
  }

  choices.forEach((choice, i) => choice.onclick = () => {
    if (i !== selected) choose(i, format);
    if (mobile.matches) el("title").scrollIntoView({block:"start"});
  });
  el("full").onclick = () => { if (format) choose(selected, 0); };
  el("short").onclick = () => { if (!format) choose(selected, 1); };
  video.addEventListener("timeupdate", markChapter);
  video.addEventListener("seeked", markChapter);
  video.addEventListener("error", () => { el("fallback").hidden = false; });
  video.addEventListener("playing", () => { el("fallback").hidden = true; });
  window.addEventListener("resize", alignGallery);
  choose(selected, format, true);
})();
