/* app.js — The Monthly Pot: state, sidebar panels, and filling the five
   sections. Sections are static skeletons in index.html; this file only
   fills in the numbers and wires the forms. */
(function () {
  "use strict";

  var KEY = "monthly-pot-v1";
  var book = loadBook();

  function loadBook() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) {
        var kept = JSON.parse(raw);
        if (kept && kept.spending && kept.paydays) return kept;
      }
    } catch (e) { /* private mode: fall back to the opening figures */ }
    return JSON.parse(JSON.stringify(window.POT));
  }

  function saveBook() {
    try { window.localStorage.setItem(KEY, JSON.stringify(book)); } catch (e) { /* ignore */ }
  }

  function fmt(n) {
    return "£" + n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function fmt0(n) {
    return "£" + Math.round(n).toLocaleString("en-GB");
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function addUp(list) { return list.reduce(function (a, x) { return a + x.amount; }, 0); }
  function totalIn() { return addUp(book.paydays); }
  function totalOut() { return addUp(book.spending); }
  function leftOver() { return totalIn() - totalOut(); }
  function spentIn(group) {
    return book.spending.filter(function (s) { return s.group === group; })
      .reduce(function (a, s) { return a + s.amount; }, 0);
  }
  function dayOf(date) { return parseInt(date.slice(8, 10), 10); }
  function byId(id) { return document.getElementById(id); }

  /* ---------- panels ---------- */

  var PANEL_KEY = KEY + "-panel";

  function showPanel(name) {
    document.querySelectorAll(".pane").forEach(function (p) {
      p.hidden = p.id !== "panel-" + name;
    });
    document.querySelectorAll(".side-nav button").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-panel") === name);
    });
    try { window.localStorage.setItem(PANEL_KEY, name); } catch (e) { /* ignore */ }
    window.scrollTo(0, 0);
    if (name === "overview") drawCharts();
  }

  function drawCharts() {
    var weeks = [1, 2, 3, 4].map(function (w) {
      var v = book.spending.filter(function (s) {
        var d = dayOf(s.date);
        return d > (w - 1) * 7 && d <= w * 7;
      }).reduce(function (a, s) { return a + s.amount; }, 0);
      return { label: "Wk " + w, value: v, display: fmt0(v), color: "#0f766e" };
    });
    window.Draw.bars(byId("weekCanvas"), weeks);
    var slices = book.groups.map(function (g) {
      return { label: g, value: spentIn(g), color: book.tints[g] || "#64748b" };
    }).filter(function (r) { return r.value > 0; })
      .sort(function (a, b) { return b.value - a.value; });
    window.Draw.ring(byId("ringCanvas"), slices);
    byId("ringKey").innerHTML = slices.map(function (r) {
      return '<li><span class="dot" style="background:' + r.color + '"></span>' +
        esc(r.label) + " — <b>" + fmt(r.value) + "</b></li>";
    }).join("");
  }

  /* ---------- shared bits ---------- */

  function statTile(label, value, note, tone) {
    return '<div class="stat' + (tone ? " stat-" + tone : "") + '"><p class="stat-label">' + label +
      '</p><p class="stat-value">' + value + '</p><p class="stat-note">' + note + "</p></div>";
  }

  function rowsHtml(list) {
    if (!list.length) return '<tr><td colspan="5" class="empty">Nothing here yet.</td></tr>';
    return list.map(function (t) {
      var isIn = t.kind === "in";
      return "<tr><td>" + esc(t.date) + "</td><td>" + esc(t.what) + "</td><td>" +
        (isIn ? '<span class="tag tag-in">Income</span>' : '<span class="tag">' + esc(t.group) + "</span>") +
        '</td><td class="r ' + (isIn ? "plus" : "minus") + '">' + (isIn ? "+" : "−") + fmt(t.amount) +
        '</td><td><button class="x" data-del="' + t.id + '" aria-label="Delete ' + esc(t.what) + '">×</button></td></tr>';
    }).join("");
  }

  /* ---------- section fillers ---------- */

  function fillOverview() {
    var inc = totalIn(), out = totalOut(), left = leftOver();
    var pct = inc > 0 ? Math.round((out / inc) * 100) : 0;
    var saved = book.targets.reduce(function (a, t) { return a + t.banked; }, 0);
    byId("overTitle").textContent = book.family + " — " + book.month;
    byId("sideMonth").textContent = book.month;
    byId("statRow").innerHTML =
      statTile("Income this month", fmt(inc), "4 paydays, including overtime", "good") +
      statTile("Spent so far", fmt(out), pct + "% of income spent", out > inc ? "bad" : "") +
      statTile("Left to spend", fmt(left), left >= 0 ? "On track for a surplus" : "Over income — time to trim", left >= 0 ? "good" : "bad") +
      statTile("Saved in targets", fmt(saved), book.targets.length + " targets in progress", "");
    var over = Object.keys(book.plans).map(function (g) {
      return { group: g, spent: spentIn(g), planned: book.plans[g] };
    }).filter(function (p) { return p.spent > p.planned; });
    byId("warnList").innerHTML = over.length
      ? over.map(function (p) {
          return '<p class="alert">⚠ ' + esc(p.group) + " is " + fmt(p.spent - p.planned) +
            " over its " + fmt(p.planned) + " plan.</p>";
        }).join("")
      : '<p class="calm">✓ Every group is inside its monthly plan.</p>';
    var recent = book.spending.slice()
      .sort(function (a, b) { return b.date.localeCompare(a.date); })
      .slice(0, 6)
      .map(function (s) { return { id: s.id, date: s.date, what: s.what, group: s.group, amount: s.amount }; });
    byId("recentBody").innerHTML = rowsHtml(recent);
    byId("noteList").innerHTML = book.notes.map(function (n) {
      return "<li>" + esc(n) + "</li>";
    }).join("");
    drawCharts();
  }

  function fillMoney() {
    var all = book.paydays.map(function (p) {
      return { id: p.id, date: p.date, what: p.what, group: "", amount: p.amount, kind: "in" };
    }).concat(book.spending.map(function (s) {
      return { id: s.id, date: s.date, what: s.what, group: s.group, amount: s.amount, kind: "out" };
    })).sort(function (a, b) { return b.date.localeCompare(a.date) || a.what.localeCompare(b.what); });
    byId("allHeading").textContent = "All " + all.length + " transactions — " + book.month;
    byId("allBody").innerHTML = rowsHtml(all);
  }

  function fillPlans() {
    var planned = Object.keys(book.plans).reduce(function (a, g) { return a + book.plans[g]; }, 0);
    byId("planSummary").innerHTML = "Planned: <b>" + fmt(planned) + "</b> · Spent: <b>" + fmt(totalOut()) +
      "</b> · Income: <b>" + fmt(totalIn()) + "</b>";
    byId("planList").innerHTML = Object.keys(book.plans).map(function (g) {
      var spent = spentIn(g), plan = book.plans[g];
      var pct = plan > 0 ? (spent / plan) * 100 : 0;
      var left = plan - spent;
      var status = pct > 100 ? '<span class="flag bad">Over by ' + fmt(-left) + "</span>"
        : pct > 85 ? '<span class="flag warn">Nearly there</span>'
        : '<span class="flag good">' + fmt(left) + " left</span>";
      return '<div class="card2"><div class="card2-head"><h3>' + esc(g) + "</h3>" + status + "</div>" +
        window.Draw.meter(pct, book.tints[g] || "#0f766e") +
        '<p class="card2-fig">' + fmt(spent) + " spent of " + fmt(plan) + " planned — " + Math.round(pct) + "%</p>" +
        '<label class="plan-edit">Monthly plan £<input type="number" min="0" step="5" value="' +
        plan + '" data-plan="' + esc(g) + '"></label></div>';
    }).join("");
  }

  function fillTargets() {
    var saved = book.targets.reduce(function (a, t) { return a + t.banked; }, 0);
    var goal = book.targets.reduce(function (a, t) { return a + t.goal; }, 0);
    byId("targetIntro").textContent = "What the household is saving for, and how close each one is. " +
      "Money added here comes out of this month's leftover, " + fmt(leftOver()) + ".";
    byId("targetSummary").innerHTML = "Saved across all targets: <b>" + fmt(saved) + "</b> of " + fmt(goal);
    byId("targetList").innerHTML = book.targets.map(function (t) {
      var pct = (t.banked / t.goal) * 100;
      return '<article class="card2"><h3>' + esc(t.name) + "</h3>" +
        '<p class="card2-note">' + esc(t.note) + "</p>" +
        window.Draw.meter(pct, "#0f766e") +
        '<p class="card2-fig"><b>' + fmt(t.banked) + "</b> of " + fmt(t.goal) + " — " + Math.round(pct) +
        "% · " + fmt(t.goal - t.banked) + " to go</p>" +
        '<form class="target-add" data-target="' + t.id + '"><label>Add to this target £' +
        '<input type="number" min="1" step="1" placeholder="50" required></label>' +
        '<button class="btn btn-sm" type="submit">Add savings</button></form></article>';
    }).join("");
  }

  function fillReview() {
    var inc = totalIn(), out = totalOut(), left = leftOver();
    var rate = inc > 0 ? Math.round(((inc - out) / inc) * 100) : 0;
    var rows = book.groups.map(function (g) {
      return { group: g, spent: spentIn(g), planned: book.plans[g] || 0 };
    }).filter(function (r) { return r.spent > 0 || r.planned > 0; });
    var under = rows.filter(function (r) { return r.spent < r.planned; });
    var over = rows.filter(function (r) { return r.spent > r.planned; });
    byId("headline").textContent = "Income " + fmt(inc) + ", spending " + fmt(out) +
      ", leaving " + fmt(left) + " unspent. That is a savings rate of " + rate +
      "% of income. Housing is the biggest single cost at " + fmt(spentIn("Housing")) +
      ", then groceries at " + fmt(spentIn("Groceries")) + ".";
    byId("headline2").textContent = under.length + " groups came in under plan: " +
      under.map(function (r) { return r.group.toLowerCase(); }).join(", ") +
      ". " + (over.length
        ? over.length + " are over: " + over.map(function (r) {
            return r.group.toLowerCase() + " by " + fmt(r.spent - r.planned);
          }).join(", ") + "."
        : "None are over plan.");
    byId("compareBody").innerHTML = rows.map(function (r) {
      var d = r.planned - r.spent;
      return "<tr><td>" + esc(r.group) + '</td><td class="r">' + fmt(r.planned) +
        '</td><td class="r">' + fmt(r.spent) + '</td><td class="r ' + (d >= 0 ? "plus" : "minus") +
        '">' + (d >= 0 ? "+" : "−") + fmt(Math.abs(d)) + "</td></tr>";
    }).join("");
  }

  function fillAll() {
    fillOverview();
    fillMoney();
    fillPlans();
    fillTargets();
    fillReview();
  }

  /* ---------- wiring ---------- */

  byId("addCat").innerHTML = book.groups.map(function (g) {
    return "<option>" + esc(g) + "</option>";
  }).join("");

  document.querySelectorAll(".side-nav button").forEach(function (b) {
    b.addEventListener("click", function () { showPanel(b.getAttribute("data-panel")); });
  });
  document.querySelectorAll("[data-goto]").forEach(function (b) {
    b.addEventListener("click", function () { showPanel(b.getAttribute("data-goto")); });
  });

  document.addEventListener("submit", function (ev) {
    var form = ev.target;
    if (form.id === "addForm") {
      ev.preventDefault();
      var kind = byId("addKind").value;
      var amount = parseFloat(byId("addAmt").value);
      var what = byId("addWhat").value.trim();
      var date = byId("addDate").value;
      var msg = byId("addMsg");
      if (!what || !date || !(amount > 0)) { msg.textContent = "Fill in what, when and how much."; return; }
      var item = { id: "x" + Date.now(), date: date, what: what, amount: amount };
      if (kind === "in") { book.paydays.push(item); }
      else { item.group = byId("addCat").value; book.spending.push(item); }
      saveBook();
      fillAll();
      msg.textContent = "Added: " + what + " — " + fmt(amount) + ".";
      form.reset();
      byId("addDate").value = "2026-11-26";
    }
    if (form.classList.contains("target-add")) {
      ev.preventDefault();
      var input = form.querySelector("input");
      var amt = parseFloat(input.value);
      if (!(amt > 0)) return;
      var target = book.targets.find(function (t) { return t.id === form.getAttribute("data-target"); });
      if (!target) return;
      target.banked = Math.min(target.goal, target.banked + amt);
      saveBook();
      fillAll();
    }
  });

  document.addEventListener("click", function (ev) {
    var del = ev.target.closest("[data-del]");
    if (del) {
      var id = del.getAttribute("data-del");
      book.spending = book.spending.filter(function (s) { return s.id !== id; });
      book.paydays = book.paydays.filter(function (p) { return p.id !== id; });
      saveBook();
      fillAll();
    }
  });

  document.addEventListener("change", function (ev) {
    var input = ev.target.closest("[data-plan]");
    if (input) {
      var val = parseFloat(input.value);
      if (!(val >= 0)) return;
      var group = input.getAttribute("data-plan");
      if (book.plans[group] !== undefined) { book.plans[group] = val; saveBook(); fillAll(); }
    }
  });

  fillAll();
  // Start on the panel named by ?panel=, else the one last opened.
  var startPanel = null;
  try { startPanel = new URLSearchParams(window.location.search).get("panel"); } catch (e) { /* ignore */ }
  if (!startPanel) {
    try { startPanel = window.localStorage.getItem(PANEL_KEY); } catch (e) { /* ignore */ }
  }
  if (startPanel && document.getElementById("panel-" + startPanel)) showPanel(startPanel);
})();
