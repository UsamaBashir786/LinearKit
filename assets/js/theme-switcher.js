/* =========================================================
   🌗 THEME SWITCHER SCRIPT
   Toggles between Light, Dark, and Modern Neon themes
   Author: Usama Bashir (Royal Code)
   ========================================================= */

const themes = ["light", "dark", "modern"];
let currentTheme = localStorage.getItem("theme") || "light";
const body = document.body;
const themeLabel = document.querySelector(".theme-label");
const themeButton = document.querySelector(".theme-toggle");

function applyTheme(theme) {
  body.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  if (themeLabel) themeLabel.textContent = theme;
}

function toggleTheme() {
  const nextIndex = (themes.indexOf(currentTheme) + 1) % themes.length;
  currentTheme = themes[nextIndex];
  applyTheme(currentTheme);
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme);
  if (themeButton) themeButton.addEventListener("click", toggleTheme);
});
