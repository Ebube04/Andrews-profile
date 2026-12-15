// Gentle fade-up for elements marked .reveal (TASTE.md: motion).
// The "js" class is added first, so without JavaScript nothing is ever hidden.
(function () {
  var items = document.querySelectorAll(".reveal");
  if (!items.length || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("js");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach(function (el) { io.observe(el); });
})();

// Back-to-top button appears after scrolling past the first screen
(function () {
  var b = document.querySelector(".to-top");
  if (!b) return;
  function check() { b.classList.toggle("show", window.scrollY > window.innerHeight); }
  window.addEventListener("scroll", check, { passive: true });
  check();
})();

// Current year in the footer
(function () {
  var y = document.querySelectorAll("[data-year]");
  for (var n = 0; n < y.length; n++) y[n].textContent = new Date().getFullYear();
})();

// Email link: on a computer it opens a new Gmail message addressed to Andrew (in a new tab).
// On phones and tablets it uses mailto instead, which opens the visitor's mail app (usually the Gmail app).
(function () {
  if (!window.matchMedia("(pointer: coarse)").matches) return;
  var links = document.querySelectorAll("a.email-link[data-mailto]");
  for (var n = 0; n < links.length; n++) {
    links[n].href = links[n].getAttribute("data-mailto");
    links[n].removeAttribute("target");
  }
})();
