/* David Betka — formulaires Contact et Collaborer.
   JavaScript natif. Aucun succès n'est affiché sans confirmation réelle :
   - si le formulaire a un attribut data-endpoint, il est envoyé en POST (JSON) et le succès n'est
     affiché qu'après une réponse 2xx ;
   - sinon, repli : la messagerie de l'utilisateur s'ouvre avec le message pré-rempli (mailto:),
     et la page dit clairement que rien n'a encore été envoyé. */
(function () {
  "use strict";

  var TO = "contact@davidbetka.com";

  function $(root, sel) { return root.querySelector(sel); }

  function fieldOf(el) { return el.closest(".field"); }

  function setError(el, msg) {
    var f = fieldOf(el);
    var out = f && f.querySelector(".field__error");
    if (msg) {
      el.setAttribute("aria-invalid", "true");
      if (out) out.textContent = msg;
    } else {
      el.removeAttribute("aria-invalid");
      if (out) out.textContent = "";
    }
  }

  function check(el) {
    if (el.disabled || el.type === "hidden") return true;
    var v = (el.value || "").trim();
    if (el.required && el.type === "checkbox" && !el.checked) {
      setError(el, "Cochez cette case pour continuer.");
      return false;
    }
    if (el.required && el.type !== "checkbox" && !v) {
      setError(el, "Ce champ est obligatoire.");
      return false;
    }
    if (el.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      setError(el, "Saisissez une adresse email valide, par exemple nom@exemple.fr.");
      return false;
    }
    if (el.type === "tel" && v && !/^[+()\d\s.-]{6,}$/.test(v)) {
      setError(el, "Saisissez un numéro valide, par exemple +33 6 12 34 56 78.");
      return false;
    }
    setError(el, "");
    return true;
  }

  function label(el) {
    var l = el.id && document.querySelector('label[for="' + el.id + '"]');
    return l ? l.firstChild.textContent.replace(/\s*\*\s*$/, "").trim() : el.name;
  }

  function value(el) {
    if (el.tagName === "SELECT") return el.options[el.selectedIndex].text;
    return (el.value || "").trim();
  }

  function init(form) {
    var status = $(form, ".form__status");
    var tag = form.getAttribute("data-subject-tag") || "Contact";
    var endpoint = form.getAttribute("data-endpoint") || "";
    var submit = $(form, '[type="submit"]');
    var fields = [].slice.call(form.querySelectorAll("input, select, textarea")).filter(function (el) {
      return !el.closest(".field--trap");
    });

    form.setAttribute("novalidate", "");

    fields.forEach(function (el) {
      el.addEventListener("blur", function () { if (el.getAttribute("aria-invalid") || value(el)) check(el); });
      el.addEventListener("input", function () { if (el.getAttribute("aria-invalid")) check(el); });
      el.addEventListener("change", function () { if (el.getAttribute("aria-invalid")) check(el); });
    });

    function say(msg, isError) {
      status.hidden = false;
      status.textContent = msg;
      status.classList.toggle("form__status--error", !!isError);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.hidden = true;

      var trap = form.querySelector(".field--trap input");
      if (trap && trap.value) return; /* champ piège rempli : robot, on ignore sans rien afficher */

      var firstBad = null;
      fields.forEach(function (el) { if (!check(el) && !firstBad) firstBad = el; });
      if (firstBad) {
        say("Le formulaire contient des erreurs. Corrigez les champs signalés puis réessayez.", true);
        firstBad.focus();
        return;
      }

      var data = {};
      var lines = [];
      fields.forEach(function (el) {
        if (el.type === "checkbox") return;
        var v = value(el);
        data[el.name] = v;
        if (v) lines.push(label(el) + " : " + v);
      });
      var subjectField = form.querySelector('[name="objet"], [name="projet"]');
      var subject = "[" + tag + "] " + (subjectField ? value(subjectField) : "Message") + " — " + (data.nom || "");

      if (endpoint) {
        submit.setAttribute("aria-busy", "true");
        submit.disabled = true;
        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({ sujet: subject, formulaire: tag, donnees: data })
        }).then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          form.reset();
          say("Votre message a bien été transmis.", false);
        }).catch(function () {
          say("Le message n’a pas pu être envoyé. Réessayez dans un instant, ou écrivez directement à " + TO + ".", true);
        }).then(function () {
          submit.removeAttribute("aria-busy");
          submit.disabled = false;
        });
        return;
      }

      /* Repli : messagerie de l'utilisateur */
      var body = lines.join("\n");
      var href = "mailto:" + TO + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      say("Votre messagerie va s’ouvrir avec le message pré-rempli. Rien n’est envoyé tant que vous ne validez pas l’envoi depuis votre messagerie. Si rien ne s’ouvre, écrivez à " + TO + ".", false);
      window.location.href = href;
    });
  }

  [].forEach.call(document.querySelectorAll("form[data-form]"), init);
})();
