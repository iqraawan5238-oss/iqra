// Open or close the mobile navigation and keep its accessibility state in sync.
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const headerInner = document.querySelector(".header-inner");

if (!menuToggle || !mainNav || !headerInner) {
  throw new Error("The mobile navigation elements could not be found.");
}

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  mainNav.classList.toggle("is-open", isOpen);
  headerInner.classList.toggle("menu-open", isOpen);
}

menuToggle.addEventListener("click", function () {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

mainNav.addEventListener("click", function (event) {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

// Show a welcome message when the homepage call-to-action is activated.
const welcomeButton = document.querySelector("#welcome-button");

if (!welcomeButton) {
  throw new Error("The homepage welcome button could not be found.");
}

welcomeButton.addEventListener("click", function () {
  window.alert("Welcome to Aurelia Creative Studio! We're glad you're here.");
});

// Switch the page theme and update the toggle's label and icon.
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeLabel = document.querySelector(".theme-label");

if (!themeToggle || !themeIcon || !themeLabel) {
  throw new Error("The theme toggle elements could not be found.");
}

themeToggle.addEventListener("click", function () {
  const isDark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
});

// Reveal the back-to-top control after the visitor scrolls down the page.
const backToTop = document.querySelector(".back-to-top");

if (!backToTop) {
  throw new Error("The back-to-top button could not be found.");
}

function updateBackToTopVisibility() {
  const isVisible = window.scrollY > 420;
  backToTop.classList.toggle("is-visible", isVisible);
  backToTop.setAttribute("aria-hidden", String(!isVisible));
  backToTop.tabIndex = isVisible ? 0 : -1;
}

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
updateBackToTopVisibility();

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Let visitors highlight a service card by clicking it or pressing Enter/Space.
const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(function (card) {
  function toggleCardSelection() {
    const isSelected = card.classList.toggle("is-active");
    const serviceName = card.querySelector("h3").textContent;
    card.setAttribute(
      "aria-label",
      isSelected
        ? "Highlighted service: " + serviceName
        : "Service: " + serviceName + ". Press Enter or Space to highlight."
    );
  }

  card.addEventListener("click", function (event) {
    if (!event.target.closest("a")) {
      toggleCardSelection();
    }
  });

  card.addEventListener("keydown", function (event) {
    if ((event.key === "Enter" || event.key === " ") && event.target === card) {
      event.preventDefault();
      toggleCardSelection();
    }
  });
});
