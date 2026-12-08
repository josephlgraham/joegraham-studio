/* "On this day" card (8 Dec 2026). Reads facts.json (made by publish_pedigree.py: births, deaths and lifeline events
   with an exact day, each with its label and source) and shows what happened in the family on today's date. If nothing
   did, it shows the next date that has something. More than one event on the day: a button flips to the next one. */
(function () {
  var box = document.getElementById("pg-otd");
  if (!box || !window.fetch) return;
  var card = box.querySelector(".otd-card"), t = box.querySelector(".otd-t"), m = box.querySelector(".otd-m"),
      when = box.querySelector(".otd-date"), b = box.querySelector(".otd-b"), list = [], at = 0;
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function md(dt) { return ("0" + (dt.getMonth() + 1)).slice(-2) + "-" + ("0" + dt.getDate()).slice(-2); }
  function words(d) { return MONTHS[+d.slice(0, 2) - 1] + " " + (+d.slice(3)); }
  function draw(f) {
    t.innerHTML = "<strong>" + f.y + ".</strong> " + '<a href="' + esc(f.u) + '">' + esc(f.p) + "</a>: " + esc(f.t);
    m.innerHTML = '<span class="lab ' + esc(f.l.split(" ")[0]) + '">' + esc(f.l) + "</span>" + (f.h ? ' <a href="' + esc(f.h) + '">Source</a>' : "");
  }
  function flip() {
    at = (at + 1) % list.length;
    card.classList.remove("in"); card.classList.add("out");
    setTimeout(function () { draw(list[at]); card.classList.remove("out"); void card.offsetWidth; card.classList.add("in"); }, 220);
  }
  fetch("facts.json").then(function (r) { return r.json(); }).then(function (all) {
    if (!all || !all.length) { box.parentNode.hidden = true; return; }
    var today = md(new Date()), day = today;
    list = all.filter(function (f) { return f.d === today; });
    if (!list.length) {
      var later = all.filter(function (f) { return f.d > today; });
      day = (later.length ? later[0] : all[0]).d;
      list = all.filter(function (f) { return f.d === day; });
      when.textContent = "Nothing on " + words(today) + ". Next, " + words(day) + ":";
    } else {
      when.textContent = words(today) + " in the family:";
    }
    list.sort(function (a, c) { return a.y - c.y; });
    draw(list[0]); card.classList.add("in");
    if (list.length > 1) { b.hidden = false; b.textContent = "Another from " + words(day) + " (" + list.length + ")"; b.addEventListener("click", flip); }
  }).catch(function () { box.parentNode.hidden = true; });
})();
