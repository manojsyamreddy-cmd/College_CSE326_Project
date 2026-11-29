/* rides.js - page 2: rides catalog, filters, detail card, wait times */
let selectedCategory = "all";
let selectedThrill = "all";
let userHeight = 0;
let liveWaits = {};
let openRideId = null;

const state = loadState();             // tier saved on page 1
const isVip = TICKETS[state.tier].vip;

const rideGrid     = document.getElementById("rideGrid");
const rideCount    = document.getElementById("rideCount");
const heightInput  = document.getElementById("heightInput");
const thrillFilter = document.getElementById("thrillFilter");
const detailBox    = document.getElementById("rideDetail");

/* ---------- helpers ---------- */
function currentWait(ride) {
  const wait = liveWaits[ride.id];
  return isVip ? Math.max(2, Math.round(wait * 0.2)) : wait;   // VIP: about 80% less
}

function waitClass(minutes) {
  if (minutes <= 15) return "short";
  if (minutes <= 35) return "medium";
  return "long";
}

function heightText(ride) {
  return ride.minHeight === 0 ? "No limit" : "Min " + ride.minHeight + " cm";
}

function eligibilityText(ride) {
  if (!userHeight) return { text: "Enter your height to check", cls: "" };
  if (userHeight >= ride.minHeight) return { text: "✅ You can ride", cls: "ok" };
  return { text: "❌ Too short (need " + ride.minHeight + " cm)", cls: "bad" };
}

/* ---------- show rides ---------- */
function renderRides() {
  const list = rides.filter(function (ride) {
    const catOk    = selectedCategory === "all" || ride.category === selectedCategory;
    const thrillOk = selectedThrill === "all" || ride.thrill === selectedThrill;
    return catOk && thrillOk;
  });

  rideGrid.innerHTML = "";
  rideCount.textContent = "Showing " + list.length + " ride(s)";

  if (list.length === 0) {
    rideGrid.innerHTML = "<p>No rides match your filters.</p>";
    return;
  }

  list.forEach(function (ride) {
    const wait = currentWait(ride);
    const elig = eligibilityText(ride);
    const tooShort = userHeight && userHeight < ride.minHeight;

    const card = document.createElement("article");
    card.className = "ride-card cat-" + ride.category + (tooShort ? " too-short" : "");
    card.innerHTML =
      '<span class="emoji">' + ride.emoji + "</span>" +
      '<span class="tag">' + CATEGORY_NAMES[ride.category] + "</span>" +
      "<h3>" + ride.name + "</h3>" +
      "<p>Height: <strong>" + heightText(ride) + "</strong></p>" +
      '<p>Thrill: <span class="badge ' + ride.thrill + '">' + ride.thrill + "</span></p>" +
      '<p>Wait: <span class="wait ' + waitClass(wait) + '">' + wait + " min</span></p>" +
      '<p class="eligible ' + elig.cls + '">' + elig.text + "</p>" +
      '<button class="detail-btn" data-id="' + ride.id + '">View details</button>';
    rideGrid.appendChild(card);
  });
}

rideGrid.addEventListener("click", function (e) {
  if (e.target.classList.contains("detail-btn")) {
    openRideId = Number(e.target.dataset.id);
    fillDetail();
    detailBox.hidden = false;
  }
});

/* ---------- detail card ---------- */
function fillDetail() {
  const ride = rides.find(function (r) { return r.id === openRideId; });
  if (!ride) return;
  const elig = eligibilityText(ride);

  document.getElementById("detailName").textContent = ride.emoji + " " + ride.name;
  document.getElementById("detailDesc").textContent = ride.desc;
  document.getElementById("detailCategory").textContent = CATEGORY_NAMES[ride.category];
  document.getElementById("detailHeight").textContent = heightText(ride);
  document.getElementById("detailThrill").textContent = ride.thrill;
  document.getElementById("detailWait").textContent =
    currentWait(ride) + " min" + (isVip ? " (with Fast-Pass)" : " (standard queue)");
  document.getElementById("detailEligible").textContent = elig.text;
}

function closeDetail() {
  detailBox.hidden = true;
  openRideId = null;
}
document.getElementById("closeDetail").addEventListener("click", closeDetail);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeDetail();
});

/* ---------- filters ---------- */
document.getElementById("categoryFilters").addEventListener("click", function (e) {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
  e.target.classList.add("active");
  selectedCategory = e.target.dataset.category;
  renderRides();
});

thrillFilter.addEventListener("change", function () {
  selectedThrill = thrillFilter.value;
  renderRides();
});

heightInput.addEventListener("input", function () {
  userHeight = Number(heightInput.value) || 0;
  saveState({ height: userHeight });
  renderRides();
  fillDetail();
});

/* ---------- live wait times (simulated) ---------- */
function updateWaits() {
  rides.forEach(function (r) {
    const change = Math.floor(Math.random() * 11) - 5;      // -5 to +5
    liveWaits[r.id] = Math.max(2, r.baseWait + change);
  });
  renderRides();
  fillDetail();
}

/* ---------- start ---------- */
(function init() {
  rides.forEach(function (r) { liveWaits[r.id] = r.baseWait; });

  const notice = document.getElementById("tierNotice");
  notice.textContent = isVip
    ? "⚡ VIP Fast-Pass active: wait times shown are reduced."
    : "Your ticket: " + TICKETS[state.tier].name + ". Choose VIP on the Tickets page to cut waiting time.";

  if (state.height) {
    userHeight = state.height;
    heightInput.value = state.height;
  }
  renderRides();
  setInterval(updateWaits, 8000);
})();
