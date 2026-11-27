// ADVSEC - adv-sec-conn.com  |  menu, dropdown and contact-topic helpers (no tracking, no outside calls)
document.addEventListener("DOMContentLoaded", function () {
  var btn = document.querySelector(".menu-btn"), nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  // close an open dropdown when clicking anywhere else
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".nav details[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute("open");
    });
  });
  // contact page: /contact/?topic=pilot picks the topic for you
  var topic = new URLSearchParams(location.search).get("topic"), sel = document.getElementById("topic");
  if (topic && sel) {
    for (var i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === topic) sel.selectedIndex = i;
    }
  }
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
