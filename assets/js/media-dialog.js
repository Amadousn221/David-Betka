/* David Betka — lecteur vidéo modal.
   Chaque déclencheur est un lien vers la vidéo YouTube (<a href="https://www.youtube.com/watch?v=ID" data-video-id="ID">).
   Sans JavaScript, le lien ouvre YouTube. Avec JavaScript, la vidéo n'est chargée qu'au clic. */
(function () {
  "use strict";

  var triggers = [].slice.call(document.querySelectorAll("[data-video-id]"));
  if (!triggers.length) return;

  var dialog = document.createElement("dialog");
  dialog.className = "media-dialog";
  dialog.setAttribute("aria-labelledby", "media-dialog-title");
  dialog.innerHTML =
    '<div class="media-dialog__bar">' +
      '<p class="media-dialog__title" id="media-dialog-title"></p>' +
      '<button type="button" class="media-dialog__close" data-close>Fermer<span class="visually-hidden"> la vidéo</span></button>' +
    '</div>' +
    '<div class="media-dialog__frame"></div>' +
    '<p class="media-dialog__fallback">Si la vidéo ne se charge pas, <a target="_blank" rel="noopener" data-fallback>ouvrez-la sur YouTube</a>.</p>';
  document.body.appendChild(dialog);

  if (typeof dialog.showModal !== "function") return; /* anciens navigateurs : le lien YouTube reste actif */

  var frame = dialog.querySelector(".media-dialog__frame");
  var titleEl = dialog.querySelector(".media-dialog__title");
  var fallback = dialog.querySelector("[data-fallback]");
  var lastFocus = null;

  function open(trigger) {
    var id = trigger.getAttribute("data-video-id");
    var title = trigger.getAttribute("data-video-title") || "Vidéo";
    lastFocus = trigger;
    titleEl.textContent = title;
    fallback.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(id);

    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&modestbranding=1";
    iframe.title = title;
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    frame.appendChild(iframe);

    document.body.classList.add("has-dialog");
    dialog.showModal();
  }

  function cleanup() {
    frame.textContent = ""; /* retire l'iframe : le son s'arrête */
    document.body.classList.remove("has-dialog");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  triggers.forEach(function (t) {
    t.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; /* ouverture dans un nouvel onglet */
      e.preventDefault();
      open(t);
    });
  });

  dialog.addEventListener("close", cleanup);
  dialog.addEventListener("click", function (e) {
    /* clic sur le fond (backdrop) ou sur le bouton Fermer */
    if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
  });
})();
