(function () {
  "use strict";
  var BP = 900;
  var root = document.documentElement;
  var btn = document.querySelector(".menu-btn");
  var drawer = document.getElementById("drawer");
  if (!btn || !drawer) { return; }
  var mq = window.matchMedia("(max-width:" + BP + "px)");
  function setOpen(open) {
    drawer.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    root.style.overflow = open ? "hidden" : "";
  }
  btn.addEventListener("click", function () {
    setOpen(!drawer.classList.contains("open"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("open")) { setOpen(false); btn.focus(); }
  });
  function onChange() { if (!mq.matches) { setOpen(false); } }
  if (mq.addEventListener) { mq.addEventListener("change", onChange); } else { mq.addListener(onChange); }
})();
