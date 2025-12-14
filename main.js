
console.log("RENDERER LOADED");

const { app, BrowserWindow, screen, ipcMain } = require("electron");
const path = require("path");


let mainWindow;
let panelWindow;

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

function createWindow() {
  const display = screen.getPrimaryDisplay();
  const { workArea } = display;

  const size = 250;

  const x = Math.round(workArea.x + (workArea.width - size) / 2);
  const y = Math.round(workArea.y + workArea.height - size);

  console.log("[WINDOW POS]", { x, y, size, workArea });

  mainWindow = new BrowserWindow({
    width: size,
    height: size,
    x,
    y,
    icon: path.join(__dirname, "assets", "icon.ico"),
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    acceptFirstMouse: true,
    hasShadow: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile("chibi.html");
  // mainWindow.webContents.openDevTools({ mode: "detach" });
  /* Vous avez juste à décommenter cette ligne si vous souhaitez la console de debug ^^
  */


  
  mainWindow.show();
  mainWindow.focus();
}

function createPanelWindow() {
  panelWindow = new BrowserWindow({
    width: 280,
    height: 360,
    frame: false,        
    transparent: true,   
    resizable: false,
    alwaysOnTop: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  panelWindow.loadFile("panel.html");
}


// Permet au renderer de déplacer la fenêtre
ipcMain.on("move-window", (event, x, y) => {
  if (mainWindow) {
    mainWindow.setPosition(Math.round(x), Math.round(y), false);
  }
});

app.whenReady().then(() => {
  createWindow();
  createPanelWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

ipcMain.handle("get-window-bounds", () => {
  return mainWindow.getBounds();
});

ipcMain.on("panel-command", (event, action, value) => {
  if (!mainWindow) return;

  // Transmet la commande au renderer du chibi
  mainWindow.webContents.send("chibi-command", action, value);
});

ipcMain.on("panel-command", (event, action) => {

  if (action === "minimize-panel") {
    if (panelWindow) {
      panelWindow.minimize();
    }
  }

  if (action === "quit-app") {
    app.quit();
  }

});