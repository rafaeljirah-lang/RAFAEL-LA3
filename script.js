// MOBILE NAVIGATION TOGGLE
const menuBtn = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
  // Keep ARIA in sync with initial state
  menuBtn.setAttribute("aria-expanded", String(navMenu.classList.contains("show")));

  menuBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("show");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Optional: close menu after tapping a link (mobile UX)
  navMenu.addEventListener("click", (e) => {
    const target = e.target;
    if (target instanceof HTMLAnchorElement) {
      navMenu.classList.remove("show");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
}

// FORM VALIDATION (Name + Email required)
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (event) => {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");

    const name = (nameInput instanceof HTMLInputElement ? nameInput.value : "").trim();
    const email = (emailInput instanceof HTMLInputElement ? emailInput.value : "").trim();

    if (name === "" || email === "") {
      event.preventDefault();
      alert("Please fill in both Name and Email.");
      return;
    }
  });
}

// DARK MODE TOGGLE
const darkBtn = document.getElementById("darkModeBtn");
if (darkBtn) {
  const updateDarkModeLabel = () => {
    const isDark = document.body.classList.contains("dark-mode");
    darkBtn.textContent = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
    darkBtn.setAttribute("aria-pressed", String(isDark));
  };

  updateDarkModeLabel();

  darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    updateDarkModeLabel();
  });
}