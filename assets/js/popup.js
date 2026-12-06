/* David Betka — invitation à laisser son email, affichée une fois après 20 secondes.
   Natif, accessible (<dialog>), jamais affichée deux fois dans les 30 jours, ni sur les pages à formulaire.
   Aucun faux succès : sans service d'envoi (data-endpoint), le message s'ouvre dans la messagerie. */
(function () {
  "use strict";
  var script = document.currentScript;
  var DELAY = 20000, KEY = "db-popup-v1", DAYS = 30, TO = "contact@davidbetka.com";
  var endpoint = script && script.getAttribute("data-endpoint") || "";
  var root = script ? new URL("../../", script.src).href : "";

  var force = /[?&]popup=1/.test(location.search);
  if (document.querySelector("form[data-form]")) return;
  try {
    if (force) throw 0;
    var seen = parseInt(localStorage.getItem(KEY) || "0", 10);
    if (seen && Date.now() - seen < DAYS * 864e5) return;
  } catch (e) {}
  if (typeof HTMLDialogElement === "undefined") return;

  function remember() {
    if (force) return; try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }

  var dlg = document.createElement("dialog");
  dlg.className = "popup";
  dlg.setAttribute("aria-labelledby", "popup-title");
  dlg.innerHTML =
    '<button type="button" class="popup__close" data-close aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button>' +
    '<div class="popup__media"><img src="' + root + 'assets/images/hero-scene-900.webp" width="900" height="600" alt="David Betka sur scène, devant un projecteur bleu"></div>' +
    '<div class="popup__body">' +
      '<h2 id="popup-title">Être prévenu des prochaines dates</h2>' +
      '<p>Une projection, un spectacle, un nouveau film : laissez votre email, David Betka vous écrit quand il y a du nouveau.</p>' +
      '<form class="popup__form" novalidate>' +
        '<div class="field"><label for="popup-email">Email</label><input id="popup-email" name="email" type="email" autocomplete="email" required aria-describedby="popup-email-err"><p class="field__error" id="popup-email-err" role="alert"></p></div>' +
        '<div class="field field--check"><input id="popup-consent" name="consentement" type="checkbox" required aria-describedby="popup-consent-err"><label for="popup-consent">J’accepte de recevoir des nouvelles de David Betka par email. Je peux me désinscrire à tout moment.</label><p class="field__error" id="popup-consent-err" role="alert"></p></div>' +
        '<div class="field field--trap" aria-hidden="true"><label for="popup-site">Ne pas remplir</label><input id="popup-site" name="site" type="text" tabindex="-1" autocomplete="off"></div>' +
        '<div class="popup__actions"><button class="btn btn--primary" type="submit">Me prévenir</button><button class="btn btn--ghost" type="button" data-close>Plus tard</button></div>' +
        '<p class="form__status" role="status" aria-live="polite" hidden></p>' +
      '</form>' +
    '</div>';
  document.body.appendChild(dlg);

  var form = dlg.querySelector("form");
  var email = form.elements.email, consent = form.elements.consentement;
  var status = dlg.querySelector(".form__status");
  var submit = form.querySelector('[type="submit"]');
  var lastFocus = null;

  function err(el, msg) {
    el.closest(".field").querySelector(".field__error").textContent = msg;
    if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
  }
  function say(msg, bad) { status.hidden = false; status.textContent = msg; status.classList.toggle("form__status--error", !!bad); }

  function show() {
    if (document.querySelector("dialog[open]")) { setTimeout(show, 5000); return; }
    lastFocus = document.activeElement;
    remember();
    dlg.showModal();
    document.body.classList.add("has-dialog");
  }

  dlg.addEventListener("click", function (e) {
    if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
  });
  dlg.addEventListener("close", function () {
    document.body.classList.remove("has-dialog");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.hidden = true;
    if (form.elements.site.value) return;
    var v = email.value.trim(), ok = true;
    if (!v) { err(email, "Saisissez votre email."); ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { err(email, "Saisissez une adresse valide, par exemple nom@exemple.fr."); ok = false; }
    else err(email, "");
    if (!consent.checked) { err(consent, "Cochez cette case pour continuer."); ok = false; } else err(consent, "");
    if (!ok) { (email.getAttribute("aria-invalid") ? email : consent).focus(); return; }

    var subject = "[Liste d’information] Inscription";
    if (endpoint) {
      submit.disabled = true; submit.setAttribute("aria-busy", "true");
      fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify({ sujet: subject, formulaire: "Liste d’information", donnees: { email: v } }) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say("Merci, votre adresse a bien été enregistrée.", false); })
        .catch(function () { say("L’inscription n’a pas pu aboutir. Réessayez dans un instant ou écrivez à " + TO + ".", true); })
        .then(function () { submit.disabled = false; submit.removeAttribute("aria-busy"); });
      return;
    }
    say("Votre messagerie va s’ouvrir avec la demande d’inscription. Rien n’est envoyé tant que vous ne validez pas depuis votre messagerie.", false);
    window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent("Bonjour, merci de m’ajouter à la liste d’information.\nMon email : " + v);
  });

  if (force) { show(); return; }
  setTimeout(show, DELAY);
})();
