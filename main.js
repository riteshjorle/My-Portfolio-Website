const { app, BrowserWindow, shell } = require("electron");

app.setPath(
  "userData",
  "C:\\Users\\rites\\AppData\\Local\\MyPortfolioElectron"
);

const WEBSITE_URL =
  "https://my-portfolio-website-hazel-kappa.vercel.app/";

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    show: false,
    backgroundColor: "#000000",
    minWidth: 900,
    minHeight: 600,

    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.webContents.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " +
    "AppleWebKit/537.36 (KHTML, like Gecko) " +
    "Chrome/140.0.0.0 Safari/537.36"
  );

  win.loadURL(WEBSITE_URL);

  win.once("ready-to-show", () => {
    win.show();
});

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});