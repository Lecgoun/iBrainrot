const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('overlay', {
  toggleMute: () => ipcRenderer.send('toggle-mute'),
  next: () => ipcRenderer.send('frame-next'),
  drag: (on) => ipcRenderer.send('bar-drag', !!on),
  padAction: (action) => ipcRenderer.send('pad-action', action),
});
