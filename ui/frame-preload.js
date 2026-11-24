// Lets the overlay window frame talk to the main process: its mute and "Next" buttons, and
// presses of wheel / button-box buttons that are bound to actions.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('overlay', {
  toggleMute: () => ipcRenderer.send('toggle-mute'),
  next: () => ipcRenderer.send('frame-next'),
  padAction: (action) => ipcRenderer.send('pad-action', action),
});
