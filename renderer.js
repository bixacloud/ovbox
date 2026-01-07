// State
let profiles = [];
let selectedProfile = null;
let isConnected = false;
let currentSessionPath = null;
let currentPublicIP = null;
let currentIPInfo = null;
let currentStats = { bytesIn: 0, bytesOut: 0 };
let previousStats = { bytesIn: 0, bytesOut: 0 };
let statsInterval = null;
let profilesListHandlerAttached = false;
let authCallback = null; // Callback để trả credentials sau khi nhập

// DOM Elements
const profilesList = document.getElementById('profilesList');
const importBtn = document.getElementById('importBtn');
const refreshBtn = document.getElementById('refreshBtn');
const connectBtn = document.getElementById('connectBtn');
const disconnectBtn = document.getElementById('disconnectBtn');
const clearLogBtn = document.getElementById('clearLogBtn');
const logContent = document.getElementById('logContent');
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const connectionInfo = document.getElementById('connectionInfo');
const languageSelect = document.getElementById('languageSelect');

// Initialize
init();

async function init() {
    try {
        // Load profiles first
        await loadProfiles();
        
        // Fetch IP info (will work even when disconnected) - WAIT for it to complete
        console.log('Fetching public IP...');
        await fetchPublicIP();
        console.log('IP fetch completed, currentIPInfo:', currentIPInfo);
        
        // Check VPN connection status
        await checkStatus();
        
        // Setup event listeners
        setupEventListeners();
        setupVPNMonitor();
        
        // Set saved language
        const savedLang = getCurrentLanguage();
        languageSelect.value = savedLang;
        updateUILanguage();
        
        console.log('App initialized successfully');
    } catch (error) {
        console.error('Init error:', error);
        log(`Initialization error: ${error.message}`, 'error');
    }
}

function setupEventListeners() {
    // Language change
    languageSelect.addEventListener('change', (e) => {
        setLanguage(e.target.value);
        log(`Language changed to: ${e.target.value}`, 'info');
    });
    
    // FIX: Use handleImportProfile for proper auth flow
    const fileInput = document.getElementById('fileInput');
    fileInput.addEventListener('change', async (e) => {
        if (e.target.files.length > 0) {
            const filePath = e.target.files[0].path;
            
            // Call the full import handler with auth check
            await handleImportProfileFromPath(filePath);
            
            e.target.value = ''; // Reset input
        }
    });
    
    refreshBtn.addEventListener('click', loadProfiles);
    connectBtn.addEventListener('click', handleConnect);
    disconnectBtn.addEventListener('click', handleDisconnect);
    clearLogBtn.addEventListener('click', clearLog);
}

function setupVPNMonitor() {
    window.electronAPI.onVPNStatusUpdate((data) => {
        if (data.connected !== isConnected) {
            checkStatus();
        }
    });
    
    // Nhận log từ VPN session
    window.electronAPI.onVPNLog((logData) => {
        log('=== VPN Session Log ===', 'info');
        logData.split('\n').forEach(line => {
            if (line.trim()) {
                log(line, 'info');
            }
        });
    });
    
    // Handle disconnect request from tray
    window.electronAPI.onTrayDisconnectRequest(() => {
        handleDisconnect();
    });
    
    // Handle show about dialog from menu
    window.electronAPI.onShowAboutDialog(() => {
        showAboutDialog();
    });
    
    // Handle import trigger from menu
    window.electronAPI.onTriggerImport(() => {
        document.getElementById('fileInput').click();
    });
}

// Load profiles
async function loadProfiles() {
    try {
        console.log('=== loadProfiles() called ===');
        log('Loading profiles...', 'info');
        
        console.log('Calling window.electronAPI.getProfiles()...');
        const result = await window.electronAPI.getProfiles();
        console.log('getProfiles result:', result);
        
        if (result.success) {
            profiles = result.profiles || [];
            console.log('Loaded profiles:', profiles);
            console.log('Number of profiles:', profiles.length);
            renderProfiles();
            log(`Loaded ${profiles.length} profile(s)`, 'success');
        } else {
            console.log('getProfiles failed:', result.error);
            profiles = [];
            renderProfiles();
            log(`Error loading profiles: ${result.error}`, 'error');
        }
    } catch (error) {
        console.error('loadProfiles error:', error);
        profiles = [];
        renderProfiles();
        log(`Failed to load profiles: ${error.message}`, 'error');
    }
}

// Render profiles
function renderProfiles() {
    console.log('=== renderProfiles() called ===');
    console.log('profiles array:', profiles);
    console.log('profiles.length:', profiles.length);
    console.log('profilesList element:', profilesList);
    
    if (!profilesList) {
        console.error('ERROR: profilesList element not found!');
        return;
    }
    
    if (profiles.length === 0) {
        console.log('No profiles, showing empty state');
        profilesList.innerHTML = `
            <div class="empty-state">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <polyline points="14 2 14 8 20 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <p>No profiles imported yet</p>
                <p class="hint">Click "Import Profile" to get started</p>
            </div>
        `;
        return;
    }

    console.log('Rendering', profiles.length, 'profiles');
    const html = profiles.map((profile, index) => {
        console.log(`Profile ${index}:`, profile);
        return `
        <div class="profile-item" data-index="${index}">
            <div class="profile-actions">
                <button class="btn btn-danger btn-small delete-btn" data-dbuspath="${escapeHtml(profile.dbusPath)}" title="Delete profile">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </div>
            <div class="profile-info">
                <h3 title="${escapeHtml(profile.name || 'Unnamed Profile')}">${escapeHtml(profile.name || 'Unnamed Profile')}</h3>
                <p title="${escapeHtml(profile.path)}">${escapeHtml(profile.path.split('/').slice(-2).join('/'))}</p>
            </div>
        </div>
    `}).join('');
    
    console.log('Generated HTML length:', html.length);
    
    // Set new HTML (this automatically removes old event listeners from child elements)
    profilesList.innerHTML = html;
    console.log('HTML set, profilesList.innerHTML length:', profilesList.innerHTML.length);

    // Use event delegation - attach ONE listener to parent instead of many listeners to children
    if (!profilesListHandlerAttached) {
        profilesList.addEventListener('click', (e) => {
            // Prevent default and stop propagation
            e.preventDefault();
            e.stopPropagation();
            
            // Handle delete button click
            const deleteBtn = e.target.closest('.delete-btn');
            if (deleteBtn) {
                const dbusPath = deleteBtn.dataset.dbuspath;
                console.log('Delete button clicked, dbusPath:', dbusPath);
                if (dbusPath) {
                    handleDeleteProfile(dbusPath);
                }
                return;
            }
            
            // Handle profile item click
            const profileItem = e.target.closest('.profile-item');
            if (profileItem && !e.target.closest('.delete-btn')) {
                const index = parseInt(profileItem.dataset.index);
                console.log('Profile item clicked, index:', index);
                if (!isNaN(index)) {
                    selectProfile(index);
                }
            }
        });
        profilesListHandlerAttached = true;
        console.log('Event delegation handler attached to profilesList');
    } else {
        console.log('Event delegation handler already attached, skipping');
    }
}

// Select profile
function selectProfile(index) {
    selectedProfile = profiles[index];
    
    document.querySelectorAll('.profile-item').forEach((item, i) => {
        item.classList.toggle('selected', i === index);
    });

    connectionInfo.innerHTML = `
        <h3>${escapeHtml(selectedProfile.name)}</h3>
        <p>Ready to connect</p>
    `;

    connectBtn.disabled = isConnected;
    
    log(`Selected profile: ${selectedProfile.name}`, 'info');
}

// Import profile from file path (called from file input or menu)
async function handleImportProfileFromPath(filePath) {
    log(`Importing profile: ${filePath}`, 'info');
    
    // Check if auth is required by calling main process
    console.log('Checking if auth is required for:', filePath);
    const checkResult = await window.electronAPI.checkAuthRequired(filePath);
    console.log('Auth check result:', checkResult);
    
    // If requires auth, prompt for credentials
    let credentials = null;
    if (checkResult && checkResult.requiresAuth) {
        log('This profile requires authentication', 'info');
        console.log('Showing auth dialog...');
        credentials = await showAuthDialog();
        console.log('Auth dialog returned:', credentials ? 'credentials provided' : 'cancelled');
        if (!credentials) {
            log('Import cancelled - credentials required', 'info');
            return;
        }
    } else {
        console.log('Profile does not require auth or check failed');
    }

    const result = await window.electronAPI.importProfile(filePath, credentials);

    if (result.success) {
        log('Profile imported successfully', 'success');
        if (credentials) {
            log('Credentials saved for automatic connection', 'success');
        }
        await loadProfiles();
    } else {
        log(`Import failed: ${result.error}`, 'error');
    }
}

// Import profile (legacy - for menu)
async function handleImportProfile() {
    const fileResult = await window.electronAPI.openFileDialog();
    
    if (!fileResult.success) return;

    await handleImportProfileFromPath(fileResult.filePath);
}

// Delete profile
async function handleDeleteProfile(dbusPath) {
    // Tìm profile để lấy name
    const profile = profiles.find(p => p.dbusPath === dbusPath);
    const profileName = profile ? profile.name : 'Unknown';
    
    if (!confirm(`${t('deleteProfile')}: ${profileName}?`)) return;

    log(t('deletingProfile'), 'info');

    try {
        const result = await window.electronAPI.deleteProfile(dbusPath);

        if (result.success) {
            log(t('deleteSuccess').replace('{name}', profileName), 'success');
            
            // Clear selection if deleted profile was selected
            if (selectedProfile && selectedProfile.dbusPath === dbusPath) {
                selectedProfile = null;
                connectionInfo.innerHTML = `<p>${t('selectProfile')}</p>`;
            }
            
            // Reload profiles
            await loadProfiles();
        } else {
            log(t('deleteFailed').replace('{error}', result.error), 'error');
        }
    } catch (error) {
        log(t('deleteFailed').replace('{error}', error.message), 'error');
    }
}

// Connect VPN
async function handleConnect() {
    if (!selectedProfile) {
        log('No profile selected', 'error');
        return;
    }

    const configPath = selectedProfile.fullPath || selectedProfile.path;
    const mode = document.getElementById('connectMode')?.value || 'persist';
    
    log(`Connecting to ${selectedProfile.name} (${mode} mode)...`, 'info');
    connectBtn.disabled = true;

    // No need to prompt for credentials - they're in the pass file
    const result = await window.electronAPI.connectVPN(configPath, mode, null);

    if (result.success) {
        log('Connected successfully!', 'success');
        currentSessionPath = result.sessionPath;
        isConnected = true;
        updateConnectionUI(true);
        
        // Show connecting state
        log('Fetching VPN IP address...', 'info');
        
        // Wait a bit for VPN to establish
        await new Promise(resolve => setTimeout(resolve, 4000));
        
        // Fetch public IP to show VPN IP (don't update UI to avoid flickering)
        await fetchPublicIP(false);
        
        // Now update UI with new IP info
        updateConnectionUI(true);
        
        // Start bandwidth monitoring
        startBandwidthMonitoring();
        
        startLogMonitoring();
    } else {
        log(`Connection failed: ${result.error}`, 'error');
        
        // Check if it's an auth error
        if (result.error && (result.error.includes('AUTH_FAILED') || result.error.includes('authentication'))) {
            log('Authentication failed. Please re-enter credentials.', 'error');
            // TODO: Implement re-authentication flow
        }
        
        connectBtn.disabled = false;
    }
}

// Disconnect VPN
async function handleDisconnect() {
    if (!selectedProfile) return;

    // Dùng fullPath hoặc path - QUAN TRỌNG!
    const configPath = selectedProfile.fullPath || selectedProfile.path;
    
    log(`Disconnecting from ${selectedProfile.name}...`, 'info');
    disconnectBtn.disabled = true;

    const result = await window.electronAPI.disconnectVPN(configPath);

    if (result.success) {
        log('Disconnected successfully', 'success');
        isConnected = false;
        
        // Stop bandwidth monitoring
        stopBandwidthMonitoring();
        
        // Fetch IP again to show original IP after disconnecting
        await fetchPublicIP();
        
        updateConnectionUI(false);
    } else {
        log(`Disconnect failed: ${result.error}`, 'error');
        disconnectBtn.disabled = false;
    }
}

// Check status
async function checkStatus() {
    const result = await window.electronAPI.getStatus();

    if (result.success) {
        isConnected = result.connected;
        console.log('checkStatus: isConnected =', isConnected, 'currentIPInfo:', currentIPInfo);
        // Only update UI - don't fetch IP here since init() already did it
        updateConnectionUI(result.connected);
    }
}

// Update connection UI
function updateConnectionUI(connected) {
    isConnected = connected;
    console.log('updateConnectionUI called, connected:', connected, 'currentIPInfo:', currentIPInfo); // Debug

    // Always show IP/ISP info if available (even when disconnected)
    let ipDisplay = '';
    if (currentIPInfo && currentIPInfo.ip) {
        ipDisplay = `
            <div class="ip-display">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="opacity: 0.7;">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" stroke-width="2"/>
                </svg>
                <span>${escapeHtml(currentIPInfo.ip)}</span>
            </div>
            <div class="isp-info">
                <div class="isp-info-item">
                    <strong>${t('isp')}:</strong>
                    <span>${escapeHtml(currentIPInfo.isp || 'Unknown')}</span>
                </div>
                ${currentIPInfo.country ? `
                <div class="isp-info-item">
                    <strong>Location:</strong>
                    <span>${escapeHtml(currentIPInfo.city || '')} ${escapeHtml(currentIPInfo.country || '')}</span>
                </div>` : ''}
            </div>
        `;
    }

    if (connected) {
        statusDot.classList.add('connected');
        statusText.textContent = t('connected');
        connectBtn.disabled = true;
        disconnectBtn.disabled = false;
        
        // Calculate bandwidth
        const downloadSpeed = formatBytes(currentStats.downloadSpeed || 0) + '/s';
        const uploadSpeed = formatBytes(currentStats.uploadSpeed || 0) + '/s';
        
        // Add bandwidth info to IP display
        const bandwidthHTML = `
            <div class="bandwidth-info">
                <div class="bandwidth-item download">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M12 5v14M19 12l-7 7-7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span id="downloadSpeed">${downloadSpeed}</span>
                </div>
                <div class="bandwidth-item upload">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span id="uploadSpeed">${uploadSpeed}</span>
                </div>
            </div>
        `;
        
        connectionInfo.innerHTML = `
            <h3>${selectedProfile ? escapeHtml(selectedProfile.name) : 'Connected'}</h3>
            <p style="color: var(--success); margin-bottom: 0.5rem;">● ${t('activeConnection')}</p>
            ${ipDisplay}
            ${ipDisplay ? bandwidthHTML : ''}
        `;
    } else {
        statusDot.classList.remove('connected');
        statusText.textContent = t('disconnected');
        connectBtn.disabled = !selectedProfile;
        disconnectBtn.disabled = true;
        
        // Show IP info even when disconnected
        let disconnectedHTML = '';
        
        if (selectedProfile) {
            disconnectedHTML = `
                <h3>${escapeHtml(selectedProfile.name)}</h3>
                <p style="margin-bottom: 0.75rem;">${t('readyToConnect')}</p>
            `;
        }
        
        // Always show IP if available
        if (ipDisplay) {
            disconnectedHTML += ipDisplay;
        } else if (!selectedProfile) {
            disconnectedHTML = `<p>${t('selectProfile')}</p>`;
        }
        
        connectionInfo.innerHTML = disconnectedHTML;
    }
    
    // Update tray tooltip
    updateTrayInfo();
}

// Update tray icon tooltip with VPN info
async function updateTrayInfo() {
    const info = {
        connected: isConnected,
        ip: currentIPInfo?.ip || currentPublicIP || '',
        isp: currentIPInfo?.isp || '',
        download: formatBytes(currentStats.downloadSpeed || 0) + '/s',
        upload: formatBytes(currentStats.uploadSpeed || 0) + '/s'
    };
    
    try {
        await window.electronAPI.updateTrayInfo(info);
    } catch (error) {
        console.error('Failed to update tray info:', error);
    }
}

// Logging
function log(message, type = 'info') {
    const time = new Date().toLocaleTimeString();
    const entry = document.createElement('div');
    entry.className = `log-entry ${type}`;
    entry.innerHTML = `
        <span class="log-time">${time}</span>
        <span class="log-message">${escapeHtml(message)}</span>
    `;
    
    logContent.appendChild(entry);
    logContent.scrollTop = logContent.scrollHeight;
}

function clearLog() {
    logContent.innerHTML = '';
    log('Log cleared', 'info');
}

// Utility
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Thêm hàm monitor log
let logMonitorInterval = null;

function startLogMonitoring() {
    if (logMonitorInterval) {
        clearInterval(logMonitorInterval);
    }
    
    logMonitorInterval = setInterval(async () => {
        if (!isConnected) {
            clearInterval(logMonitorInterval);
            logMonitorInterval = null;
            return;
        }
        
        const logResult = await window.electronAPI.getSessionLog(currentSessionPath);
        if (logResult.success && logResult.log) {
            // Chỉ log những dòng mới hoặc quan trọng
            const lines = logResult.log.split('\n');
            const importantLines = lines.filter(line => 
                line.includes('ERROR') || 
                line.includes('WARNING') || 
                line.includes('disconnect') ||
                line.includes('Reconnect')
            );
            
            importantLines.forEach(line => {
                if (line.trim()) {
                    log(line, 'warning');
                }
            });
        }
    }, 3000);
}

// Fetch public IP
async function fetchPublicIP(updateUI = true) {
    console.log('=== fetchPublicIP() START, updateUI =', updateUI, '===');
    log(t('fetchingIPInfo'), 'info');
    
    try {
        console.log('Calling window.electronAPI.getPublicIP()...');
        const result = await window.electronAPI.getPublicIP();
        console.log('getPublicIP() returned:', result);
        
        if (result.success && result.ip) {
            currentPublicIP = result.ip;
            currentIPInfo = result;
            console.log('SUCCESS: Set currentIPInfo to:', currentIPInfo);
            log(t('ipFetched').replace('{ip}', result.ip), 'success');
            if (result.isp) {
                log(`${t('isp')}: ${result.isp}`, 'info');
            }
        } else {
            console.log('FAILED: result.success =', result.success, 'result.ip =', result.ip);
            currentPublicIP = null;
            currentIPInfo = null;
            log(t('ipFetchFailed'), 'warning');
        }
    } catch (error) {
        console.error('EXCEPTION in fetchPublicIP:', error);
        currentPublicIP = null;
        currentIPInfo = null;
        log(`IP fetch error: ${error.message}`, 'error');
    }
    
    console.log('=== fetchPublicIP() END, currentIPInfo:', currentIPInfo, '===');
    // Only update UI if requested (avoid unnecessary updates during connection)
    if (updateUI) {
        updateConnectionUI(isConnected);
    }
}

// Format bytes to human readable
function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

// Start bandwidth monitoring
let statsErrorCount = 0;
const MAX_STATS_ERRORS = 3;

async function startBandwidthMonitoring() {
    if (statsInterval) {
        clearInterval(statsInterval);
    }
    
    if (!selectedProfile) return;
    
    const configPath = selectedProfile.fullPath || selectedProfile.path;
    
    // Reset stats and error counter
    previousStats = { bytesIn: 0, bytesOut: 0 };
    currentStats = { bytesIn: 0, bytesOut: 0, downloadSpeed: 0, uploadSpeed: 0 };
    statsErrorCount = 0;
    
    // Initial fetch
    await updateBandwidthStats(configPath);
    
    // Update every 2 seconds
    statsInterval = setInterval(async () => {
        const result = await updateBandwidthStats(configPath);
        if (!result) {
            statsErrorCount++;
            if (statsErrorCount >= MAX_STATS_ERRORS) {
                console.log('Too many stats errors, stopping monitoring');
                stopBandwidthMonitoring();
            }
        } else {
            statsErrorCount = 0; // Reset on success
        }
    }, 2000);
}

// Stop bandwidth monitoring
function stopBandwidthMonitoring() {
    if (statsInterval) {
        clearInterval(statsInterval);
        statsInterval = null;
    }
    currentStats = { bytesIn: 0, bytesOut: 0, downloadSpeed: 0, uploadSpeed: 0 };
    previousStats = { bytesIn: 0, bytesOut: 0 };
}

// Update bandwidth stats
async function updateBandwidthStats(configPath) {
    try {
        const result = await window.electronAPI.getVPNStats(configPath);
        console.log('VPN Stats result:', result); // Debug
        
        if (result.success && result.stats) {
            statsErrorCount = 0; // Reset error count on success
            const stats = result.stats;
            
            console.log('Current stats:', stats); // Debug
            console.log('Previous stats:', previousStats); // Debug
            
            // Calculate speeds (bytes per 2 seconds)
            if (previousStats.bytesIn > 0) {
                const downloadDiff = (stats.BYTES_IN || stats.bytesIn || 0) - previousStats.bytesIn;
                const uploadDiff = (stats.BYTES_OUT || stats.bytesOut || 0) - previousStats.bytesOut;
                
                console.log('Download diff:', downloadDiff, 'Upload diff:', uploadDiff); // Debug
                
                // Speed = bytes per 2 seconds / 2 = bytes per second
                currentStats.downloadSpeed = Math.max(0, downloadDiff / 2);
                currentStats.uploadSpeed = Math.max(0, uploadDiff / 2);
            }
            
            // Update previous stats
            previousStats.bytesIn = stats.BYTES_IN || stats.bytesIn || 0;
            previousStats.bytesOut = stats.BYTES_OUT || stats.bytesOut || 0;
            
            currentStats.bytesIn = stats.BYTES_IN || stats.bytesIn || 0;
            currentStats.bytesOut = stats.BYTES_OUT || stats.bytesOut || 0;
            
            console.log('Updated currentStats:', currentStats); // Debug
            
            // Update UI if connected
            if (isConnected) {
                updateBandwidthDisplay();
            }
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error updating bandwidth stats:', error);
        return false;
    }
}

// Update bandwidth display in UI
function updateBandwidthDisplay() {
    const downloadSpeedEl = document.getElementById('downloadSpeed');
    const uploadSpeedEl = document.getElementById('uploadSpeed');
    
    if (downloadSpeedEl && uploadSpeedEl) {
        downloadSpeedEl.textContent = formatBytes(currentStats.downloadSpeed || 0) + '/s';
        uploadSpeedEl.textContent = formatBytes(currentStats.uploadSpeed || 0) + '/s';
    }
    
    // Also update tray tooltip
    updateTrayInfo();
}

// About Dialog functions
function showAboutDialog() {
    const dialog = document.getElementById('aboutDialog');
    if (dialog) {
        dialog.style.display = 'flex';
        updateUILanguage(); // Update translations in dialog
    }
}

function closeAboutDialog() {
    const dialog = document.getElementById('aboutDialog');
    if (dialog) {
        dialog.style.display = 'none';
    }
}

function openExternal(event, url) {
    event.preventDefault();
    // Use electron shell to open external links
    if (typeof require !== 'undefined') {
        const { shell } = require('electron');
        shell.openExternal(url);
    } else {
        window.open(url, '_blank');
    }
}

// Auto language detection from IP
async function autoDetectLanguage() {
    try {
        const result = await window.electronAPI.getPublicIP();
        console.log('Auto-detect language from IP:', result);
        
        if (result.success && (result.country || result.countryCode)) {
            const detectedLang = detectLanguageFromCountry(result.country, result.countryCode);
            console.log('Detected language:', detectedLang);
            
            if (detectedLang && detectedLang !== 'en') {
                setLanguage(detectedLang);
                languageSelect.value = detectedLang;
                log(`Language auto-detected: ${detectedLang} (${result.country || result.countryCode})`, 'info');
                updateUILanguage();
            }
        }
    } catch (error) {
        console.error('Failed to auto-detect language:', error);
    }
}

function detectLanguageFromCountry(country, countryCode) {
    const countryMap = {
        'VN': 'vi', 'Vietnam': 'vi',
        'CN': 'zh', 'China': 'zh',
        'KR': 'ko', 'Korea': 'ko', 'South Korea': 'ko',
        'JP': 'ja', 'Japan': 'ja',
        'FR': 'fr', 'France': 'fr',
        'DE': 'de', 'Germany': 'de',
        'TH': 'th', 'Thailand': 'th',
        'ID': 'id', 'Indonesia': 'id',
        'MY': 'ms', 'Malaysia': 'ms',
        'RU': 'ru', 'Russia': 'ru',
        'PH': 'tl', 'Philippines': 'tl',
        'SG': 'en', 'Singapore': 'en',
        'US': 'en', 'United States': 'en',
        'GB': 'en', 'United Kingdom': 'en'
    };
    return countryMap[countryCode] || countryMap[country] || 'en';
}

// Update init function to add auto-detection
const originalInit = init;
async function init() {
    await loadProfiles();
    
    // Fetch IP info first (needed for UI and language detection)
    console.log('Fetching public IP...');
    await fetchPublicIP();
    console.log('IP fetch completed, currentIPInfo:', currentIPInfo);
    
    await checkStatus();
    
    // Auto-detect language if not set or is default
    const savedLang = getCurrentLanguage();
    if (!savedLang || savedLang === 'en') {
        await autoDetectLanguage();
    } else {
        languageSelect.value = savedLang;
    }
    
    setupEventListeners();
    setupVPNMonitor();
    updateUILanguage();
}

console.log('Dialog and auto-detection functions loaded');

// Auth Dialog functions
function showAuthDialog() {
    return new Promise((resolve) => {
        const dialog = document.getElementById('authDialog');
        const form = document.getElementById('authForm');
        const usernameInput = document.getElementById('authUsername');
        const passwordInput = document.getElementById('authPassword');
        
        // Clear previous values
        usernameInput.value = '';
        passwordInput.value = '';
        
        // Show dialog
        dialog.style.display = 'flex';
        usernameInput.focus();
        
        // Store callback (will be cleared after use)
        authCallback = resolve;
        
        // Handle form submit
        const submitHandler = (e) => {
            e.preventDefault();
            const username = usernameInput.value.trim();
            const password = passwordInput.value;
            
            console.log('Auth form submitted, username:', username, 'password:', password ? '***' : 'empty');
            
            if (username && password) {
                // Hide dialog first
                dialog.style.display = 'none';
                
                // Resolve with credentials
                const callback = authCallback;
                authCallback = null; // Clear callback to prevent double call
                callback({ username, password });
                console.log('Credentials provided');
            } else {
                console.log('Username or password missing');
            }
        };
        
        // Remove old listener if exists
        form.removeEventListener('submit', submitHandler);
        form.addEventListener('submit', submitHandler);
    });
}

function closeAuthDialog() {
    const dialog = document.getElementById('authDialog');
    dialog.style.display = 'none';
    
    console.log('Auth dialog closed, callback exists:', !!authCallback);
    
    // If callback exists and hasn't been called, resolve with null (cancelled)
    if (authCallback) {
        const callback = authCallback;
        authCallback = null;
        callback(null);
        console.log('Auth cancelled');
    }
}

console.log('Auth dialog functions loaded');
