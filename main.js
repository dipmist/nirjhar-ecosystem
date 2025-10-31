// In main.js
const { app, BrowserWindow } = require('electron');
const path = require('path');

// This line starts your API (server.js) in the background
require('./server.js');

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 700,
        webPreferences: {
            // These are critical for your app to work
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    win.loadFile('index.html');
    win.webContents.openDevTools(); // Open developer tools
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});