/* David Betka — filtre du catalogue vidéo (natif). Sans JavaScript, toutes les vidéos restent affichées. */
(function () {
  "use strict";
  var bar = document.querySelector(".filters");
  if (!bar) return;
  var chips = [].slice.call(bar.querySelectorAll("[data-filter]"));
  var sections = [].slice.call(document.querySelectorAll("[data-cat]"));
  var status = document.querySelector(".filters__status");
  var labels = { all: "Toutes les vidéos affichées", film: "Films affichés", spectacle: "Spectacles affichés", tv: "Passages télé et radio affichés" };
  bar.hidden = false;

  function apply(f, push) {
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-filter") === f)); });
    sections.forEach(function (s) { s.hidden = !(f === "all" || s.getAttribute("data-cat") === f); });
    if (status) status.textContent = labels[f] || "";
    if (push) {
      var url = f === "all" ? location.pathname : location.pathname + "?type=" + f;
      history.replaceState(null, "", url);
    }
  }
  chips.forEach(function (c) {
    c.addEventListener("click", function () { apply(c.getAttribute("data-filter"), true); });
  });
  var m = /[?&]type=(film|spectacle|tv)/.exec(location.search);
  apply(m ? m[1] : "all", false);
})();
