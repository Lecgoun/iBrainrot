// Lets the overlay edit bar (and the hidden controller page) talk to the main process: the mute and
// "Next" buttons, dragging a window by its bar, and presses of wheel / button-box buttons bound to actions.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('overlay', {
  toggleMute: () => ipcRenderer.send('toggle-mute'),
  next: () => ipcRenderer.send('frame-next'),
  drag: (on) => ipcRenderer.send('bar-drag', !!on),
  padAction: (action) => ipcRenderer.send('pad-action', action),
});
