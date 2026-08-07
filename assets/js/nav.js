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

/* Rolig innfading av seksjoner ved scroll.
   Egen IIFE fordi menykoden over avslutter tidlig på sider uten menyknapp. */
(function () {
  "use strict";

  var targets = document.querySelectorAll(".reveal, .reveal-group");
  if (!targets.length) {
    return;
  }

  // Uten IntersectionObserver (eller ved redusert bevegelse) vises alt med én gang.
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || typeof window.IntersectionObserver !== "function") {
    Array.prototype.forEach.call(targets, function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  // Nummererer barna slik at kort i samme rutenett fader inn etter hverandre
  Array.prototype.forEach.call(document.querySelectorAll(".reveal-group"), function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.style.setProperty("--i", i);
    });
  });

  // threshold 0 + negativ bunnmarg: elementet vises så snart overkanten er
  // et stykke inne i viewporten. En terskel > 0 ville aldri slå inn for
  // elementer som er høyere enn skjermen.
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -60px 0px", threshold: 0 });

  Array.prototype.forEach.call(targets, function (el) {
    observer.observe(el);
  });
})();
