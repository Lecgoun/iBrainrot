const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('bindApi', {
  info: () => ipcRenderer.invoke('bind-info'),
  setKey: (accel) => ipcRenderer.invoke('bind-set-key', accel),
  setPad: (pad) => ipcRenderer.invoke('bind-set-pad', pad),
  clear: (kind) => ipcRenderer.invoke('bind-clear', kind),
  close: () => ipcRenderer.send('bind-close'),
});
