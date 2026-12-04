// Open/close the menu on mobile
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const isOpen = links.classList.toggle("open");
  toggle.classList.toggle("active", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

// Close the menu after tapping a link
links.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.classList.remove("active");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  });
});

// Automatically show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Give the navigation a soft backdrop after leaving the hero.
const header = document.querySelector("header");
const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 24);
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// Keep the project gallery focused by showing three projects at a time.
const projectCards = [...document.querySelectorAll(".project-card")];
const pageButtons = [...document.querySelectorAll("[data-project-page]")];
const projectsPerPage = 3;

const showProjectPage = (page) => {
  const firstProject = (page - 1) * projectsPerPage;
  const lastProject = firstProject + projectsPerPage;

  projectCards.forEach((card, index) => {
    const shouldShow = index >= firstProject && index < lastProject;
    card.hidden = !shouldShow;
    card.setAttribute("aria-hidden", String(!shouldShow));
    if (shouldShow) card.classList.add("visible");
  });

  pageButtons.forEach((button) => {
    const isActive = Number(button.dataset.projectPage) === page;
    button.classList.toggle("active", isActive);
    if (isActive) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });
};

pageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showProjectPage(Number(button.dataset.projectPage));
  });
});

showProjectPage(1);

// Reveal content gently as it enters the page.
const revealItems = document.querySelectorAll(
  "section:not(.hero) .section-kicker, section:not(.hero) h2, .about-grid, .card, #contact .section-intro, #contact .btn, .socials"
);

revealItems.forEach((item) => item.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}
