(() => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("codemaster-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }
  const updateButton = () => {
    const button = document.querySelector(".theme-toggle");
    if (!button) return;
    const light = root.dataset.theme === "light";
    button.textContent = light ? "☀" : "☾";
    button.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  };
  document.addEventListener("DOMContentLoaded", () => {
    updateButton();
    document.querySelector(".theme-toggle")?.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      localStorage.setItem("codemaster-theme", next);
      updateButton();
    });
  });
})();
