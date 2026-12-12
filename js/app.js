(function () {
  "use strict";
  var data = window.BARK;
  var all = data.sections;
  var ready = all.filter(function (s) { return !s.placeholder; });
  var app = document.getElementById("app");
  var tab = "legend";

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function paras(list) { return list.map(function (p) { return "<p>" + p + "</p>"; }).join(""); }
  function img(n, kind) { return "img/" + n + "-" + kind + ".jpg"; }

  function menu(activeId) {
    var items = all.map(function (s) {
      var label = s.id + ". " + esc(s.title);
      if (s.placeholder) {
        return '<li class="soon"><span>' + label + "<em>wkrótce</em></span></li>";
      }
      return '<li class="' + (s.id === activeId ? "active" : "") + '"><a href="#/' + s.id + '">' +
        label + '<span class="chev">›</span></a></li>';
    }).join("");
    return '<nav class="menu"><a class="menu-head" href="#/">' + esc(data.title) + "</a><ol>" + items + "</ol></nav>";
  }

  function renderHome() {
    document.title = "BARK - Protokół treningowy";
    var cards = ready.map(function (s) {
      return '<a class="card" href="#/' + s.id + '"><span class="card-img"><img src="' + img(s.id, "usg") +
        '" alt="" loading="lazy"></span><span class="card-txt"><b>' + s.id + ".</b> " + esc(s.title) +
        '<small>' + esc(s.axis) + "</small></span></a>";
    }).join("");
    app.innerHTML =
      '<div class="layout home-layout">' +
        '<div class="desk-only side">' + menu(null) + "</div>" +
        '<main class="landing">' +
          '<header class="hero">' +
            '<div class="hero-txt">' +
              '<p class="kicker">Protokół treningowy</p>' +
              "<h1>USG barku</h1>" +
              "<p>" + ready.length + " projekcji krok po kroku. Przy każdej: pozycja pacjenta, ułożenie głowicy, obraz USG z legendą i opis badania.</p>" +
              '<a class="cta" href="#/1">Zacznij od 1. projekcji ›</a>' +
            "</div>" +
            '<a class="hero-img" href="#/1"><img src="' + img(1, "usg") + '" alt="Obraz USG: bruzda międzyguzkowa w osi krótkiej"></a>' +
          "</header>" +
          '<section class="cards">' + cards + "</section>" +
          '<p class="install-tip">Na telefonie dodaj do ekranu głównego, aby korzystać jak z aplikacji, także offline.</p>' +
        "</main>" +
      "</div>";
  }

  function videoBlock(s) {
    var v = s.video;
    if (v && v.indexOf("youtube:") === 0) {
      return '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.slice(8)) +
        '?rel=0&playsinline=1" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy" title="Nagranie"></iframe>';
    }
    if (v) {
      return '<video src="' + esc(v) + '" poster="' + img(s.id, "nagranie") + '" controls playsinline preload="none"></video>';
    }
    return '<button data-zoom="' + img(s.id, "nagranie") + '"><img src="' + img(s.id, "nagranie") +
      '" alt="Kadr z nagrania" loading="lazy"></button><span class="soon">Nagranie wkrótce</span>';
  }

  function renderSection(s) {
    var idx = ready.indexOf(s);
    var prev = ready[idx - 1], next = ready[idx + 1];
    document.title = s.id + ". " + s.title + " · BARK";

    var progress = ready.map(function (r) {
      return '<a href="#/' + r.id + '" class="' + (r.id <= s.id ? "on" : "") + '" aria-label="Sekcja ' + r.id + '"></a>';
    }).join("");

    var prevLink = prev ? '<a class="prev" href="#/' + prev.id + '">‹ Poprzednia</a>' : '<a class="prev" href="#/">☰ Menu</a>';
    var nextLink = next ? '<a class="next" href="#/' + next.id + '">Następna ›</a>' : '<span class="disabled">Koniec</span>';

    app.innerHTML =
      '<div class="layout">' +
        '<div class="desk-only">' + menu(s.id) + "</div>" +
        "<main>" +
          '<header class="topbar"><a class="back" href="#/" aria-label="Menu">☰</a>' +
            '<span class="brand">BARK · PROTOKÓŁ</span><span class="count">' + s.id + " / " + ready.length + "</span></header>" +
          '<div class="progress">' + progress + "</div>" +
          '<div class="tabs"><h1><b>' + s.id + ".</b> " + esc(s.title) + "</h1>" +
            '<div role="tablist" aria-label="Widok sekcji">' +
              '<button role="tab" data-tab="legend" aria-selected="' + (tab === "legend") + '">Legenda</button>' +
              '<button role="tab" data-tab="rec" aria-selected="' + (tab === "rec") + '">Nagranie</button>' +
            "</div></div>" +
          '<article class="section tab-' + tab + '">' +
            '<h1 class="section-title" style="margin:0;font-weight:400"><b>' + s.id + ".</b> " + esc(s.title) + "</h1>" +
            '<section class="panel imgpanel"><div class="panel-head">OBRAZ USG <span>' + esc(s.axis) + "</span></div>" +
              '<div class="imgbody">' +
                '<div class="usg"><button class="usg-img" data-zoom="' + img(s.id, "usg") + '"><img src="' + img(s.id, "usg") +
                '" alt="Obraz USG: ' + esc(s.title) + '"><span class="zoom-badge" aria-label="Pełny ekran"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></span></button></div>' +
                '<div class="photos">' +
                  '<button data-zoom="' + img(s.id, "glowica") + '"><img src="' + img(s.id, "glowica") + '" alt="Ułożenie głowicy" loading="lazy"></button>' +
                  '<button data-zoom="' + img(s.id, "badajacy") + '"><img src="' + img(s.id, "badajacy") + '" alt="Badający" loading="lazy"></button>' +
                "</div>" +
              "</div></section>" +
            '<section class="panel legend-panel"><div class="panel-body legend">' + paras(s.legend) + "</div></section>" +
            '<section class="panel patient"><div class="panel-head">PW PACJENTA:</div><div class="panel-body">' + paras(s.patient) + "</div></section>" +
            '<section class="panel exam"><div class="panel-head">BADANIE:</div><div class="panel-body">' + paras(s.exam) + "</div></section>" +
            '<section class="panel rec"><div class="panel-head">NAGRANIE <span>' + s.id + ". " + esc(s.title) + '</span></div>' +
              '<div class="video">' + videoBlock(s) + "</div></section>" +
          "</article>" +
          '<nav class="pager">' + prevLink + nextLink + "</nav>" +
        "</main>" +
      "</div>";
  }

  function route() {
    var m = location.hash.match(/^#\/(\d+)/);
    var s = m && ready.filter(function (x) { return x.id === +m[1]; })[0];
    if (s) renderSection(s); else renderHome();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();

  // Przesuwanie palcem między sekcjami
  var sx = 0, sy = 0, st = 0;
  document.addEventListener("touchstart", function (e) {
    if (!lb.hidden || e.touches.length > 1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now();
  }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (!lb.hidden || !sx) return;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    sx = 0;
    if (Date.now() - st > 600 || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
    var m = location.hash.match(/^#\/(\d+)/);
    if (!m) return;
    var i = ready.findIndex(function (x) { return x.id === +m[1]; });
    var t = ready[i + (dx < 0 ? 1 : -1)];
    if (t) location.hash = "#/" + t.id;
  }, { passive: true });

  // Podgląd zdjęć na pełnym ekranie
  var lb = document.getElementById("lightbox");
  var lbImg = lb.querySelector("img");
  var lastTap = 0;
  app.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tab]");
    if (t) {
      tab = t.getAttribute("data-tab");
      var art = app.querySelector(".section");
      art.className = "section tab-" + tab;
      app.querySelectorAll("[data-tab]").forEach(function (x) {
        x.setAttribute("aria-selected", x === t ? "true" : "false");
      });
      return;
    }
    var b = e.target.closest("[data-zoom]");
    if (!b) return;
    lbImg.src = b.getAttribute("data-zoom");
    lb.classList.remove("zoomed");
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  });
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
  lb.querySelector(".lightbox-close").addEventListener("click", closeLb);
  lb.addEventListener("click", function (e) {
    if (e.target.closest(".lightbox-close")) return;
    var now = Date.now();
    if (now - lastTap < 320) lb.classList.toggle("zoomed");
    lastTap = now;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lb.hidden) closeLb();
  });

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
