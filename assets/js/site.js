/* David Betka — interactions communes : menu mobile, en-tête, révélation, galerie, lien actif.
   JavaScript natif, aucune dépendance. Le contenu reste lisible si ce script échoue. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- En-tête : transparent tout en haut, plein ensuite ---------- */
  var header = document.querySelector(".site-header");
  function updateHeader() {
    if (!header) return;
    var top = window.scrollY < 24 && !header.hasAttribute("data-solid");
    header.classList.toggle("is-top", top);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var desktop = window.matchMedia("(min-width: 900px)");

  function setMenu(open, returnFocus) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".nav-toggle__label").textContent = open ? "Fermer" : "Menu";
    nav.classList.toggle("is-open", open);
    if (header) header.classList.toggle("menu-open", open);
    if (open) {
      var first = nav.querySelector("a");
      if (first) first.focus();
    } else if (returnFocus) {
      toggle.focus();
    }
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true", false);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false, false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false, true);
      }
      /* Le focus reste dans le menu ouvert (Tab / Maj+Tab) */
      if (e.key === "Tab" && toggle.getAttribute("aria-expanded") === "true" && !desktop.matches) {
        var items = [toggle].concat([].slice.call(nav.querySelectorAll("a")));
        var i = items.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    });
    var onChange = function () { if (desktop.matches) setMenu(false, false); };
    if (desktop.addEventListener) desktop.addEventListener("change", onChange);
    else if (desktop.addListener) desktop.addListener(onChange);
  }

  /* ---------- Lien actif selon la section visible (ancres de l'accueil) ---------- */
  var anchorLinks = [].slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  if (anchorLinks.length && "IntersectionObserver" in window) {
    var map = {};
    anchorLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var current = null;
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          if (current) current.classList.remove("is-active");
          current = map[en.target.id];
          current.classList.add("is-active");
          var home = document.querySelector('.site-nav a[aria-current="page"]');
          if (home) home.removeAttribute("aria-current");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    /* sections secondaires rattachées à une entrée du menu */
    var alias = { scene: "projets", medias: "projets", transmission: "parcours", coulisses: "projections" };
    Object.keys(alias).forEach(function (id) { if (map[alias[id]]) map[id] = map[alias[id]]; });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- Révélation au défilement (une seule fois) ---------- */
  var revealEls = [].slice.call(document.querySelectorAll("[data-reveal]"));
  if (revealEls.length) {
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Galerie manuelle : flèches, clavier, geste tactile (défilement natif) ---------- */
  document.querySelectorAll("[data-gallery]").forEach(function (root) {
    var track = root.querySelector(".gallery-track");
    var prev = root.querySelector("[data-gallery-prev]");
    var next = root.querySelector("[data-gallery-next]");
    if (!track) return;

    function step() {
      var item = track.querySelector(".gallery-item");
      if (!item) return track.clientWidth * 0.8;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return item.getBoundingClientRect().width + gap;
    }
    function scrollByStep(dir) {
      track.scrollBy({ left: dir * step(), behavior: reduceMotion.matches ? "auto" : "smooth" });
    }
    function sync() {
      var max = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
    }
    if (prev) prev.addEventListener("click", function () { scrollByStep(-1); });
    if (next) next.addEventListener("click", function () { scrollByStep(1); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); scrollByStep(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); scrollByStep(-1); }
      else if (e.key === "Home") { e.preventDefault(); track.scrollTo({ left: 0 }); }
      else if (e.key === "End") { e.preventDefault(); track.scrollTo({ left: track.scrollWidth }); }
    });
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
  });
})();
