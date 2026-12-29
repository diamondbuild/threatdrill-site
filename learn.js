(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const { lessons, paths, episodes, followUps } = courseGuide;
  const query = new URLSearchParams(location.search);
  const make = (tag, text, css = "") => {
    const el = document.createElement(tag);
    el.textContent = text;
    if (css) el.className = css;
    return el;
  };
  const library = $("library");
  function revealLibrary() {
    library.open = true;
    library.scrollIntoView({block:"start"});
    $("search").focus({preventScroll:true});
  }
  $("browse").onclick = event => {
    event.preventDefault();
    history.replaceState(null,"","#library");
    revealLibrary();
  };
  if (location.hash === "#library") library.open = true;
  const select = $("path");
  paths.forEach(({path},i) => {
    select.add(new Option(path,i));
    $("group").add(new Option(path,path));
  });
  function preview(n, data = paths[n]) {
    const lesson = lessons.find(l => l.id === data.id);
    select.value = String(n);
    $("lesson-title").textContent = lesson.title;
    $("lesson-meta").textContent = lesson.level + " · " + lesson.minutes + " min in the app";
    const title = make("h4",data.q);
    title.id = "quiz-question";
    title.tabIndex = -1;
    const group = make("div","","quiz-options");
    group.setAttribute("role","group");
    group.setAttribute("aria-labelledby", title.id);
    const result = make("div","","rationale");
    result.setAttribute("aria-live","polite");
    const actions = make("div","","sample-actions");
    data.choices.forEach((choice,i) => {
      const button = make("button","");
      button.append(make("span","AB"[i]),make("b",choice));
      button.onclick = () => {
        if (button.getAttribute("aria-disabled")) return;
        const correct = i === data.answer;
        Array.from(group.children).forEach((b,k) => {
          b.setAttribute("aria-disabled","true");
          if (k === data.answer) b.classList.add("right");
        });
        if (!correct) button.classList.add("wrong");
        result.append(make("strong",correct ? "Good call." : "Best answer · " + "AB"[data.answer]),make("p",data.why[i]));
        const again = make("button","Try again"), next = make("button","Next preview →");
        again.onclick = () => { preview(n,data); $("quiz-question").focus(); };
        next.onclick = () => { preview((n+1)%paths.length); $("quiz-question").focus(); };
        actions.append(again,next);
        if (actions.getBoundingClientRect().bottom > innerHeight) actions.scrollIntoView({block:"nearest"});
      };
      group.append(button);
    });
    $("challenge").replaceChildren(title,group,result,actions);
  }
  select.onchange = () => preview(Number(select.value));
  const practice = query.get("practice");
  const initialPath = paths.findIndex(p => p.id === practice);
  preview(initialPath < 0 ? 0 : initialPath);
  if (initialPath >= 0 && location.hash === "#academy") {
    window.addEventListener("load", () => {
      if (location.hash === "#academy" && matchMedia("(max-width:760px)").matches) {
        $("sample").scrollIntoView({block:"start",behavior:"instant"});
      }
    }, {once:true});
  }
  function showQuestion(id, extra) {
    const lesson = lessons.find(l => l.id === id);
    const n = paths.findIndex(p => p.path === lesson.path);
    const question = extra || paths.find(p => p.id === id) || followUps.find(p => p.id === id);
    preview(n,question);
    $("sample").scrollIntoView({block:"center"});
    $("quiz-question").focus({preventScroll:true});
  }
  let limit = 6;
  function list(extend = false) {
    limit = extend ? limit + 12 : 6;
    const query = $("search").value.trim().toLowerCase().split(/\s+/);
    const hits = lessons.filter(l => (!$("group").value || l.path === $("group").value) &&
      (!$("level").value || l.level === $("level").value) &&
      query.every(word => [l.title,l.path,l.goal,l.id].join(" ").toLowerCase().includes(word)));
    $("matches").textContent = hits.length ? Math.min(hits.length,limit) + " of " + hits.length + " lessons" : "No matching lessons. Try a different topic.";
    $("more").hidden = limit >= hits.length;
    const cards = hits.slice(0,limit).map(l => {
      const card = make("article","","unit");
      card.append(make("div",l.path,"unit-path"),make("h3",l.title),make("p",l.goal),
        make("div",l.level + "   ·   " + l.minutes + " min","meta"));
      if ([...paths,...followUps].some(p => p.id === l.id)) {
        const link = make("button","Try this question ↗","unit-link");
        link.onclick = () => showQuestion(l.id);
        card.appendChild(link);
      }
      return card;
    });
    $("syllabus").replaceChildren(...cards);
  }
  ["search","group","level"].forEach(id => $(id).oninput = () => list());
  $("more").onclick = () => {
    const firstNew = limit;
    list(true);
    const article = $("syllabus").children[firstNew];
    if (article) {article.tabIndex=-1;article.focus();}
  };
  $("reset").onclick = () => {
    ["search","group","level"].forEach(id => $(id).value="");
    list(); $("search").focus();
  };
  list();

  const player = $("short");
  const available = e => !e.release || Date.now() >= Date.parse(e.release);
  const stamp = time => "0:" + String(time).padStart(2,"0");
  let chosen = 0;
  const clips = episodes.map((episode,i) => {
    const row = make("button","","clip");
    row.append(make("span",i ? String(i).padStart(2,"0") : "▶"),make("b",episode.title),make("small",""));
    row.onclick = () => {
      if (!available(episode)) return;
      openFilm(i);
      play();
      if (matchMedia("(max-width:760px)").matches) $("short").scrollIntoView({block:"center"});
    };
    $("playlist").append(row);
    return row;
  });
  function refresh() {
    clips.forEach((row,i) => {
      const episode = episodes[i];
      row.disabled = !available(episode);
      row.lastChild.textContent = row.disabled ? "Dec " + episode.release.slice(8,10) : stamp(episode.time);
      row.setAttribute("aria-pressed", String(i === chosen));
    });
    const upcoming = clips.some(row => row.disabled);
    const intro = "See what you’ll learn and how to play along in 26 seconds.";
    $("guide").textContent = chosen === 0 ?
      intro + (upcoming ? " New lessons arrive December 21–27 at 11:30 a.m. Eastern." : " Then pick a lesson below.") :
      "Watch the Short, then try the practice question to see what you’d do.";
  }
  function openFilm(i) {
    chosen = i;
    const item = episodes[i];
    player.pause();
    player.removeAttribute("src");
    player.load();
    player.setAttribute("aria-label",item.title + " with on-screen captions");
    $("cover").hidden = false;
    $("cover").setAttribute("aria-label","Play " + item.title);
    $("cover-title").textContent = item.title;
    $("length").textContent = "Play · " + stamp(item.time);
    $("backup").href = item.url;
    $("backup").hidden = true;
    $("words").open = false;
    $("transcript").textContent = item.words;
    const lesson = lessons.find(l => l.id === item.lesson);
    $("related").textContent = lesson ? "Try a question on " + lesson.title + " →" : "Try an Academy question →";
    $("related").onclick = () => {
      player.pause();
      showQuestion(item.lesson || paths[0].id, followUps.find(q => q.episode === i));
    };
    $("words").querySelector("summary").textContent = item.source ? "Transcript & source" : "Transcript";
    $("source").hidden = !item.source;
    if (item.source) $("source").href = item.source;
    refresh();
  }
  function failed() {
    $("backup").hidden = false;
    $("cover").hidden = false;
    $("length").textContent = "Retry video";
  }
  function play() {
    if (!available(episodes[chosen])) return;
    player.src = episodes[chosen].url;
    $("cover").hidden = true;
    $("backup").hidden = true;
    player.play().catch(err => { if (err.name !== "AbortError") failed(); });
  }
  player.addEventListener("error", () => { if (player.hasAttribute("src")) failed(); });
  player.onended = () => { $("cover").hidden=false; $("length").textContent="Replay"; };
  $("cover").onclick = play;
  const number = /^ep0([1-7])$/.exec(query.get("utm_content"));
  const referred = query.get("utm_campaign") === "week1" && number ? Number(number[1]) : 0;
  if (query.get("video") === "welcome") {
    openFilm(0);
  } else if (referred && available(episodes[referred])) {
    openFilm(referred);
    const button = document.querySelector(".lesson-entry");
    button.firstChild.textContent = "Try the quiz ";
    button.onclick = event => {
      event.preventDefault();
      showQuestion(episodes[referred].lesson,followUps.find(q => q.episode === referred));
    };
    document.querySelector(".trailer-link").setAttribute("aria-label","Watch " + episodes[referred].title);
  } else {
    openFilm(episodes.reduce((n,e,i) => available(e) ? i : n,0));
  }
  if (clips.some(row=>row.disabled)) setInterval(refresh,30000);
  document.addEventListener("visibilitychange", () => {if(document.hidden) player.pause(); else refresh();});
  document.addEventListener("click", event => {if(event.target.closest("[data-play]")) player.pause();});
  const periods = Array.from(document.querySelectorAll("[data-period]"));
  periods.forEach(button => button.onclick = () => {
    periods.forEach(btn => btn.setAttribute("aria-pressed",String(button === btn)));
    const annual = button.dataset.period === "year";
    $("cost").replaceChildren(annual ? "$79.99" : "$9.99",
      make("small",annual ? "Billed annually · about $6.67 per month" : "Billed monthly · $79.99 with annual billing"));
  });
})();
