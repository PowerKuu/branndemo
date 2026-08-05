/* Meny for små skjermer. Uten JavaScript vises lenkene direkte (styrt av .no-js i CSS). */
(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("site-menu");
  if (!toggle || !menu) {
    return;
  }

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Lukk menyen når en lenke velges
  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setOpen(false);
    }
  });

  // Esc lukker menyen og setter fokus tilbake på knappen
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  // Nullstill tilstanden hvis vinduet blir bredt nok til full meny
  var mq = window.matchMedia("(min-width: 800px)");
  var onChange = function (event) {
    if (event.matches) {
      setOpen(false);
    }
  };
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", onChange);
  }
})();
