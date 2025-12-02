const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // File Merger API
  mergeFiles: (filePaths, extraText) => ipcRenderer.invoke('merge-files', filePaths, extraText),

  // K8s Tool APIs
  getK8sSettings: () => ipcRenderer.invoke('get-k8s-settings'),
  setK8sSettings: (settings) => ipcRenderer.invoke('set-k8s-settings', settings),

  // SSH Actions
  fetchDeployments: (env) => ipcRenderer.invoke('k8s-fetch-deployments', env),
});
