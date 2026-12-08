(() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const storageKey = "fir-theme";

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {
    // Theme switching still works when storage is unavailable.
  }

  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }

  const updateToggle = () => {
    const dark = root.dataset.theme === "dark";
    toggle.textContent = dark ? "Light theme" : "Dark theme";
    toggle.setAttribute("aria-pressed", String(dark));
  };

  updateToggle();
  toggle.addEventListener("click", () => {
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // The selected theme remains active for this page.
    }
    updateToggle();
  });
})();
