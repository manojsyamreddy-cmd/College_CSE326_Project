/* addons.js - page 3: locker, costume and wave pool extras */
const mini = document.getElementById("miniSummary");

function showMini() {
  const s = loadState();
  const c = calculate(s);
  mini.innerHTML = "Running total for " + s.qty + " person(s): <strong>" + money(c.total) +
                   "</strong> <small>(including 18% GST)</small>";
}

// restore saved choices
(function init() {
  const s = loadState();
  document.querySelector('input[name="locker"][value="' + s.locker + '"]').checked = true;
  document.querySelector('input[name="costume"][value="' + s.costume + '"]').checked = true;

  s.extras.forEach(function (x) {
    const box = document.querySelector('input[name="extra"][data-name="' + x.name + '"]');
    if (box) box.checked = true;
  });
  showMini();
})();

// save whenever anything changes
document.getElementById("addons").addEventListener("change", function () {
  const extras = [];
  document.querySelectorAll('input[name="extra"]:checked').forEach(function (cb) {
    extras.push({ name: cb.dataset.name, price: Number(cb.value) });
  });

  saveState({
    locker:  Number(document.querySelector('input[name="locker"]:checked').value),
    costume: Number(document.querySelector('input[name="costume"]:checked').value),
    extras:  extras
  });
  showMini();
});
