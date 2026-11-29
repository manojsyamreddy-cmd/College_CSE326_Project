/* tickets.js - page 1: choose ticket tier, date and quantity */
const dateInput = document.getElementById("visitDate");
const qtyInput  = document.getElementById("qty");
const mini      = document.getElementById("miniSummary");

function showMini() {
  const s = loadState();
  const t = TICKETS[s.tier];
  mini.innerHTML = "Selected: <strong>" + t.name + "</strong> × " + s.qty +
                   " = <strong>" + money(t.price * s.qty) + "</strong> <small>(before add-ons &amp; GST)</small>";
}

// restore saved choices when the page opens
(function init() {
  const s = loadState();
  dateInput.min = todayISO();
  dateInput.value = s.date || todayISO();
  qtyInput.value = s.qty;
  document.getElementById("tier-" + s.tier).checked = true;
  saveState({ date: dateInput.value });   // make sure date is saved
  showMini();
})();

// save when the tier changes
document.getElementById("ticketGrid").addEventListener("change", function (e) {
  if (e.target.name === "tier") {
    saveState({ tier: e.target.value });
    showMini();
  }
});

qtyInput.addEventListener("input", function () {
  let q = parseInt(qtyInput.value, 10);
  if (isNaN(q) || q < 1) q = 1;
  if (q > 10) q = 10;
  saveState({ qty: q });
  showMini();
});

dateInput.addEventListener("change", function () {
  saveState({ date: dateInput.value });
});
