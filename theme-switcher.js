document.head.insertAdjacentHTML("beforeend",'<link rel="stylesheet" href="tourism-modern-overrides.css">');

const header = document.querySelector('header');


console.log(header);

header.insertAdjacentHTML("beforeend" , `
  <button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to dark theme"
            aria-pressed="false">
            <span class="theme-toggle-icon" aria-hidden="true">☾</span>
            <span class="theme-toggle-label">Dark mode</span>
        </button>
  `);




/* Island Escape Theme Switcher */
(() => {
  const root = document.documentElement;
  const storageKey = "island-escape-theme";
  const button = document.querySelector("[data-theme-toggle]");

  function applyTheme(theme) {
    const safeTheme = theme === "dark" ? "dark" : "light";
    root.dataset.theme = safeTheme;
    root.style.colorScheme = safeTheme;

    if (button) {
      const isDark = safeTheme === "dark";
      const icon = button.querySelector(".theme-toggle-icon");
      const label = button.querySelector(".theme-toggle-label");

      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute(
        "aria-label",
        `Switch to ${isDark ? "light" : "dark"} theme`
      );

      if (icon) {
        icon.textContent = isDark ? "☀" : "☾";
      }

      if (label) {
        label.textContent = isDark ? "Light mode" : "Dark mode";
      }
    }
  }

  // Restore the previously selected theme.
  let savedTheme = null;

  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch (_) {
    // Storage may be unavailable in restricted browsing modes.
  }

  // Use the saved theme, or the device preference on first visit.
  const initialTheme =
    savedTheme === "dark" || savedTheme === "light"
      ? savedTheme
      : window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

  applyTheme(initialTheme);

  // Toggle the theme when the button is clicked.
  if (button) {
    button.addEventListener("click", () => {
      const nextTheme =
        root.dataset.theme === "dark" ? "light" : "dark";

      applyTheme(nextTheme);

      // Remember the user's choice for future visits.
      try {
        localStorage.setItem(storageKey, nextTheme);
      } catch (_) {
        // The theme still works if saving fails.
      }
    });
  }
})();


document.addEventListener("DOMContentLoaded",function(){
  setTimeout(function(){
    document.body.style.display='block';
  },100);
});