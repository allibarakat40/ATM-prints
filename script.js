/* ============================================================
   ATM PRINTS — Interactions
   ============================================================ */

(function () {
  "use strict";

  var WHATSAPP_NUMBER = "2347041012329";
  var WA_BASE = "https://wa.me/" + WHATSAPP_NUMBER + "?text=";

  /* ---------- Helpers ---------- */
  function waLink(message) {
    return WA_BASE + encodeURIComponent(message);
  }

  function orderMessage(service) {
    return "Hello ATM PRINTS, I am interested in your " + service.toLowerCase() +
      " service. Please share more details.";
  }

  /* ---------- Sticky nav state ---------- */
  var nav = document.getElementById("nav");
  var onScrollNav = function () {
    nav.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("navMenu");

  function closeMenu() {
    menu.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Active nav link on scroll ---------- */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".nav__link");

  function setActiveLink() {
    var pos = window.scrollY + 140;
    var current = "home";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= pos) current = sec.id;
    });
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href").replace("#", "");
      link.classList.toggle("is-active", href === current);
    });
  }
  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- Portfolio filter ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".portfolio__item");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.dataset.filter;

      filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");

      items.forEach(function (item) {
        var show = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !show);
        if (show) {
          item.classList.remove("is-visible");
          // Re-trigger reveal animation for shown items
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              item.classList.add("is-visible");
            });
          });
        }
      });
    });
  });

  /* ---------- WhatsApp service buttons ---------- */
  document.querySelectorAll(".wa-link").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      window.open(waLink(orderMessage(link.dataset.service)), "_blank", "noopener");
    });
  });

  /* ---------- Enquiry form -> WhatsApp ---------- */
  var form = document.getElementById("enquiryForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = form.name.value.trim();
    var phone = form.phone.value.trim();
    var service = form.service.value;
    var message = form.message.value.trim();

    var text = "Hello ATM PRINTS, my name is " + (name || "...") +
      ". I am interested in " + service.toLowerCase() + "." +
      (message ? " " + message : "") +
      (phone ? " (My number: " + phone + ")" : "") +
      " Please share more details.";

    window.open(waLink(text), "_blank", "noopener");
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
