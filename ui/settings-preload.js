// Bridge between the Brainrot Hub window and the app.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('hub', {
  state: () => ipcRenderer.invoke('hub-state'),
  set: (path, value) => ipcRenderer.invoke('hub-set', path, value),
  win: (id, key, value) => ipcRenderer.invoke('hub-win', id, key, value),
  do: (action, arg) => ipcRenderer.invoke('hub-do', action, arg),
  onState: (cb) => ipcRenderer.on('hub-state', (_e, s) => cb(s)),
});
