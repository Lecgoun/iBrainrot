const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('music', {
  command: (c) => ipcRenderer.send('media-cmd', String(c)),
});
