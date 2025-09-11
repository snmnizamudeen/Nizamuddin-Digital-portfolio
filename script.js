// ===== Mobile Menu Toggle =====
function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("active");
}

// ===== Contact Form Submission =====
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop refresh

    // Get values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const