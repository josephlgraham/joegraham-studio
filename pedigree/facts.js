/* Random family fact (8 Dec 2026). Reads facts.json (made by publish_pedigree.py from the lifelines: dated lines
   only, each with its source and label; Unresolved lines left out) and shows one at a time, with a re-roll button. */
(function () {
  var box = document.getElementById("pg-fact");
  if (!box || !window.fetch) return;
  var card = box.querySelector(".pg-fact-card"), t = box.querySelector(".pg-fact-t"), m = box.querySelector(".pg-fact-m"),
      b = box.querySelector(".pg-fact-b"), facts = [], last = -1;
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function show() {
    if (!facts.length) return;
    var i = Math.floor(Math.random() * facts.length);
    if (facts.length > 1 && i === last) i = (i + 1) % facts.length;
    last = i;
    var f = facts[i];
    card.classList.remove("in");
    card.classList.add("out");
    setTimeout(function () {
      t.innerHTML = '<a href="' + esc(f.u) + '">' + esc(f.p) + "</a>: " + esc(f.t);
      m.innerHTML = '<span class="lab ' + esc(f.l.split(" ")[0]) + '">' + esc(f.l) + "</span> " +
        (f.h ? '<a href="' + esc(f.h) + '">Source</a>' : esc(f.s));
      card.classList.remove("out");
      void card.offsetWidth;
      card.classList.add("in");
    }, 220);
  }
  fetch("facts.json").then(function (r) { return r.json(); }).then(function (d) {
    facts = d || [];
    if (!facts.length) return;
    box.hidden = false;
    show();
  }).catch(function () {});
  b.addEventListener("click", show);
})();
