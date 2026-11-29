/* ===================================================
   common.js  -  shared by ALL pages
   (data, helper functions and localStorage saving)
   =================================================== */

const TICKETS = {
  regular:    { name: "Regular Day Pass",          price: 1200, vip: false },
  concession: { name: "Child / Senior Concession", price: 700,  vip: false },
  vip:        { name: "VIP Express Fast-Pass",     price: 2500, vip: true  }
};

const CATEGORY_NAMES = {
  thrill: "Thrill Roller Coasters",
  family: "Family Rides",
  water:  "Water Slides",
  kids:   "Kids Zone"
};

// baseWait is in minutes
const rides = [
  { id: 1,  name: "Dragon Fury",         category: "thrill", emoji: "🐉", minHeight: 140, thrill: "Extreme", baseWait: 55, desc: "A 90 km/h steel coaster with three inversions." },
  { id: 2,  name: "Thunder Loop",        category: "thrill", emoji: "⚡", minHeight: 130, thrill: "Extreme", baseWait: 45, desc: "Double loop coaster with a steep 70-degree drop." },
  { id: 3,  name: "Mountain Runner",     category: "thrill", emoji: "⛰️", minHeight: 120, thrill: "Medium",  baseWait: 35, desc: "Classic wooden coaster with sharp turns and airtime hills." },
  { id: 4,  name: "Sky Wheel",           category: "family", emoji: "🎡", minHeight: 90,  thrill: "Mild",    baseWait: 15, desc: "Giant ferris wheel with a view of the whole park." },
  { id: 5,  name: "Pirate Ship Swing",   category: "family", emoji: "🏴‍☠️", minHeight: 110, thrill: "Medium",  baseWait: 25, desc: "A swinging pirate ship that goes higher and higher." },
  { id: 6,  name: "Jungle Safari Train", category: "family", emoji: "🚂", minHeight: 0,   thrill: "Mild",    baseWait: 10, desc: "A relaxing train ride through the animal jungle." },
  { id: 7,  name: "Tornado Twister",     category: "water",  emoji: "🌪️", minHeight: 120, thrill: "Extreme", baseWait: 40, desc: "Enclosed spiral slide that drops into a funnel bowl." },
  { id: 8,  name: "Wave Pool Bay",       category: "water",  emoji: "🌊", minHeight: 100, thrill: "Mild",    baseWait: 5,  desc: "Large wave pool with waves every 10 minutes. Locker and costume rental available." },
  { id: 9,  name: "Rapid River",         category: "water",  emoji: "🛶", minHeight: 110, thrill: "Medium",  baseWait: 20, desc: "Float on a tube along a fast-flowing lazy river." },
  { id: 10, name: "Tiny Tots Carousel",  category: "kids",   emoji: "🎠", minHeight: 0,   thrill: "Mild",    baseWait: 8,  desc: "A gentle carousel for little ones with parents." },
  { id: 11, name: "Mini Splash Pad",     category: "kids",   emoji: "💦", minHeight: 0,   thrill: "Mild",    baseWait: 5,  desc: "Shallow water play area with fountains and small slides." },
  { id: 12, name: "Baby Bumper Cars",    category: "kids",   emoji: "🚗", minHeight: 90,  thrill: "Medium",  baseWait: 12, desc: "Soft, slow bumper cars for kids." }
];

/* ---------- localStorage: save / load the booking ---------- */
const STORAGE_KEY = "parkBooking";

// default values when nothing is saved yet
const DEFAULT_STATE = {
  tier: "regular",
  qty: 1,
  date: "",
  height: 0,
  locker: 0,
  costume: 0,
  extras: []          // example: [{ name: "Life jacket", price: 120 }]
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Object.assign({}, DEFAULT_STATE, saved);
  } catch (err) {
    return Object.assign({}, DEFAULT_STATE);
  }
}

// change only some fields, keep the rest
function saveState(changes) {
  const state = Object.assign(loadState(), changes);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) { /* storage blocked - ignore */ }
  return state;
}

/* ---------- helper functions ---------- */
function money(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function todayISO() {
  const t = new Date();
  return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
}

// total price calculation (used on add-ons page and booking page)
function calculate(state) {
  const ticket = TICKETS[state.tier];
  let extrasPerPerson = 0;
  state.extras.forEach(function (x) { extrasPerPerson += x.price; });

  const perPerson = ticket.price + state.locker + state.costume + extrasPerPerson;
  const subtotal = perPerson * state.qty;
  const gst = Math.round(subtotal * 0.18);
  return { ticket: ticket, extrasPerPerson: extrasPerPerson, subtotal: subtotal, gst: gst, total: subtotal + gst };
}

/* ---------- highlight the current page in nav ---------- */
(function markCurrentPage() {
  const file = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(function (a) {
    if (a.getAttribute("href") === file) a.classList.add("current");
  });
})();
