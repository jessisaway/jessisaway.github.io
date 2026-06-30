(function () {
  var STORAGE_KEY = "portfolio-theme";
  var LEGACY_KEY = "portfolio-opcao4-theme";

  function applyTheme(theme) {
    var root = document.documentElement;
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    var label = btn.querySelector(".theme-toggle-label");

    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      btn.setAttribute("aria-label", "Ativar modo escuro");
      if (label) label.textContent = "Dark";
    } else {
      root.removeAttribute("data-theme");
      btn.setAttribute("aria-label", "Ativar modo claro");
      if (label) label.textContent = "Light";
    }

    localStorage.setItem(STORAGE_KEY, theme);
  }

  document.getElementById("theme-toggle").addEventListener("click", function () {
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    applyTheme(isLight ? "dark" : "light");
  });

  var saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
  if (saved === "light" || saved === "dark") {
    applyTheme(saved);
  }
})();
