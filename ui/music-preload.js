// Lets the Now Playing window's buttons control the music (play / pause, next, previous).
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('music', {
  command: (c) => ipcRenderer.send('media-cmd', String(c)),
});
