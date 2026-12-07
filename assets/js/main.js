(function () {
  "use strict";
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("nav-menu");
  var header = document.getElementById("site-header");
  if (!toggle || !menu) return;

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("hidden", !open);
  }

  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") !== "true";
    setOpen(open);
    if (open) { var first = menu.querySelector("a"); if (first) first.focus(); }
  });

  menu.addEventListener("click", function (e) {
    if (e.target.closest("a") && window.matchMedia("(max-width: 767px)").matches) setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  function onScroll() {
    header.classList.toggle("bg-espresso/90", window.scrollY > 24);
    header.classList.toggle("backdrop-blur", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

(function () {
  "use strict";
  var list = document.querySelector('[role="tablist"]');
  if (!list) return;
  var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));

  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () { select(tab, false); });
  });

  list.addEventListener("keydown", function (e) {
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var n = null;
    if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
    else if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (e.key === "Home") n = tabs[0];
    else if (e.key === "End") n = tabs[tabs.length - 1];
    if (n) { e.preventDefault(); select(n, true); }
  });
})();

(function () {
  "use strict";
  var text = document.getElementById("open-text");
  var dot = document.getElementById("open-dot");
  if (!text || !dot) return;

  // minutes from midnight: [open, close]; Sunday (0) closed. Update to match the real hours.
  var HOURS = { 0: null, 1: [720, 1380], 2: [720, 1380], 3: [720, 1380], 4: [720, 1380], 5: [720, 1380], 6: [720, 1380] };
  var NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var SHORT = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  function fmt(m) {
    var h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + (mm < 10 ? "0" : "") + mm + " " + ap;
  }

  function now() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Karachi", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23"
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    return { day: SHORT[o.weekday], mins: parseInt(o.hour, 10) * 60 + parseInt(o.minute, 10) };
  }

  function update() {
    var n = now(), t = HOURS[n.day], msg, open = false;
    if (t && n.mins >= t[0] && n.mins < t[1]) {
      open = true; msg = "Open now, closes at " + fmt(t[1]);
    } else if (t && n.mins < t[0]) {
      msg = "Closed, opens today at " + fmt(t[0]);
    } else {
      for (var i = 1; i <= 7; i++) {
        var d = (n.day + i) % 7;
        if (HOURS[d]) { msg = "Closed, opens " + (i === 1 ? "tomorrow" : NAMES[d]) + " at " + fmt(HOURS[d][0]); break; }
      }
    }
    if (text.textContent !== msg) text.textContent = msg;
    dot.className = "h-2.5 w-2.5 rounded-full " + (open ? "bg-emerald-400" : "bg-rose-400");
    document.querySelectorAll("tr[data-day]").forEach(function (r) {
      var today = parseInt(r.getAttribute("data-day"), 10) === n.day;
      r.classList.toggle("text-gold-light", today);
      r.classList.toggle("font-semibold", today);
      if (today) r.setAttribute("aria-current", "date"); else r.removeAttribute("aria-current");
    });
  }

  update();
  setInterval(update, 60000);
})();

(function () {
  "use strict";
  var toTop = document.getElementById("to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("hidden", window.scrollY < 700);
    }, { passive: true });
  }

  var form = document.getElementById("reserve-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var WA = "923046799935"; // restaurant WhatsApp number (country code, no +)

  var today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi" }).format(new Date());
  form.elements.date.min = today;

  function setError(field, msg) {
    var err = document.getElementById("err-" + field.id);
    err.textContent = msg;
    if (msg) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid");
    return !msg;
  }

  var rules = {
    name: function (v) { return v.trim().length < 2 ? "Enter your name." : ""; },
    phone: function (v) { return /^\+?[\d\s-]{10,16}$/.test(v.trim()) ? "" : "Enter a valid phone number, for example 0300 1234567."; },
    date: function (v) { return !v ? "Choose a date." : (v < today ? "Choose today or a later date." : ""); },
    time: function (v) { return v ? "" : "Choose a time."; }
  };

  function check(field) { return rules[field.id] ? setError(field, rules[field.id](field.value)) : true; }

  Object.keys(rules).forEach(function (id) {
    var f = form.elements[id];
    f.addEventListener("blur", function () { check(f); });
    f.addEventListener("input", function () { if (f.getAttribute("aria-invalid")) check(f); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;
    Object.keys(rules).forEach(function (id) {
      var f = form.elements[id];
      if (!check(f) && !firstBad) firstBad = f;
    });
    status.textContent = "";
    if (firstBad) {
      status.textContent = "Please fix the highlighted fields.";
      firstBad.focus();
      return;
    }
    var f = form.elements;
    var msg = "Hello, I would like to reserve a table at The Golden Spoon.\n" +
      "Name: " + f.name.value.trim() + "\nPhone: " + f.phone.value.trim() +
      "\nDate: " + f.date.value + "\nTime: " + f.time.value +
      "\nGuests: " + f.guests.value + (f.notes.value.trim() ? "\nNotes: " + f.notes.value.trim() : "");
    var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
    window.open(url, "_blank", "noopener");

    status.textContent = "Thank you, " + f.name.value.trim() + ". Your request is ready to send on WhatsApp. If it did not open, ";
    var a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.className = "font-semibold text-gold-light underline underline-offset-4";
    a.textContent = "open WhatsApp here";
    status.appendChild(a);
    status.appendChild(document.createTextNode("."));
  });
})();
