import { contextBridge, ipcRenderer } from 'electron'

console.log('Preload script is running!')
console.log('contextBridge:', contextBridge)
console.log('ipcRenderer:', ipcRenderer)

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  ping: () => ipcRenderer.invoke('ping'),
  readFile: (filePath: string) => ipcRenderer.invoke('read-file', filePath),
  writeFile: (filePath: string, content: string) =>
    ipcRenderer.invoke('write-file', filePath, content),
  onMessage: (callback: (value: string) => void) => {
    ipcRenderer.on('main-process-message', (_event, value) => callback(value))
  },
  platform: process.platform,
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron,
  },
})

console.log('electronAPI exposed to window!')
