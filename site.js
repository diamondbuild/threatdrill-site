(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const icon = id => '<svg class="i ' + id + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>';
  const modal = $("#exercise");
  const session = $(".session");
  const art = $(".art");
  const video = $(".motion");
  const transport = $(".transport");
  const posters = all(".object");
  const menu = $("#menu");
  const menuButton = $(".menu-btn");
  const tabs = all(".tabs button");
  const screens = all(".screen");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const number = value => String(value).padStart(2, "0");
  let current = 0;
  let question = 0;
  let score = 0;
  let visible = false;
  let paused = false;
  let suppressedClick = false;
  let start;

  function showMenu(open) {
    menu.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.innerHTML = icon(open ? "close" : "menu");
  }
  menuButton.onclick = () => showMenu(!menu.classList.contains("open"));
  menu.onclick = () => showMenu(false);
  document.addEventListener("click", event => {
    if (menu.classList.contains("open") && !event.composedPath().includes($(".bar"))) showMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      showMenu(false);
      menuButton.focus();
    }
  });
  document.addEventListener("focusin", event => {
    if (!event.composedPath().includes($(".bar")) && menu.classList.contains("open")) showMenu(false);
  });

  // Load the loop only when the drive is on screen. Keep the still until playback starts.
  function toggleTransport(stopped) {
    transport.classList.toggle("paused", stopped);
    transport.setAttribute("aria-label", stopped ? "Play animation" : "Pause animation");
  }
  function updateMotion() {
    const allowed = current === 0 && !reduceMotion.matches && !navigator.connection?.saveData && !video.error;
    transport.hidden = !allowed || !video.classList.contains("visible");
    if (!allowed || !visible || paused || document.hidden || modal.open) {
      video.pause();
      if (!allowed) {
        video.classList.remove("visible");
        posters[0].classList.remove("covered");
      }
      return;
    }
    if (!video.hasAttribute("src")) video.src = video.dataset.src;
    video.muted = true;
    video.play().catch(() => {
      // The still also works in Low Power Mode and browsers without H.264 playback.
      if (!video.classList.contains("visible")) transport.hidden = true;
    });
  }
  video.onplaying = () => {
    if (current || reduceMotion.matches) return updateMotion();
    video.classList.add("visible");
    posters[0].classList.add("covered");
    transport.hidden = false;
    toggleTransport(false);
  };
  video.onerror = () => {
    video.classList.remove("visible");
    posters[0].classList.remove("covered");
    transport.hidden = true;
  };
  transport.onclick = () => {
    paused = !paused;
    toggleTransport(paused);
    updateMotion();
  };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateMotion();
    }).observe(art);
  }
  reduceMotion.addEventListener("change", updateMotion);
  document.addEventListener("visibilitychange", updateMotion);

  function selectCase(index) {
    current = (index + previews.length) % previews.length;
    posters.forEach((poster, i) => {
      poster.classList.toggle("active", current === i);
      poster.setAttribute("aria-hidden", String(i !== current));
    });
    $(".counter").innerHTML = "Case " + number(current + 1) + " <b>/ " + number(previews.length) + "</b>";
    $(".case-caption strong").textContent = previews[current].title;
    $(".hit").setAttribute("aria-label", "Play " + previews[current].title + " preview");
    updateMotion();
  }
  $(".prev").onclick = () => selectCase(current - 1);
  $(".next").onclick = () => selectCase(current + 1);
  $(".showcase").onkeydown = event => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      selectCase(current + (event.key === "ArrowRight" ? 1 : -1));
    }
  };
  art.addEventListener("pointerdown", e => {
    suppressedClick = false;
    start = e.isPrimary ? [e.clientX, e.clientY] : null;
    if (e.target === $(".hit")) e.target.setPointerCapture(e.pointerId);
  });
  art.addEventListener("pointercancel", () => { start = null; });
  art.addEventListener("pointerup", e => {
    if (!start) return;
    const dx = e.clientX - start[0];
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(e.clientY - start[1])) {
      suppressedClick = true;
      selectCase(current + (dx < 0 ? 1 : -1));
    }
    start = null;
  });

  function chooseTab(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = i !== index;
      screens[i].hidden = i !== index;
      if (i === index) screens[i].querySelector("img").loading = "eager";
    });
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => chooseTab(i);
    tab.onkeydown = e => {
      const index = { ArrowRight: (i+1) % tabs.length, ArrowLeft: (i+tabs.length-1) % tabs.length,
        Home: 0, End: tabs.length-1 }[e.key];
      if (typeof index !== "number") return;
      e.preventDefault();
      chooseTab(index);
      tabs[index].focus();
    };
  });

  // The session is local to this dialog. No scores, identifiers or events leave the page.
  function focusStart(selector) {
    modal.scrollTop = 0;
    $(selector).focus({ preventScroll: true });
  }
  function startCase() {
    question = score = 0;
    $("#case-name").textContent = previews[current].title;
    $("#case-thumb").src = "assets/" + previews[current].art + ".webp";
    if (!modal.open) modal.showModal();
    updateMotion();
    showStep();
  }
  function showStep() {
    const steps = previews[current].steps;
    const step = steps[question];
    const bars = steps.map((_, i) => '<span class="' + (i <= question ? "filled" : "") + '"></span>').join("");
    const evidence = (step.evidence || []).map(([title, detail]) =>
      '<div><dt>' + title + '</dt><dd>' + detail + '</dd></div>').join("");
    const answers = step.options.map(([title, detail], i) =>
      '<button class="option"><span class="letter" aria-hidden="true">' + "ABC"[i] +
      '</span><span><b>' + title + '</b><small>' + detail + '</small></span></button>').join("");
    session.innerHTML = '<div class="step-count">Decision ' + (question + 1) + ' of ' + steps.length + bars +
      '</div><h3 tabindex="-1" id="decision" aria-describedby="situation">' + step.question +
      '</h3><p id="situation">' + step.brief + '</p>' +
      (evidence ? '<dl class="records">' + evidence + '</dl>' : '') +
      '<div class="choices" role="group" aria-labelledby="decision">' + answers + '</div>';
    const choices = all(".option");
    choices.forEach((button, i) => {
      button.onclick = () => {
        const ok = i === step.best;
        if (ok) score++;
        choices.forEach(choice => { choice.disabled = true; });
        choices[step.best].classList.add("correct");
        choices[step.best].firstElementChild.innerHTML = icon("ok");
        if (!ok) {
          button.classList.add("incorrect");
          button.firstElementChild.innerHTML = icon("close");
        }
        const last = question === steps.length - 1;
        const feedback = document.createElement("div");
        feedback.className = "feedback";
        feedback.tabIndex = -1;
        feedback.innerHTML = (ok ? "<strong>Good call.</strong>" :
          '<strong class="miss">Best answer · ' + step.options[step.best][0] + '</strong>') +
          '<p>' + step.feedback + '</p><button class="btn lime advance">' +
          (last ? "See your debrief" : "Next decision") + icon("arrow") + '</button>';
        session.appendChild(feedback);
        $(".advance").onclick = () => {
          if (last) return finishCase();
          question++;
          showStep();
        };
        feedback.focus({ preventScroll: true });
        modal.scrollTop = modal.scrollHeight;
      };
    });
    focusStart("#decision");
  }
  function finishCase() {
    const next = (current + 1) % previews.length;
    session.innerHTML = '<div class="result" tabindex="-1"><div class="eyebrow">Preview complete</div>' +
      '<div class="big">' + score + ' / ' + previews[current].steps.length + '</div><h3>' +
      (score === previews[current].steps.length ? "You got every call right." : "Here’s what to remember.") +
      '</h3><p>' + previews[current].takeaway + '</p><a class="btn lime" href="' + $(".install").href +
      '">Play On Shift on iPhone ' + icon("arrow") + '</a>' +
      '<p class="fine">Cases are coming in 2.0.2. On Shift is available now.</p>' +
      '<button class="textlink another">Try ' + previews[next].title + icon("arrow") + '</button></div>';
    $(".another").onclick = () => { selectCase(next); startCase(); };
    focusStart(".result");
  }
  all("[data-play]").forEach(button => {
    button.onclick = event => {
      if (button === $(".hit") && suppressedClick && event.detail) return;
      startCase();
    };
  });
  $(".close").onclick = () => modal.close();
  modal.onclick = event => {
    if (event.target !== modal) return;
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close();
  };
  modal.onclose = () => { session.replaceChildren(); updateMotion(); };
})();
