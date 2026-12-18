document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", isOpen);
    });
  }

  const themeButton = document.querySelector(".theme-toggle");
  const savedTheme = localStorage.getItem("northstar-theme") || "light";
  document.documentElement.dataset.theme = savedTheme;

  function updateThemeButton() {
    if (!themeButton) return;
    const isDark = document.documentElement.dataset.theme === "dark";
    themeButton.textContent = isDark ? "☀️" : "🌙";
    themeButton.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  updateThemeButton();

  themeButton?.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    const newTheme = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = newTheme;
    localStorage.setItem("northstar-theme", newTheme);
    updateThemeButton();
  });

  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");

  if (form && status) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (form.reportValidity()) {
        status.textContent = "Thanks! Your form is valid.";
      }
    });
  }
  const chatToggle = document.querySelector("#chat-toggle");
const chatPanel = document.querySelector("#chat-panel");
const chatClose = document.querySelector("#chat-close");

if (chatToggle && chatPanel) {
  chatToggle.addEventListener("click", () => {
    chatPanel.hidden = !chatPanel.hidden;
    chatToggle.setAttribute("aria-expanded", String(!chatPanel.hidden));
  });

  chatClose?.addEventListener("click", () => {
    chatPanel.hidden = true;
    chatToggle.setAttribute("aria-expanded", "false");
  });
}
});