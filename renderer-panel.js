const { ipcRenderer } = require("electron");


document.getElementById("btn-minimize").addEventListener("click", () => {
  ipcRenderer.send("panel-command", "minimize-panel");
});

// Ferme TOUTE l'app
document.getElementById("btn-close").addEventListener("click", () => {
  ipcRenderer.send("panel-command", "quit-app");
});

document.querySelectorAll("[data-char]").forEach(btn => {
  btn.addEventListener("click", () => {
    ipcRenderer.send(
      "panel-command",
      "switchCharacter",
      btn.dataset.char
    );
  });
});

// =========================
// VOIR PLUS / VOIR MOINS
// =========================

const grid = document.getElementById("character-grid");
const toggle = document.getElementById("toggle-more");

toggle.addEventListener("click", () => {
  const expanded = grid.classList.toggle("expanded");
  grid.classList.toggle("collapsed");

  toggle.textContent = expanded ? "Voir moins" : "Voir plus";
});
