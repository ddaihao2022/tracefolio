const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('tracefolio', {
  getData: () => ipcRenderer.invoke('data:get'),
  saveData: (data) => ipcRenderer.invoke('data:save', data),
  addRoots: () => ipcRenderer.invoke('roots:add'),
  removeRoot: (root) => ipcRenderer.invoke('roots:remove', root),
  openRoot: (root) => ipcRenderer.invoke('roots:open', root),
  scan: () => ipcRenderer.invoke('scan:run'),
  deleteProject: (id) => ipcRenderer.invoke('projects:delete', id),
  restoreHiddenProjects: () => ipcRenderer.invoke('projects:restore-hidden'),
  githubStatus: () => ipcRenderer.invoke('github:status'),
  connectGithubCli: () => ipcRenderer.invoke('github:connect-cli'),
  connectGithubToken: (token) => ipcRenderer.invoke('github:connect-token', token),
  disconnectGithub: () => ipcRenderer.invoke('github:disconnect'),
  syncGithub: () => ipcRenderer.invoke('github:sync'),
  exportMarkdown: () => ipcRenderer.invoke('export:markdown'),
  exportBackup: () => ipcRenderer.invoke('export:backup'),
  copyMarkdown: () => ipcRenderer.invoke('export:copy'),
  getAppInfo: () => ipcRenderer.invoke('app:info'),
  openExternal: (url) => ipcRenderer.invoke('shell:open-external', url),
  onScanProgress: (callback) => {
    const handler = (_, payload) => callback(payload);
    ipcRenderer.on('scan:progress', handler);
    return () => ipcRenderer.removeListener('scan:progress', handler);
  }
});
