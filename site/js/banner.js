(function () {
  var INTERVAL_MS = 5000;
  var root = null;
  var slides = [];
  var dots = [];
  var index = 0;
  var timer = null;
  var paused = false;

  function $(sel, el) {
    return (el || document).querySelector(sel);
  }

  function $all(sel, el) {
    return Array.prototype.slice.call((el || document).querySelectorAll(sel));
  }

  function go(n) {
    if (!slides.length) return;
    index = ((n % slides.length) + slides.length) % slides.length;
    slides.forEach(function (s, i) {
      s.classList.toggle("is-active", i === index);
    });
    dots.forEach(function (d, i) {
      d.classList.toggle("is-active", i === index);
    });
  }

  function next() {
    go(index + 1);
  }

  function prev() {
    go(index - 1);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    stop();
    if (paused) return;
    timer = setInterval(next, INTERVAL_MS);
  }

  function bind() {
    root = $("#home-banner");
    if (!root) return;
    slides = $all(".banner-slide", root);
    dots = $all(".banner-dot", root);
    var prevBtn = $(".banner-prev", root);
    var nextBtn = $(".banner-next", root);
    if (prevBtn) prevBtn.addEventListener("click", function () { prev(); start(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { next(); start(); });
    dots.forEach(function (d) {
      d.addEventListener("click", function () {
        go(Number(d.getAttribute("data-index")) || 0);
        start();
      });
    });
    root.addEventListener("mouseenter", function () {
      paused = true;
      stop();
    });
    root.addEventListener("mouseleave", function () {
      paused = false;
      maybeRun();
    });
    document.addEventListener("keydown", function (e) {
      if (!isHome()) return;
      if (e.key === "ArrowLeft") {
        prev();
        start();
      } else if (e.key === "ArrowRight") {
        next();
        start();
      }
    });
    // click active slide image -> diagrams
    root.addEventListener("click", function (e) {
      var img = e.target.closest(".banner-slide.is-active img");
      if (img) location.hash = "#/diagrams";
    });
  }

  function isHome() {
    var v = document.getElementById("view-home");
    return v && v.classList.contains("is-active");
  }

  function maybeRun() {
    if (isHome()) start();
    else stop();
  }

  function init() {
    bind();
    go(0);
    maybeRun();
    document.addEventListener("spa:route", maybeRun);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
