/* booking.js - page 4: summary and visitor form */
const form       = document.getElementById("bookingForm");
const formError  = document.getElementById("formError");
const confirmBox = document.getElementById("confirmation");

function showSummary() {
  const s = loadState();
  const c = calculate(s);

  document.getElementById("sumTier").textContent = c.ticket.name;
  document.getElementById("sumDate").textContent = s.date || "Not selected";
  document.getElementById("sumTickets").textContent = s.qty + " × " + money(c.ticket.price) + " = " + money(s.qty * c.ticket.price);
  document.getElementById("sumLocker").textContent  = s.locker  ? s.qty + " × " + money(s.locker)  : "None";
  document.getElementById("sumCostume").textContent = s.costume ? s.qty + " × " + money(s.costume) : "None";

  const names = s.extras.map(function (x) { return x.name; });
  document.getElementById("sumExtras").textContent =
    names.length ? names.join(", ") + " (" + s.qty + " × " + money(c.extrasPerPerson) + ")" : "None";

  document.getElementById("sumSubtotal").textContent = money(c.subtotal);
  document.getElementById("sumGst").textContent = money(c.gst);
  document.getElementById("sumTotal").textContent = money(c.total);
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  confirmBox.hidden = true;

  const s = loadState();
  const name  = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!s.date) {
    formError.textContent = "Please select a visit date on the Tickets page.";
    return;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (new Date(s.date) < today) {
    formError.textContent = "Visit date cannot be in the past. Change it on the Tickets page.";
    return;
  }
  if (name.length < 3) {
    formError.textContent = "Please enter your full name (min 3 characters).";
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    formError.textContent = "Please enter a valid email address.";
    return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    formError.textContent = "Enter a valid 10-digit Indian mobile number.";
    return;
  }

  formError.textContent = "";
  const c = calculate(s);
  const bookingId = "STP" + Math.floor(100000 + Math.random() * 900000);

  confirmBox.innerHTML =
    "<h3>🎉 Booking Confirmed!</h3>" +
    "<p>Booking ID: <strong>" + bookingId + "</strong></p>" +
    "<p>Thank you, <strong>" + name + "</strong>. " + s.qty + " × " + c.ticket.name +
    " for <strong>" + s.date + "</strong>.</p>" +
    "<p>Total paid: <strong>" + money(c.total) + "</strong></p>" +
    (c.ticket.vip ? "<p><mark>⚡ Fast-Pass active – use the express lane at every ride.</mark></p>" : "") +
    "<p><small>A confirmation was sent to " + email + " (demo).</small></p>";
  confirmBox.hidden = false;
  confirmBox.scrollIntoView({ behavior: "smooth" });
});

showSummary();
