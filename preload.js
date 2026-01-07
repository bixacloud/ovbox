const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    getProfiles: () => ipcRenderer.invoke('get-profiles'),
    checkAuthRequired: (filePath) => ipcRenderer.invoke('check-auth-required', filePath),
    importProfile: (filePath, credentials) => ipcRenderer.invoke('import-profile', filePath, credentials),
    deleteProfile: (profilePath) => ipcRenderer.invoke('delete-profile', profilePath),
    connectVPN: (profilePath, mode, credentials) => ipcRenderer.invoke('connect-vpn-with-mode', profilePath, mode, credentials),
    disconnectVPN: (configPath) => ipcRenderer.invoke('disconnect-vpn', configPath),
    getStatus: () => ipcRenderer.invoke('get-status'),
    getPublicIP: () => ipcRenderer.invoke('get-public-ip'),
    getVPNStats: (configPath) => ipcRenderer.invoke('get-vpn-stats', configPath),
    updateTrayInfo: (info) => ipcRenderer.invoke('update-tray-info', info),
    updateMenuLanguage: (translations) => ipcRenderer.invoke('update-menu-language', translations),
    onVPNStatusUpdate: (callback) => ipcRenderer.on('vpn-status-update', (event, data) => callback(data)),
    onVPNLog: (callback) => ipcRenderer.on('vpn-log', (event, data) => callback(data)),
    onTrayDisconnectRequest: (callback) => ipcRenderer.on('tray-disconnect-request', (event) => callback()),
    onShowAboutDialog: (callback) => ipcRenderer.on('show-about-dialog', (event) => callback()),
    onTriggerImport: (callback) => ipcRenderer.on('trigger-import', (event) => callback())
});