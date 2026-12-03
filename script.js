// Open/close the menu on mobile
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  links.classList.toggle("open");
});

// Close the menu after tapping a link
links.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => links.classList.remove("open"));
});

// Automatically show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();