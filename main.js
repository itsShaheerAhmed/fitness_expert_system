const { app, BrowserWindow } = require('electron');
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');

let mainWindow;
let flaskProcess;

function getFlaskPath() {
  if (app.isPackaged) {
    // Production: EXE is in resources folder
    return path.join(process.resourcesPath, 'FitExpert.exe');
  } else {
    // Development: EXE is in dist folder
    return path.join(__dirname, 'dist', 'FitExpert.exe');
  }
}

function waitForFlask(callback, retries = 20) {
  http.get('http://localhost:5000', (res) => {
    callback();
  }).on('error', () => {
    if (retries === 0) {
      console.error('Flask did not start in time.');
      return;
    }
    setTimeout(() => waitForFlask(callback, retries - 1), 500);
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    title: 'FitExpert',
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      nodeIntegration: false,
    },
  });

  mainWindow.loadURL('http://localhost:5000');
  mainWindow.setMenuBarVisibility(false);

  mainWindow.on('closed', () => {
    mainWindow = null;
    if (flaskProcess) flaskProcess.kill();
  });
}

app.whenReady().then(() => {
  const exePath = getFlaskPath();
  flaskProcess = spawn(exePath, [], { detached: false });

  waitForFlask(() => {
    createWindow();
  });
});

app.on('window-all-closed', () => {
  if (flaskProcess) flaskProcess.kill();
  app.quit();
});