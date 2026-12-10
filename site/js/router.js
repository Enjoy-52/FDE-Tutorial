(function () {
  var TITLES = {
    home: "主张 · FDE 个人技能站",
    history: "沿革 · FDE 个人技能站",
    theory: "理论 · FDE 个人技能站",
    practice: "实操 · FDE 个人技能站",
    skills: "技能树 · FDE 个人技能站",
    cases: "案例 · FDE 个人技能站",
    diagrams: "图示馆 · FDE 个人技能站",
    checklist: "自检 · FDE 个人技能站",
  };

  function parseRoute() {
    var hash = (location.hash || "#/").replace(/^#/, "");
    if (!hash || hash === "/") return "home";
    var seg = hash.replace(/^\//, "").split(/[/?#]/)[0];
    return TITLES[seg] ? seg : "home";
  }

  function show(route) {
    var views = document.querySelectorAll(".view");
    for (var i = 0; i < views.length; i++) {
      var on = views[i].getAttribute("data-route") === route;
      views[i].classList.toggle("is-active", on);
    }
    var links = document.querySelectorAll("#site-nav a[data-route]");
    for (var j = 0; j < links.length; j++) {
      links[j].classList.toggle("active", links[j].getAttribute("data-route") === route);
    }
    document.title = TITLES[route] || TITLES.home;
    window.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent("spa:route", { detail: { route: route } }));
  }

  function onHash() {
    show(parseRoute());
  }

  if (!location.hash || location.hash === "#") {
    history.replaceState(null, "", "#/");
  }
  window.addEventListener("hashchange", onHash);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onHash);
  } else {
    onHash();
  }
})();
