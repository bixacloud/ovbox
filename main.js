const { app, BrowserWindow, ipcMain, Tray, Menu, nativeImage, shell } = require('electron');
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');
const https = require('https');
const http = require('http');

// FIX: Increase listeners limit and cleanup
require('events').EventEmitter.defaultMaxListeners = 20;

let mainWindow;
let tray = null;
let vpnMonitorInterval;
let currentSessionPath = null; // Store current active session path
let isQuitting = false; // Track if app is quitting
let trayTooltipInfo = { connected: false, ip: '', isp: '', download: '0 B/s', upload: '0 B/s' }; // Tray tooltip data
let lastKnownConnectionState = false; // Track connection state to avoid unnecessary UI updates

// Disconnect VPN before quit
function disconnectVPNBeforeQuit() {
    return new Promise((resolve) => {
        if (currentSessionPath) {
            console.log('Disconnecting VPN before quit...');
            exec(`openvpn3 session-manage --session-path "${currentSessionPath}" --disconnect`, (error) => {
                if (error) {
                    console.error('Error disconnecting VPN:', error.message);
                } else {
                    console.log('VPN disconnected successfully');
                }
                currentSessionPath = null;
                resolve();
            });
        } else {
            // Try to disconnect any active sessions
            exec('openvpn3 sessions-list', (err, stdout) => {
                if (!err && stdout && stdout.includes('Path:')) {
                    const pathMatch = stdout.match(/Path:\s*(.+)/);
                    if (pathMatch) {
                        const sessionPath = pathMatch[1].trim();
                        exec(`openvpn3 session-manage --session-path "${sessionPath}" --disconnect`, () => {
                            console.log('Disconnected active session');
                            resolve();
                        });
                        return;
                    }
                }
                resolve();
            });
        }
    });
}

// Cleanup function
function cleanup() {
    if (vpnMonitorInterval) {
        clearInterval(vpnMonitorInterval);
        vpnMonitorInterval = null;
    }
}

function createWindow() {
    // Load app icon from i.png
    const iconPath = path.join(__dirname, 'i.png');
    let appIcon = null;
    if (fs.existsSync(iconPath)) {
        appIcon = nativeImage.createFromPath(iconPath);
    }
    
    mainWindow = new BrowserWindow({
        width: 900,
        height: 700,
        minWidth: 800,
        minHeight: 600,
        icon: appIcon, // Set window icon
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js'),
            // FIX: Disable some watchers
            backgroundThrottling: false
        },
        backgroundColor: '#1e1e2e',
        titleBarStyle: 'default',
        // FIX: Disable hardware acceleration if needed
        // ...(process.platform === 'linux' ? { enableLargerThanScreen: true } : {})
    });

    // Create application menu
    createApplicationMenu();

    mainWindow.loadFile('index.html');
    
    console.log('Window created successfully');

    // Minimize to tray instead of closing
    mainWindow.on('close', (event) => {
        if (!isQuitting) {
            event.preventDefault();
            mainWindow.hide();
            return false;
        }
    });

    mainWindow.on('closed', () => {
        cleanup();
        mainWindow = null;
    });
}

function createApplicationMenu(translations = null) {
    // Default to English if no translations provided
    const t = translations || {
        menuFile: 'File', menuEdit: 'Edit', menuView: 'View', menuHelp: 'Help',
        importProfile: 'Import Profile', quit: 'Quit',
        undo: 'Undo', redo: 'Redo', cut: 'Cut', copy: 'Copy', paste: 'Paste', selectAll: 'Select All',
        reload: 'Reload', forceReload: 'Force Reload', resetZoom: 'Reset Zoom',
        zoomIn: 'Zoom In', zoomOut: 'Zoom Out', toggleFullscreen: 'Toggle Fullscreen',
        aboutApp: 'About OVBox', website: 'Website', github: 'GitHub Repository',
        documentation: 'Documentation', reportIssue: 'Report Issue', toggleDevTools: 'Toggle Developer Tools'
    };

    const template = [
        {
            label: t.menuFile,
            submenu: [
                {
                    label: t.importProfile,
                    accelerator: 'CmdOrCtrl+O',
                    click: () => {
                        if (mainWindow && !mainWindow.isDestroyed()) {
                            mainWindow.webContents.send('trigger-import');
                        }
                    }
                },
                { type: 'separator' },
                {
                    label: t.quit,
                    accelerator: 'CmdOrCtrl+Q',
                    click: async () => {
                        isQuitting = true;
                        await disconnectVPNBeforeQuit();
                        app.quit();
                    }
                }
            ]
        },
        {
            label: t.menuEdit,
            submenu: [
                { role: 'undo', label: t.undo },
                { role: 'redo', label: t.redo },
                { type: 'separator' },
                { role: 'cut', label: t.cut },
                { role: 'copy', label: t.copy },
                { role: 'paste', label: t.paste },
                { role: 'selectAll', label: t.selectAll }
            ]
        },
        {
            label: t.menuView,
            submenu: [
                { role: 'reload', label: t.reload },
                { role: 'forceReload', label: t.forceReload },
                { type: 'separator' },
                { role: 'resetZoom', label: t.resetZoom },
                { role: 'zoomIn', label: t.zoomIn },
                { role: 'zoomOut', label: t.zoomOut },
                { type: 'separator' },
                { role: 'togglefullscreen', label: t.toggleFullscreen }
            ]
        },
        {
            label: t.menuHelp,
            submenu: [
                {
                    label: t.aboutApp,
                    click: () => {
                        if (mainWindow && !mainWindow.isDestroyed()) {
                            mainWindow.webContents.send('show-about-dialog');
                        }
                    }
                },
                { type: 'separator' },
                {
                    label: t.website,
                    click: () => {
                        shell.openExternal('https://ovbox.tech');
                    }
                },
                {
                    label: t.github,
                    click: () => {
                        shell.openExternal('https://github.com/bixacloud/ovbox');
                    }
                },
                { type: 'separator' },
                {
                    label: t.documentation,
                    click: () => {
                        shell.openExternal('https://github.com/bixacloud/ovbox#readme');
                    }
                },
                {
                    label: t.reportIssue,
                    click: () => {
                        shell.openExternal('https://github.com/bixacloud/ovbox/issues');
                    }
                },
                { type: 'separator' },
                {
                    label: t.toggleDevTools,
                    accelerator: 'CmdOrCtrl+Shift+I',
                    click: () => {
                        if (mainWindow && !mainWindow.isDestroyed()) {
                            mainWindow.webContents.toggleDevTools();
                        }
                    }
                }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}

app.whenReady().then(() => {
    // FIX: Disable chrome features causing issues
    app.commandLine.appendSwitch('--disable-features', 'MediaRouter');
    app.commandLine.appendSwitch('--disable-background-timer-throttling');
    
    createWindow();
    
    // Create tray icon
    createTrayIcon();
});

function createTrayIcon() {
    // Use i.png as tray icon
    const iconPath = path.join(__dirname, 'i.png');
    let trayImage;
    
    if (fs.existsSync(iconPath)) {
        console.log('Loading tray icon from:', iconPath);
        trayImage = nativeImage.createFromPath(iconPath);
        if (trayImage.isEmpty()) {
            console.log('i.png icon is empty, using fallback SVG');
            trayImage = createSVGIcon();
        }
    } else {
        console.log('i.png not found, using fallback SVG');
        trayImage = createSVGIcon();
    }
    
    tray = new Tray(trayImage.resize({ width: 16, height: 16 }));
    console.log('Tray created successfully');
    
    updateTrayTooltip();
    updateTrayMenu();
    
    // Double click to show/hide window
    tray.on('double-click', () => {
        if (mainWindow) {
            if (mainWindow.isVisible()) {
                mainWindow.hide();
            } else {
                mainWindow.show();
                mainWindow.focus();
            }
        }
    });
}

function createSVGIcon() {
    const iconSize = 22;
    const canvas = `
        <svg width="${iconSize}" height="${iconSize}" xmlns="http://www.w3.org/2000/svg">
            <circle cx="${iconSize/2}" cy="${iconSize/2}" r="${iconSize/2 - 1}" fill="#7c3aed" stroke="#fff" stroke-width="1"/>
            <path d="M ${iconSize/2 - 4} ${iconSize/2 - 2} L ${iconSize/2 + 4} ${iconSize/2 - 2} L ${iconSize/2} ${iconSize/2 + 4} Z" fill="#fff"/>
        </svg>
    `;
    return nativeImage.createFromDataURL('data:image/svg+xml;base64,' + Buffer.from(canvas).toString('base64'));
}

function updateTrayMenu() {
    if (!tray) return;
    
    const contextMenu = Menu.buildFromTemplate([
        {
            label: 'Show App',
            click: () => {
                if (mainWindow) {
                    mainWindow.show();
                    mainWindow.focus();
                }
            }
        },
        {
            label: 'Hide',
            click: () => {
                if (mainWindow) {
                    mainWindow.hide();
                }
            }
        },
        { type: 'separator' },
        {
            label: trayTooltipInfo.connected ? 'Disconnect VPN' : 'Connect VPN',
            enabled: true,
            click: () => {
                if (mainWindow && !mainWindow.isDestroyed()) {
                    if (trayTooltipInfo.connected) {
                        mainWindow.webContents.send('tray-disconnect-request');
                    } else {
                        mainWindow.show();
                        mainWindow.focus();
                    }
                }
            }
        },
        { type: 'separator' },
        {
            label: 'Quit',
            click: async () => {
                isQuitting = true;
                await disconnectVPNBeforeQuit();
                app.quit();
            }
        }
    ]);
    
    tray.setContextMenu(contextMenu);
}

function updateTrayTooltip() {
    if (!tray) return;
    
    if (trayTooltipInfo.connected) {
        const tooltip = `VPN Connected
IP: ${trayTooltipInfo.ip}
ISP: ${trayTooltipInfo.isp}
↓ ${trayTooltipInfo.download}  ↑ ${trayTooltipInfo.upload}`;
        tray.setToolTip(tooltip);
    } else {
        tray.setToolTip('OpenVPN 3 - Disconnected');
    }
}

app.on('window-all-closed', () => {
    // Don't quit on window close, keep running in tray
    // User must explicitly quit from tray menu
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    } else if (mainWindow) {
        mainWindow.show();
    }
});

app.on('before-quit', async (event) => {
    if (!isQuitting) {
        event.preventDefault();
        isQuitting = true;
        await disconnectVPNBeforeQuit();
        cleanup();
        app.quit();
    }
});

app.on('will-quit', cleanup);

// IPC Handlers

// Show about dialog
ipcMain.handle('show-about', async () => {
    const { dialog } = require('electron');
    return { success: true }; // Let renderer handle the dialog
});

// Update menu language
ipcMain.handle('update-menu-language', async (event, translations) => {
    createApplicationMenu(translations);
    return { success: true };
});

// Update tray tooltip with VPN info
ipcMain.handle('update-tray-info', async (event, info) => {
    trayTooltipInfo = {
        connected: info.connected || false,
        ip: info.ip || '',
        isp: info.isp || '',
        download: info.download || '0 B/s',
        upload: info.upload || '0 B/s'
    };
    updateTrayTooltip();
    updateTrayMenu();
    return { success: true };
});

ipcMain.handle('get-profiles', async () => {
    console.log('=== get-profiles handler called ===');
    return new Promise((resolve) => {
        exec('openvpn3 configs-list --verbose', (error, stdout, stderr) => {
            // Debug log
            console.log('=== OpenVPN3 configs-list --verbose output ===');
            console.log('stdout:', stdout);
            console.log('stderr:', stderr);
            console.log('error:', error);
            console.log('===================================');
            
            if (error && !stdout) {
                console.log('Error case: no stdout');
                resolve({ success: false, error: stderr || error.message, profiles: [] });
                return;
            }

            const profiles = parseProfiles(stdout);
            console.log('Returning profiles to renderer:', profiles);
            resolve({ success: true, profiles: profiles });
        });
    });
});

function parseProfiles(output) {
    const profiles = [];
    
    if (!output || output.trim() === '') {
        return profiles;
    }
    
    const lines = output.split('\n');
    let currentProfile = null;
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trim();
        
        // Skip empty lines
        if (!line) continue;
        
        // Skip header lines
        if (line.includes('Configuration path') || line.includes('Configuration Name') || 
            line.includes('Imported') || line.includes('Tags') || line.includes('Owner') ||
            line.includes('Last used') || line.includes('Used')) {
            continue;
        }
        
        // Separator line (dashes) - save current profile and reset
        if (/^[-]+$/.test(line)) {
            // Save current profile if it has enough information
            if (currentProfile && currentProfile.dbusPath && currentProfile.path) {
                profiles.push(currentProfile);
                currentProfile = null;
            }
            continue;
        }
        
        // D-Bus path line (starts with /net/openvpn/v3/configuration/)
        if (line.startsWith('/net/openvpn/v3/configuration/')) {
            // Save old profile if exists
            if (currentProfile && currentProfile.dbusPath && currentProfile.path) {
                profiles.push(currentProfile);
            }
            
            currentProfile = {
                dbusPath: line,
                path: null,
                name: null,
                lastUsed: null,
                fullPath: null,
                requiresAuth: false
            };
        }
        // Line with timestamp (yyyy-mm-dd) - contains lastUsed
        else if (currentProfile && /\d{4}-\d{2}-\d{2}/.test(line)) {
            const parts = line.split(/\s{2,}/);
            // Second column is "Last used"
            if (parts.length >= 2 && !currentProfile.lastUsed) {
                currentProfile.lastUsed = parts[1].trim();
            }
        }
        // File path line (config name) - starts with / but not D-Bus path
        else if (currentProfile && line.startsWith('/') && line.includes('.ovpn')) {
            // Extract only the file path (everything before the owner username)
            // Format: "/path/to/file.ovpn  datvu" or "/path/to/file.ovpn datvu"
            let filePath = line;
            
            // Find the .ovpn extension and take everything up to it (including .ovpn)
            const ovpnIndex = line.indexOf('.ovpn');
            if (ovpnIndex !== -1) {
                filePath = line.substring(0, ovpnIndex + 5).trim(); // +5 for ".ovpn"
            }
            
            currentProfile.path = filePath;
            currentProfile.fullPath = filePath;
            currentProfile.name = filePath.split('/').pop() || 'Unnamed';
            
            // Check if profile requires auth
            try {
                const content = fs.readFileSync(filePath, 'utf8');
                currentProfile.requiresAuth = content.includes('auth-user-pass');
            } catch (err) {
                currentProfile.requiresAuth = false;
            }
        }
    }
    
    // Save last profile if exists
    if (currentProfile && currentProfile.dbusPath && currentProfile.path) {
        profiles.push(currentProfile);
    }
    
    console.log('Parsed profiles:', profiles);
    
    return profiles;
}

// Check if profile requires auth
ipcMain.handle('check-auth-required', async (event, filePath) => {
    console.log('=== check-auth-required called for:', filePath);
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const requiresAuth = content.includes('auth-user-pass');
        console.log('Auth check result:', requiresAuth);
        return { requiresAuth: requiresAuth };
    } catch (err) {
        console.log('Auth check error:', err.message);
        return { requiresAuth: false, error: err.message };
    }
});

// Prompt for credentials
ipcMain.handle('prompt-credentials', async (event, profileName) => {
    return new Promise((resolve) => {
        // Send to renderer to show dialog
        if (mainWindow && !mainWindow.isDestroyed()) {
            mainWindow.webContents.send('show-auth-dialog', profileName);
            
            // Listen for response
            ipcMain.once('auth-dialog-response', (event, credentials) => {
                resolve(credentials);
            });
        } else {
            resolve(null);
        }
    });
});

ipcMain.handle('import-profile', async (event, filePath, credentials) => {
    return new Promise((resolve) => {
        const fs = require('fs');
        let requiresAuth = false;
        let fileContent = '';
        
        try {
            fileContent = fs.readFileSync(filePath, 'utf8');
            requiresAuth = fileContent.includes('auth-user-pass');
        } catch (err) {
            console.log('Could not read profile:', err);
            resolve({ success: false, error: err.message });
            return;
        }
        
        // Always create a modified version to remove unsupported directives
        const profileName = path.basename(filePath, '.ovpn');
        const profileDir = path.dirname(filePath);
        let modifiedContent = fileContent;
        let needsModification = false;
        
        // Remove compress directives (not supported in OpenVPN 3)
        if (modifiedContent.match(/^compress(\s|$)/m) || modifiedContent.match(/^comp-lzo(\s|$)/m)) {
            console.log('Removing compress directives (not supported in OpenVPN 3)');
            modifiedContent = modifiedContent
                .split('\n')
                .filter(line => !line.match(/^\s*compress(\s|$)/) && !line.match(/^\s*comp-lzo(\s|$)/))
                .join('\n');
            needsModification = true;
        }
        
        // If requires auth and credentials provided, create pass file
        if (requiresAuth && credentials && credentials.username && credentials.password) {
            const passFile = path.join(profileDir, `${profileName}-pass.txt`);
            
            try {
                // Write credentials to pass file
                fs.writeFileSync(passFile, `${credentials.username}\n${credentials.password}\n`);
                console.log('Created pass file:', passFile);
                
                // Modify .ovpn file to use pass file
                modifiedContent = modifiedContent.replace(
                    /^auth-user-pass\s*$/m,
                    `auth-user-pass ${passFile}`
                );
                needsModification = true;
            } catch (err) {
                console.log('Error creating pass file:', err);
                resolve({ success: false, error: `Failed to create credentials file: ${err.message}`, requiresAuth });
                return;
            }
        }
        
        // Save modified profile if needed
        if (needsModification) {
            try {
                const modifiedPath = path.join(profileDir, `${profileName}-modified.ovpn`);
                fs.writeFileSync(modifiedPath, modifiedContent);
                console.log('Created modified profile:', modifiedPath);
                
                // Import the modified profile instead
                filePath = modifiedPath;
            } catch (err) {
                console.log('Error creating modified profile:', err);
                resolve({ success: false, error: `Failed to create modified profile: ${err.message}`, requiresAuth });
                return;
            }
        }
        
        exec(`openvpn3 config-import --config "${filePath}"`, (error, stdout, stderr) => {
            if (error) {
                resolve({ success: false, error: stderr || error.message, requiresAuth });
                return;
            }
            resolve({ success: true, message: stdout });
        });
    });
});

ipcMain.handle('delete-profile', async (event, dbusPath) => {
    return new Promise((resolve) => {
        exec(`openvpn3 config-remove --path "${dbusPath}" --force`, (error, stdout, stderr) => {
            if (error) {
                resolve({ success: false, error: stderr || error.message });
                return;
            }
            resolve({ success: true, message: stdout });
        });
    });
});

ipcMain.handle('connect-vpn', async (event, profilePath) => {
    return new Promise((resolve) => {
        // First disconnect all old sessions of this profile
        const profileName = path.basename(profilePath, '.ovpn');
        exec(`openvpn3 sessions-list`, (listErr, listOut) => {
            if (!listErr && listOut) {
                // Find and disconnect all sessions of this profile
                const sessions = listOut.split('\n\n');
                let disconnectPromises = [];
                
                sessions.forEach(sessionBlock => {
                    if (sessionBlock.includes(profileName)) {
                        const pathMatch = sessionBlock.match(/Path:\s*(.+)/);
                        if (pathMatch) {
                            const oldPath = pathMatch[1].trim();
                            disconnectPromises.push(
                                new Promise(res => {
                                    exec(`openvpn3 session-manage --session-path "${oldPath}" --disconnect`, () => {
                                        console.log(`Disconnected old session: ${oldPath}`);
                                        res();
                                    });
                                })
                            );
                        }
                    }
                });
                
                Promise.all(disconnectPromises).then(() => {
                    // Wait 500ms for cleanup
                    setTimeout(() => startConnection(), 500);
                });
            } else {
                startConnection();
            }
        });
        
        function startConnection() {
            // Simply use the config file - credentials are already in the pass file
            const cmd = `openvpn3 session-start --config "${profilePath}" --persist-tun`;
            
            console.log('Executing:', cmd);
            
            exec(cmd, { timeout: 30000, shell: '/bin/bash' }, (error, stdout, stderr) => {
                console.log('Connect stdout:', stdout);
                console.log('Connect stderr:', stderr);
                
                if (error) {
                    // Check for auth error
                    const errorMsg = stderr || error.message;
                    if (errorMsg.includes('AUTH_FAILED') || errorMsg.includes('authentication')) {
                        resolve({ success: false, error: 'Authentication failed. Please check your credentials.', authError: true });
                    } else {
                        resolve({ success: false, error: errorMsg });
                    }
                    return;
                }
                
                let sessionPath = null;
                stdout.split('\n').forEach(line => {
                    if (line.includes('Session path:') || line.includes('session path')) {
                        sessionPath = line.split(':').slice(1).join(':').trim();
                    }
                });
                
                // Store current session path globally
                if (sessionPath) {
                    currentSessionPath = sessionPath;
                }
                
                // After connect, set session to auto-restart on disconnect
                if (sessionPath) {
                    setTimeout(() => {
                    // Enable auto-restart
                    exec(`openvpn3 session-manage --session-path "${sessionPath}" --restart`, (err) => {
                        if (err) console.log('Could not set auto-restart:', err.message);
                    });
                    
                    // Get log for debugging
                    exec(`openvpn3 log --session-path "${sessionPath}" --log-level 6`, (err, logStdout) => {
                        console.log('=== Initial Session Log ===');
                        console.log(logStdout);
                        console.log('===========================');
                        
                        if (mainWindow && !mainWindow.isDestroyed()) {
                            mainWindow.webContents.send('vpn-log', logStdout);
                        }
                    });
                }, 1000);
            }
            
            resolve({ success: true, message: stdout, sessionPath });
            
            startVPNMonitor();
        });
        }
    });
});

ipcMain.handle('connect-vpn-with-mode', async (event, profilePath, mode, credentials) => {
    return new Promise((resolve) => {
        let cmd = `openvpn3 session-start --config "${profilePath}"`;
        
        // Add flags according to mode
        switch(mode) {
            case 'persist':
                cmd += ' --persist-tun';
                break;
            case 'restart':
                cmd += ' --persist-tun';
                // Will set restart after connect
                break;
            default:
                break;
        }
        
        console.log('Executing:', cmd);
        
        exec(cmd, { timeout: 30000 }, (error, stdout, stderr) => {
            console.log('Connect stdout:', stdout);
            console.log('Connect stderr:', stderr);
            
            if (error) {
                resolve({ success: false, error: stderr || error.message });
                return;
            }
            
            let sessionPath = null;
            stdout.split('\n').forEach(line => {
                if (line.includes('Session path:')) {
                    sessionPath = line.split(':').slice(1).join(':').trim();
                }
            });
            
            // Store session path globally
            if (sessionPath) {
                currentSessionPath = sessionPath;
                console.log('Stored session path:', currentSessionPath);
            }
            
            if (sessionPath && mode === 'restart') {
                setTimeout(() => {
                    exec(`openvpn3 session-manage --session-path "${sessionPath}" --restart`, (err) => {
                        console.log('Auto-restart enabled:', !err);
                    });
                }, 1000);
            }
            
            resolve({ success: true, message: stdout, sessionPath });
            startVPNMonitor();
        });
    });
});

ipcMain.handle('disconnect-vpn', async (event, configPath) => {
    return new Promise((resolve) => {
        // Clear current session path
        currentSessionPath = null;
        
        // Step 1: Find session path from sessions-list
        exec('openvpn3 sessions-list', (listErr, listStdout) => {
            console.log('=== Sessions List for Disconnect ===');
            console.log(listStdout);
            
            let sessionPath = null;
            let foundConfig = false;
            
            // Parse output to find session path corresponding to config
            const lines = listStdout.split('\n');
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();
                
                // Find line with config path
                if (line.includes(configPath)) {
                    foundConfig = true;
                }
                
                // If config found, find session path in following lines
                if (foundConfig && (line.includes('Path:') || line.includes('Session path:'))) {
                    sessionPath = line.split(':').slice(1).join(':').trim();
                    break;
                }
            }
            
            console.log('Found session path:', sessionPath);
            
            // Step 2: Disconnect using session path or config path
            let cmd;
            if (sessionPath) {
                cmd = `openvpn3 session-manage --session-path "${sessionPath}" --disconnect`;
            } else {
                // Fallback: try with config path
                cmd = `openvpn3 session-manage --config "${configPath}" --disconnect`;
            }
            
            console.log('Executing:', cmd);
            
            exec(cmd, (error, stdout, stderr) => {
                console.log('Disconnect stdout:', stdout);
                console.log('Disconnect stderr:', stderr);
                
                // OpenVPN 3 may return error but still disconnect successfully
                if (error && !stderr.includes('No sessions available') && !stderr.includes('not found')) {
                    resolve({ success: false, error: stderr || error.message });
                    return;
                }
                
                if (vpnMonitorInterval) {
                    clearInterval(vpnMonitorInterval);
                    vpnMonitorInterval = null;
                }
                
                resolve({ success: true, message: stdout || 'Disconnected successfully' });
            });
        });
    });
});

ipcMain.handle('get-status', async () => {
    return new Promise((resolve) => {
        exec('openvpn3 sessions-list', (error, stdout, stderr) => {
            if (error && !stdout) {
                resolve({ success: false, error: stderr || error.message, connected: false });
                return;
            }

            const connected = stdout.includes('Configuration name:');
            const sessionInfo = parseSessionInfo(stdout);
            
            resolve({ success: true, connected, info: sessionInfo, raw: stdout });
        });
    });
});

function parseSessionInfo(output) {
    const info = {};
    
    output.split('\n').forEach(line => {
        line = line.trim();
        if (line.includes('Configuration name:')) {
            info.configName = line.split(':').slice(1).join(':').trim();
        } else if (line.includes('Status:')) {
            info.status = line.split(':').slice(1).join(':').trim();
        } else if (line.includes('Session path:')) {
            info.sessionPath = line.split(':').slice(1).join(':').trim();
        }
    });
    
    return info;
}

function startVPNMonitor() {
    if (vpnMonitorInterval) {
        clearInterval(vpnMonitorInterval);
    }
    
    // Start monitoring after a delay to let connection establish
    setTimeout(() => {
        vpnMonitorInterval = setInterval(() => {
            exec('openvpn3 sessions-list', (error, stdout) => {
                if (!error && mainWindow && !mainWindow.isDestroyed()) {
                    // Check if any session exists (not hardcoded to specific profile)
                    const connected = stdout.includes('Configuration name:') && 
                                    stdout.includes('Status: Connection');
                    
                    // Only send update if state changed to avoid UI flickering
                    if (connected !== lastKnownConnectionState) {
                        console.log('VPN state changed:', lastKnownConnectionState, '->', connected);
                        lastKnownConnectionState = connected;
                        mainWindow.webContents.send('vpn-status-update', { connected });
                    }
                    
                    // Check detailed status only if connected
                    if (connected) {
                        // Parse session path
                        let sessionPath = null;
                        stdout.split('\n').forEach(line => {
                            if (line.includes('Path:')) {
                                sessionPath = line.split(':').slice(1).join(':').trim();
                            }
                        });
                        
                        if (sessionPath) {
                            // Check stats to see if there are issues
                            exec(`openvpn3 session-stats --session-path "${sessionPath}"`, (err, stats) => {
                                if (!err && stats) {
                                    // Only log if there are errors
                                    const hasErrors = stats.includes('NETWORK_SEND_ERROR') || 
                                                    stats.includes('KEEPALIVE_TIMEOUT') ||
                                                    stats.includes('TLS Error');
                                    
                                    if (hasErrors) {
                                        console.log('=== Session has errors ===');
                                        console.log(stats);
                                        
                                        if (mainWindow) {
                                            mainWindow.webContents.send('vpn-log', 
                                                'Connection issues detected: ' + stats.split('\n').find(l => l.includes('Error')));
                                        }
                                    }
                                }
                            });
                        }
                    }
                }
            });
        }, 5000);
    }, 2000); // Wait 2 seconds before starting monitor
}

// FIX: Remove native dialog, use HTML file input instead
// This function is kept to not break code, but won't be used
ipcMain.handle('open-file-dialog', async () => {
    // Don't use native dialog anymore to avoid GTK errors
    // Will use HTML file input from renderer
    return { success: false, error: 'Use HTML file input instead' };
});

// Get public IP address with ISP info - Multiple APIs fallback
ipcMain.handle('get-public-ip', async () => {
    return new Promise((resolve) => {
        // Step 1: Get IP from ipify (fast and reliable)
        const req = https.get('https://api.ipify.org?format=json', (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    const ipData = JSON.parse(data);
                    const ip = ipData.ip;
                    console.log('Got IP:', ip);
                    
                    // Step 2: Get ISP info from ip-api.com (free, no key needed) - USE HTTP
                    const req2 = http.get(`http://ip-api.com/json/${ip}`, (res2) => {
                        let data2 = '';
                        res2.on('data', (chunk) => data2 += chunk);
                        res2.on('end', () => {
                            try {
                                const ispData = JSON.parse(data2);
                                console.log('ISP Info:', ispData);
                                resolve({
                                    success: true,
                                    ip: ip,
                                    isp: ispData.isp || ispData.org || 'Unknown ISP',
                                    country: ispData.country || '',
                                    city: ispData.city || ''
                                });
                            } catch (e) {
                                // Fallback: return IP only
                                console.error('Error parsing ISP data:', e);
                                resolve({ success: true, ip, isp: 'Unknown ISP' });
                            }
                        });
                    }).on('error', (err) => {
                        console.error('Error fetching ISP:', err.message);
                        resolve({ success: true, ip, isp: 'Unknown ISP' });
                    });
                    
                    req2.setTimeout(15000);
                    req2.on('timeout', () => {
                        req2.destroy();
                        console.error('ISP request timeout');
                        resolve({ success: true, ip, isp: 'Unknown ISP' });
                    });
                    
                } catch (err) {
                    console.error('Error parsing IP:', err);
                    resolve({ success: false, error: 'Failed to parse IP' });
                }
            });
        }).on('error', (err) => {
            console.error('Error fetching IP:', err.message);
            resolve({ success: false, error: err.message });
        });
        
        req.setTimeout(15000);
        req.on('timeout', () => {
            req.destroy();
            console.error('Timeout fetching IP');
            resolve({ success: false, error: 'Timeout' });
        });
    });
});

// Get VPN statistics (bandwidth, bytes transferred)
ipcMain.handle('get-vpn-stats', async (event, configPath) => {
    return new Promise((resolve) => {
        // Use stored session path instead of config name
        if (!currentSessionPath) {
            resolve({ success: false, error: 'No active session' });
            return;
        }
        
        exec(`openvpn3 session-stats --session-path "${currentSessionPath}"`, (error, stdout, stderr) => {
            if (error) {
                // If session not found, clear current path
                if (stderr && stderr.includes('Could not find')) {
                    currentSessionPath = null;
                }
                resolve({ success: false, error: stderr || error.message });
                return;
            }
            
            try {
                // Parse stats from output
                const stats = {};
                const lines = stdout.split('\n');
                
                lines.forEach(line => {
                    const match = line.match(/^\s*(\w+)\.+(\d+)/);
                    if (match) {
                        stats[match[1]] = parseInt(match[2]);
                    }
                });
                
                console.log('Parsed stats:', stats);
                
                resolve({
                    success: true,
                    stats: stats  // Return raw stats with BYTES_IN, BYTES_OUT format
                });
            } catch (err) {
                console.error('Error parsing stats:', err);
                resolve({ success: false, error: 'Failed to parse stats' });
            }
        });
    });
});

// Add this handler at the end of file, before module.exports
ipcMain.handle('get-session-log', async (event, sessionPath) => {
    return new Promise((resolve) => {
        if (!sessionPath) {
            // Get log of active session
            exec('openvpn3 sessions-list', (err, stdout) => {
                if (err) {
                    resolve({ success: false, error: err.message });
                    return;
                }
                
                // Parse session path from sessions-list
                let activePath = null;
                stdout.split('\n').forEach(line => {
                    if (line.includes('Path:') || line.includes('path:')) {
                        activePath = line.split(':').slice(1).join(':').trim();
                    }
                });
                
                if (activePath) {
                    exec(`openvpn3 log --session-path "${activePath}"`, (logErr, logOut) => {
                        resolve({ success: true, log: logOut || logErr?.message || '' });
                    });
                } else {
                    resolve({ success: false, error: 'No active session' });
                }
            });
        } else {
            exec(`openvpn3 log --session-path "${sessionPath}"`, (err, stdout) => {
                resolve({ success: true, log: stdout || err?.message || '' });
            });
        }
    });
});