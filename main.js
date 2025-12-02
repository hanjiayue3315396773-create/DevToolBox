const { app, BrowserWindow, ipcMain, clipboard } = require('electron');
const path = require('path');
const fs = require('fs/promises');
const { NodeSSH } = require('node-ssh');
const isDev = process.env.NODE_ENV === 'development';

// Initialize store asynchronously
let store;
async function initializeStore() {
  const { default: Store } = await import('electron-store');
  store = new Store();
}

const ssh = new NodeSSH();

// --- IPC Handler for File Merger ---
ipcMain.handle('merge-files', async (event, filePaths, extraText) => {
  // ... implementation remains the same
});

// --- IPC Handlers for K8s Settings ---
ipcMain.handle('get-k8s-settings', async () => {
  return store.get('k8s-settings', {
    environments: [],
    keywords: {
      deploymentList: [],
      pkgList: [],
      jarList: [],
    }
  });
});

ipcMain.handle('set-k8s-settings', async (event, settings) => {
  store.set('k8s-settings', settings);
  return { success: true };
});

// --- IPC Handler for K8s SSH Actions ---
ipcMain.handle('k8s-fetch-deployments', async (event, env) => {
  // ... implementation remains the same
});


function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    }
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, 'dist', 'index.html'));
  }
}

app.whenReady().then(async () => {
  await initializeStore(); // Ensure store is initialized before creating the window
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
