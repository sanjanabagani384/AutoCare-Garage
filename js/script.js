// AutoCare Garage - small interactive features
document.addEventListener("DOMContentLoaded", function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Close the mobile navigation after a menu link is selected.
  document.querySelectorAll("#mainMenu .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      const menu = document.getElementById("mainMenu");
      if (menu && menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Front-end demo only. Connect this form to a backend/email service for real bookings.
  const form = document.getElementById("bookingForm");
  const message = document.getElementById("formMessage");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (message) {
        message.textContent = "Thank you! Your details are ready. Please connect a booking backend to receive this request.";
        message.classList.add("text-warning");
      }
      form.reset();
    });
  }
});
