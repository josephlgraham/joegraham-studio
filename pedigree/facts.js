/* "On this day" (8 Dec 2026). Reads facts.json (made by publish_pedigree.py: births, deaths and lifeline events with an
   exact day, each with its label and source) and lists everything that happened in the family on today's date, in the
   reader's own time zone. If nothing did, it lists the next date that has something. Items fade in one after another. */
(function () {
  var box = document.getElementById("pg-otd");
  if (!box || !window.fetch) return;
  var when = box.querySelector(".otd-date"), ul = box.querySelector(".otd-list");
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function md(dt) { return ("0" + (dt.getMonth() + 1)).slice(-2) + "-" + ("0" + dt.getDate()).slice(-2); }
  function words(d) { return MONTHS[+d.slice(0, 2) - 1] + " " + (+d.slice(3)); }
  fetch("facts.json").then(function (r) { return r.json(); }).then(function (all) {
    if (!all || !all.length) return;
    var today = md(new Date()), day = today,
        list = all.filter(function (f) { return f.d === today; });
    if (!list.length) {
      var later = all.filter(function (f) { return f.d > today; });
      day = (later.length ? later[0] : all[0]).d;
      list = all.filter(function (f) { return f.d === day; });
      when.textContent = "Nothing in the records for " + words(today) + ". Coming up, " + words(day) + ":";
    } else {
      when.textContent = words(today) + (list.length > 1 ? ", " + list.length + " things in the family history" : "");
    }
    list.sort(function (a, c) { return (a.y || 9999) - (c.y || 9999); });
    ul.innerHTML = list.map(function (f, i) {
      var who = f.u ? '<a href="' + esc(f.u) + '">' + esc(f.p) + "</a>" : esc(f.p);
      return '<li style="animation-delay:' + (i * 0.12).toFixed(2) + 's">' + (f.y ? '<span class="otd-y">' + f.y + '</span>' : "") +
        who + ": " + esc(f.t) +
        (f.l || f.h ? '<span class="otd-m">' + (f.l ? '<span class="lab ' + esc(f.l.split(" ")[0]) + '">' + esc(f.l) + "</span>" : "") +
        (f.h ? ' <a href="' + esc(f.h) + '">Source</a>' : "") + "</span>" : "") + "</li>";
    }).join("");
    box.hidden = false;
  }).catch(function () {});
})();
