// Internationalization (i18n) - Multi-language support
const translations = {
    en: {
        appTitle: 'OVBox - OpenVPN 3 Manager',
        menuFile: 'File', menuEdit: 'Edit', menuView: 'View', menuHelp: 'Help',
        aboutApp: 'About OVBox', website: 'Website', github: 'GitHub Repository',
        documentation: 'Documentation', reportIssue: 'Report Issue', toggleDevTools: 'Toggle Developer Tools',
        quit: 'Quit', undo: 'Undo', redo: 'Redo', cut: 'Cut', copy: 'Copy', paste: 'Paste',
        selectAll: 'Select All', reload: 'Reload', forceReload: 'Force Reload',
        resetZoom: 'Reset Zoom', zoomIn: 'Zoom In', zoomOut: 'Zoom Out', toggleFullscreen: 'Toggle Fullscreen',
        // Status
        connected: 'Connected',
        disconnected: 'Disconnected',
        // Header
        vpnProfiles: 'VPN Profiles',
        refresh: 'Refresh',
        importProfile: 'Import Profile',
        deleteProfile: 'Delete Profile',
        // Connection Control
        connectionControl: 'Connection Control',
        selectProfile: 'Select a profile to connect',
        readyToConnect: 'Ready to connect',
        connectionMode: 'Connection Mode',
        standardMode: 'Standard Mode',
        stableMode: 'Stable Mode (Recommended)',
        autoReconnect: 'Auto-Reconnect Mode',
        authRequired: 'Authentication Required', username: 'Username', password: 'Password', cancel: 'Cancel',
        connect: 'Connect',
        disconnect: 'Disconnect',
        activeConnection: 'Active connection',
        // IP Info
        publicIP: 'Public IP',
        isp: 'ISP',
        fetchingIP: 'Fetching IP...',
        // Log
        activityLog: 'Activity Log',
        clear: 'Clear',
        logCleared: 'Log cleared',
        // Messages
        noProfilesYet: 'No profiles imported yet',
        clickImport: 'Click "Import Profile" to get started',
        loadingProfiles: 'Loading profiles...',
        loadedProfiles: 'Loaded {count} profile(s)',
        selectedProfile: 'Selected profile: {name}',
        importingProfile: 'Importing profile: {name}',
        importSuccess: 'Profile imported successfully',
        importFailed: 'Import failed: {error}',
        deletingProfile: 'Deleting profile...',
        deleteSuccess: 'Profile deleted: {name}',
        deleteFailed: 'Delete failed: {error}',
        connecting: 'Connecting to {name} ({mode} mode)...',
        connectSuccess: 'Connected successfully!',
        connectFailed: 'Connection failed: {error}',
        disconnecting: 'Disconnecting from {name}...',
        disconnectSuccess: 'Disconnected successfully',
        disconnectFailed: 'Disconnect failed: {error}',
        fetchingIPInfo: 'Fetching public IP...',
        ipFetched: 'Public IP: {ip}',
        ipFetchFailed: 'Could not fetch public IP',
        noProfileSelected: 'No profile selected'
    },
    vi: {
        appTitle: 'OVBox - Quản lý OpenVPN 3',
        menuFile: 'Tệp', menuEdit: 'Chỉnh sửa', menuView: 'Xem', menuHelp: 'Trợ giúp',
        aboutApp: 'Về OVBox', website: 'Trang web', github: 'Kho GitHub',
        documentation: 'Tài liệu', reportIssue: 'Báo lỗi', toggleDevTools: 'Công cụ phát triển',
        quit: 'Thoát', undo: 'Hoàn tác', redo: 'Làm lại', cut: 'Cắt', copy: 'Sao chép', paste: 'Dán',
        selectAll: 'Chọn tất cả', reload: 'Tải lại', forceReload: 'Tải lại mạnh',
        resetZoom: 'Đặt lại zoom', zoomIn: 'Phóng to', zoomOut: 'Thu nhỏ', toggleFullscreen: 'Toàn màn hình',
        connected: 'Đã kết nối',
        disconnected: 'Ngắt kết nối',
        vpnProfiles: 'Cấu hình VPN',
        refresh: 'Làm mới',
        importProfile: 'Nhập cấu hình',
        deleteProfile: 'Xóa hồ sơ',
        connectionControl: 'Điều khiển kết nối',
        selectProfile: 'Chọn cấu hình để kết nối',
        readyToConnect: 'Sẵn sàng kết nối',
        connectionMode: 'Chế độ kết nối',
        standardMode: 'Chế độ tiêu chuẩn',
        stableMode: 'Chế độ ổn định (Khuyến nghị)',
        autoReconnect: 'Tự động kết nối lại',
        authRequired: 'Yêu cầu xác thực', username: 'Tên đăng nhập', password: 'Mật khẩu', cancel: 'Hủy',
        connect: 'Kết nối',
        disconnect: 'Ngắt kết nối',
        activeConnection: 'Kết nối đang hoạt động',
        publicIP: 'IP công khai',
        isp: 'Nhà mạng',
        fetchingIP: 'Đang lấy IP...',
        activityLog: 'Nhật ký hoạt động',
        clear: 'Xóa',
        logCleared: 'Đã xóa nhật ký',
        noProfilesYet: 'Chưa có cấu hình nào',
        clickImport: 'Nhấn "Nhập cấu hình" để bắt đầu',
        loadingProfiles: 'Đang tải hồ sơ...',
        loadedProfiles: 'Đã tải {count} hồ sơ',
        selectedProfile: 'Đã chọn hồ sơ: {name}',
        importingProfile: 'Đang nhập cấu hình: {name}',
        importSuccess: 'Nhập cấu hình thành công',
        importFailed: 'Nhập thất bại: {error}',
        deletingProfile: 'Đang xóa cấu hình...',
        deleteSuccess: 'Đã xóa cấu hình: {name}',
        deleteFailed: 'Xóa thất bại: {error}',
        connecting: 'Đang kết nối tới {name} (chế độ {mode})...',
        connectSuccess: 'Kết nối thành công!',
        connectFailed: 'Kết nối thất bại: {error}',
        disconnecting: 'Đang ngắt kết nối khỏi {name}...',
        disconnectSuccess: 'Ngắt kết nối thành công',
        disconnectFailed: 'Ngắt kết nối thất bại: {error}',
        fetchingIPInfo: 'Đang lấy IP công khai...',
        ipFetched: 'IP công khai: {ip}',
        ipFetchFailed: 'Không thể lấy IP công khai',
        noProfileSelected: 'Chưa chọn cấu hình'
    },
    zh: {
        appTitle: 'OVBox - OpenVPN 3 管理器',
        menuFile: '文件', menuEdit: '编辑', menuView: '查看', menuHelp: '帮助',
        aboutApp: '关于 OVBox', website: '网站', github: 'GitHub 仓库',
        documentation: '文档', reportIssue: '报告问题', toggleDevTools: '开发者工具',
        quit: '退出', undo: '撤销', redo: '重做', cut: '剪切', copy: '复制', paste: '粘贴',
        selectAll: '全选', reload: '重新加载', forceReload: '强制重新加载',
        resetZoom: '重置缩放', zoomIn: '放大', zoomOut: '缩小', toggleFullscreen: '全屏',
        connected: '已连接',
        disconnected: '未连接',
        vpnProfiles: 'VPN 配置文件',
        refresh: '刷新',
        importProfile: '导入配置',
        deleteProfile: '删除配置',
        connectionControl: '连接控制',
        selectProfile: '选择要连接的配置文件',
        readyToConnect: '准备连接',
        connectionMode: '连接模式',
        standardMode: '标准模式',
        stableMode: '稳定模式（推荐）',
        autoReconnect: '自动重连模式',
        authRequired: '需要身份验证', username: '用户名', password: '密码', cancel: '取消',
        connect: '连接',
        disconnect: '断开',
        activeConnection: '活动连接',
        publicIP: '公共IP',
        isp: '网络运营商',
        fetchingIP: '正在获取IP...',
        activityLog: '活动日志',
        clear: '清除',
        logCleared: '日志已清除',
        noProfilesYet: '还没有导入配置文件',
        clickImport: '点击"导入配置"开始',
        loadingProfiles: '正在加载配置文件...',
        loadedProfiles: '已加载 {count} 个配置文件',
        selectedProfile: '已选择配置: {name}',
        importingProfile: '正在导入配置: {name}',
        importSuccess: '配置导入成功',
        importFailed: '导入失败: {error}',
        deletingProfile: '正在删除配置...',
        deleteSuccess: '已删除配置: {name}',
        deleteFailed: '删除失败: {error}',
        connecting: '正在连接到 {name}（{mode} 模式）...',
        connectSuccess: '连接成功！',
        connectFailed: '连接失败: {error}',
        disconnecting: '正在断开 {name}...',
        disconnectSuccess: '断开连接成功',
        disconnectFailed: '断开连接失败: {error}',
        fetchingIPInfo: '正在获取公共IP...',
        ipFetched: '公共IP: {ip}',
        ipFetchFailed: '无法获取公共IP',
        noProfileSelected: '未选择配置文件'
    },
    ko: {
        appTitle: 'OVBox - OpenVPN 3 관리자',
        menuFile: '파일', menuEdit: '편집', menuView: '보기', menuHelp: '도움말',
        aboutApp: 'OVBox 정보', website: '웹사이트', github: 'GitHub 저장소',
        documentation: '문서', reportIssue: '문제 보고', toggleDevTools: '개발자 도구',
        quit: '종료', undo: '실행 취소', redo: '다시 실행', cut: '잘라내기', copy: '복사', paste: '붙여넣기',
        selectAll: '모두 선택', reload: '새로고침', forceReload: '강제 새로고침',
        resetZoom: '확대/축소 재설정', zoomIn: '확대', zoomOut: '축소', toggleFullscreen: '전체 화면',
        connected: '연결됨',
        disconnected: '연결 끊김',
        vpnProfiles: 'VPN 프로필',
        refresh: '새로고침',
        importProfile: '프로필 가져오기',
        deleteProfile: '프로필 삭제',
        connectionControl: '연결 제어',
        selectProfile: '연결할 프로필을 선택하세요',
        readyToConnect: '연결 준비 완료',
        connectionMode: '연결 모드',
        standardMode: '표준 모드',
        stableMode: '안정 모드 (권장)',
        autoReconnect: '자동 재연결 모드',
        authRequired: '인증 필요', username: '사용자 이름', password: '비밀번호', cancel: '취소',
        connect: '연결',
        disconnect: '연결 끊기',
        activeConnection: '활성 연결',
        publicIP: '공인 IP',
        isp: '인터넷 제공업체',
        fetchingIP: 'IP 가져오는 중...',
        activityLog: '활동 로그',
        clear: '지우기',
        logCleared: '로그가 지워졌습니다',
        noProfilesYet: '가져온 프로필이 없습니다',
        clickImport: '"프로필 가져오기"를 클릭하여 시작하세요',
        loadingProfiles: '프로필 로드 중...',
        loadedProfiles: '{count}개 프로필 로드됨',
        selectedProfile: '선택된 프로필: {name}',
        importingProfile: '프로필 가져오는 중: {name}',
        importSuccess: '프로필 가져오기 성공',
        importFailed: '가져오기 실패: {error}',
        deletingProfile: '프로필 삭제 중...',
        deleteSuccess: '프로필 삭제됨: {name}',
        deleteFailed: '삭제 실패: {error}',
        connecting: '{name}에 연결 중 ({mode} 모드)...',
        connectSuccess: '연결 성공!',
        connectFailed: '연결 실패: {error}',
        disconnecting: '{name}에서 연결 끊는 중...',
        disconnectSuccess: '연결 끊기 성공',
        disconnectFailed: '연결 끊기 실패: {error}',
        fetchingIPInfo: '공인 IP 가져오는 중...',
        ipFetched: '공인 IP: {ip}',
        ipFetchFailed: '공인 IP를 가져올 수 없습니다',
        noProfileSelected: '프로필이 선택되지 않음'
    },
    ja: {
        appTitle: 'OVBox - OpenVPN 3 マネージャー',
        menuFile: 'ファイル', menuEdit: '編集', menuView: '表示', menuHelp: 'ヘルプ',
        aboutApp: 'OVBox について', website: 'ウェブサイト', github: 'GitHub リポジトリ',
        documentation: 'ドキュメント', reportIssue: '問題を報告', toggleDevTools: '開発者ツール',
        quit: '終了', undo: '元に戻す', redo: 'やり直し', cut: '切り取り', copy: 'コピー', paste: '貼り付け',
        selectAll: 'すべて選択', reload: '再読み込み', forceReload: '強制再読み込み',
        resetZoom: 'ズームをリセット', zoomIn: '拡大', zoomOut: '縮小', toggleFullscreen: '全画面表示',
        connected: '接続済み',
        disconnected: '切断',
        vpnProfiles: 'VPN プロファイル',
        refresh: '更新',
        importProfile: 'プロファイルをインポート',
        deleteProfile: 'プロファイルを削除',
        connectionControl: '接続制御',
        selectProfile: '接続するプロファイルを選択',
        readyToConnect: '接続準備完了',
        connectionMode: '接続モード',
        standardMode: '標準モード',
        stableMode: '安定モード（推奨）',
        autoReconnect: '自動再接続モード',
        authRequired: '認証が必要', username: 'ユーザー名', password: 'パスワード', cancel: 'キャンセル',
        connect: '接続',
        disconnect: '切断',
        activeConnection: 'アクティブな接続',
        publicIP: 'パブリックIP',
        isp: 'インターネットプロバイダ',
        fetchingIP: 'IP取得中...',
        activityLog: 'アクティビティログ',
        clear: 'クリア',
        logCleared: 'ログがクリアされました',
        noProfilesYet: 'プロファイルがインポートされていません',
        clickImport: '「プロファイルをインポート」をクリックして開始',
        loadingProfiles: 'プロファイル読み込み中...',
        loadedProfiles: '{count}個のプロファイルを読み込みました',
        selectedProfile: '選択されたプロファイル: {name}',
        importingProfile: 'プロファイルをインポート中: {name}',
        importSuccess: 'プロファイルのインポートに成功しました',
        importFailed: 'インポート失敗: {error}',
        deletingProfile: 'プロファイルを削除中...',
        deleteSuccess: 'プロファイルを削除しました: {name}',
        deleteFailed: '削除失敗: {error}',
        connecting: '{name}に接続中（{mode}モード）...',
        connectSuccess: '接続成功！',
        connectFailed: '接続失敗: {error}',
        disconnecting: '{name}から切断中...',
        disconnectSuccess: '切断成功',
        disconnectFailed: '切断失敗: {error}',
        fetchingIPInfo: 'パブリックIPを取得中...',
        ipFetched: 'パブリックIP: {ip}',
        ipFetchFailed: 'パブリックIPを取得できませんでした',
        noProfileSelected: 'プロファイルが選択されていません'
    },
    fr: {
        appTitle: 'OVBox - Gestionnaire OpenVPN 3',
        menuFile: 'Fichier', menuEdit: 'Édition', menuView: 'Affichage', menuHelp: 'Aide',
        aboutApp: 'À propos de OVBox', website: 'Site web', github: 'Dépôt GitHub',
        documentation: 'Documentation', reportIssue: 'Signaler un problème', toggleDevTools: 'Outils de développement',
        quit: 'Quitter', undo: 'Annuler', redo: 'Rétablir', cut: 'Couper', copy: 'Copier', paste: 'Coller',
        selectAll: 'Tout sélectionner', reload: 'Recharger', forceReload: 'Forcer le rechargement',
        resetZoom: 'Réinitialiser le zoom', zoomIn: 'Zoom avant', zoomOut: 'Zoom arrière', toggleFullscreen: 'Plein écran',
        connected: 'Connecté',
        disconnected: 'Déconnecté',
        vpnProfiles: 'Profils VPN',
        refresh: 'Actualiser',
        importProfile: 'Importer un profil',
        deleteProfile: 'Supprimer le profil',
        connectionControl: 'Contrôle de connexion',
        selectProfile: 'Sélectionnez un profil pour vous connecter',
        readyToConnect: 'Prêt à se connecter',
        connectionMode: 'Mode de connexion',
        standardMode: 'Mode standard',
        stableMode: 'Mode stable (Recommandé)',
        autoReconnect: 'Mode de reconnexion automatique',
        authRequired: 'Authentification requise', username: 'Nom d\'utilisateur', password: 'Mot de passe', cancel: 'Annuler',
        connect: 'Connecter',
        disconnect: 'Déconnecter',
        activeConnection: 'Connexion active',
        publicIP: 'IP publique',
        isp: 'Fournisseur d\'accès',
        fetchingIP: 'Récupération de l\'IP...',
        activityLog: 'Journal d\'activité',
        clear: 'Effacer',
        logCleared: 'Journal effacé',
        noProfilesYet: 'Aucun profil importé pour le moment',
        clickImport: 'Cliquez sur "Importer un profil" pour commencer',
        loadingProfiles: 'Chargement des profils...',
        loadedProfiles: '{count} profil(s) chargé(s)',
        selectedProfile: 'Profil sélectionné : {name}',
        importingProfile: 'Importation du profil : {name}',
        importSuccess: 'Profil importé avec succès',
        importFailed: 'Échec de l\'importation : {error}',
        deletingProfile: 'Suppression du profil...',
        deleteSuccess: 'Profil supprimé : {name}',
        deleteFailed: 'Échec de la suppression : {error}',
        connecting: 'Connexion à {name} (mode {mode})...',
        connectSuccess: 'Connexion réussie !',
        connectFailed: 'Échec de la connexion : {error}',
        disconnecting: 'Déconnexion de {name}...',
        disconnectSuccess: 'Déconnexion réussie',
        disconnectFailed: 'Échec de la déconnexion : {error}',
        fetchingIPInfo: 'Récupération de l\'IP publique...',
        ipFetched: 'IP publique : {ip}',
        ipFetchFailed: 'Impossible de récupérer l\'IP publique',
        noProfileSelected: 'Aucun profil sélectionné'
    },
    de: {
        appTitle: 'OVBox - OpenVPN 3 Manager',
        menuFile: 'Datei', menuEdit: 'Bearbeiten', menuView: 'Ansicht', menuHelp: 'Hilfe',
        aboutApp: 'Über OVBox', website: 'Webseite', github: 'GitHub-Repository',
        documentation: 'Dokumentation', reportIssue: 'Problem melden', toggleDevTools: 'Entwicklertools',
        quit: 'Beenden', undo: 'Rückgängig', redo: 'Wiederholen', cut: 'Ausschneiden', copy: 'Kopieren', paste: 'Einfügen',
        selectAll: 'Alles auswählen', reload: 'Neu laden', forceReload: 'Neu laden erzwingen',
        resetZoom: 'Zoom zurücksetzen', zoomIn: 'Vergrößern', zoomOut: 'Verkleinern', toggleFullscreen: 'Vollbild',
        connected: 'Verbunden',
        disconnected: 'Getrennt',
        vpnProfiles: 'VPN-Profile',
        refresh: 'Aktualisieren',
        importProfile: 'Profil importieren',
        deleteProfile: 'Profil löschen',
        connectionControl: 'Verbindungssteuerung',
        selectProfile: 'Wählen Sie ein Profil zum Verbinden',
        readyToConnect: 'Bereit zum Verbinden',
        connectionMode: 'Verbindungsmodus',
        standardMode: 'Standardmodus',
        stableMode: 'Stabiler Modus (Empfohlen)',
        autoReconnect: 'Automatischer Wiederverbindungsmodus',
        authRequired: 'Authentifizierung erforderlich', username: 'Benutzername', password: 'Passwort', cancel: 'Abbrechen',
        connect: 'Verbinden',
        disconnect: 'Trennen',
        activeConnection: 'Aktive Verbindung',
        publicIP: 'Öffentliche IP',
        isp: 'Internetanbieter',
        fetchingIP: 'IP wird abgerufen...',
        activityLog: 'Aktivitätsprotokoll',
        clear: 'Löschen',
        logCleared: 'Protokoll gelöscht',
        noProfilesYet: 'Noch keine Profile importiert',
        clickImport: 'Klicken Sie auf "Profil importieren", um zu beginnen',
        loadingProfiles: 'Profile werden geladen...',
        loadedProfiles: '{count} Profil(e) geladen',
        selectedProfile: 'Ausgewähltes Profil: {name}',
        importingProfile: 'Profil wird importiert: {name}',
        importSuccess: 'Profil erfolgreich importiert',
        importFailed: 'Import fehlgeschlagen: {error}',
        deletingProfile: 'Profil wird gelöscht...',
        deleteSuccess: 'Profil gelöscht: {name}',
        deleteFailed: 'Löschen fehlgeschlagen: {error}',
        connecting: 'Verbinde mit {name} ({mode} Modus)...',
        connectSuccess: 'Verbindung erfolgreich!',
        connectFailed: 'Verbindung fehlgeschlagen: {error}',
        disconnecting: 'Trenne von {name}...',
        disconnectSuccess: 'Trennung erfolgreich',
        disconnectFailed: 'Trennung fehlgeschlagen: {error}',
        fetchingIPInfo: 'Öffentliche IP wird abgerufen...',
        ipFetched: 'Öffentliche IP: {ip}',
        ipFetchFailed: 'Öffentliche IP konnte nicht abgerufen werden',
        noProfileSelected: 'Kein Profil ausgewählt'
    }
};

// Current language (default: English)
let currentLang = localStorage.getItem('language') || 'en';

// Get translation
function t(key, params = {}) {
    let text = translations[currentLang]?.[key] || translations['en'][key] || key;
    
    // Replace parameters {param} in text
    Object.keys(params).forEach(param => {
        text = text.replace(`{${param}}`, params[param]);
    });
    
    return text;
}

// Set language
function setLanguage(lang) {
    if (translations[lang]) {
        currentLang = lang;
        localStorage.setItem('language', lang);
        updateUILanguage();
    }
}

// Get current language
function getCurrentLanguage() {
    return currentLang;
}

// Update all UI texts
function updateUILanguage() {
    // Update window title and page title
    document.title = t('appTitle');
    
    // Update title
    document.querySelector('.logo h1').textContent = t('appTitle');
    
    // Update headers
    document.querySelector('.profiles-section .card-header h2').textContent = t('vpnProfiles');
    document.querySelector('.control-section .card-header h2').textContent = t('connectionControl');
    document.querySelector('.log-section .card-header h2').textContent = t('activityLog');
    
    // Update buttons
    document.getElementById('refreshBtn').innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        ${t('refresh')}
    `;
    
    document.querySelector('label[for="fileInput"]').innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        ${t('importProfile')}
    `;
    
    document.getElementById('clearLogBtn').textContent = t('clear');
    
    // Update mode selector
    document.querySelector('.mode-label').textContent = t('connectionMode');
    const modeSelect = document.getElementById('connectMode');
    modeSelect.options[0].textContent = t('standardMode');
    modeSelect.options[1].textContent = t('stableMode');
    modeSelect.options[2].textContent = t('autoReconnect');
    
    // Update connect/disconnect buttons
    document.querySelector('#connectBtn span').textContent = t('connect');
    document.querySelector('#disconnectBtn span').textContent = t('disconnect');
    
    // Update status if needed
    const statusText = document.getElementById('statusText');
    if (statusText.textContent === 'Connected' || statusText.textContent === translations[currentLang]?.connected) {
        statusText.textContent = t('connected');
    } else {
        statusText.textContent = t('disconnected');
    }
}

// Export for use in renderer
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { t, setLanguage, getCurrentLanguage, updateUILanguage };
}

// Additional languages
translations.th = {
    appTitle: 'OVBox - โปรแกรมจัดการ OpenVPN 3', appName: 'OVBox', about: 'เกี่ยวกับ', help: 'ช่วยเหลือ',
    website: 'เว็บไซต์', github: 'GitHub', version: 'เวอร์ชัน',
    description: 'ตัวจัดการ OpenVPN 3 GUI สำหรับ Linux',
    connected: 'เชื่อมต่อแล้ว', disconnected: 'ตัดการเชื่อมต่อ', vpnProfiles: 'โปรไฟล์ VPN',
    refresh: 'รีเฟรช', importProfile: 'นำเข้าโปรไฟล์', deleteProfile: 'ลบโปรไฟล์',
    connectionControl: 'การควบคุมการเชื่อมต่อ', selectProfile: 'เลือกโปรไฟล์เพื่อเชื่อมต่อ',
    readyToConnect: 'พร้อมเชื่อมต่อ', connectionMode: 'โหมดการเชื่อมต่อ',
    standardMode: 'โหมดมาตรฐาน', stableMode: 'โหมดเสถียร (แนะนำ)', autoReconnect: 'โหมดเชื่อมต่ออัตโนมัติ',
    authRequired: 'Authentication Required', username: 'Username', password: 'Password', cancel: 'Cancel',
    connect: 'เชื่อมต่อ', disconnect: 'ตัดการเชื่อมต่อ', activeConnection: 'การเชื่อมต่อที่ใช้งาน',
    publicIP: 'IP สาธารณะ', isp: 'ผู้ให้บริการ', fetchingIP: 'กำลังดึงข้อมูล IP...',
    activityLog: 'บันทึกกิจกรรม', clear: 'ล้าง', logCleared: 'ล้างบันทึกแล้ว',
    ipFetched: 'ได้รับ IP: {ip}', ipFetchFailed: 'ไม่สามารถดึง IP ได้'
};

translations.id = {
    appTitle: 'OVBox - Manajer OpenVPN 3', appName: 'OVBox', about: 'Tentang', help: 'Bantuan',
    website: 'Situs Web', github: 'GitHub', version: 'Versi',
    description: 'Manajer GUI OpenVPN 3 untuk Linux',
    connected: 'Terhubung', disconnected: 'Terputus', vpnProfiles: 'Profil VPN',
    refresh: 'Segarkan', importProfile: 'Impor Profil', deleteProfile: 'Hapus Profil',
    connectionControl: 'Kontrol Koneksi', selectProfile: 'Pilih profil untuk terhubung',
    readyToConnect: 'Siap terhubung', connectionMode: 'Mode Koneksi',
    standardMode: 'Mode Standar', stableMode: 'Mode Stabil (Disarankan)', autoReconnect: 'Mode Hubung Otomatis',
    connect: 'Hubungkan', disconnect: 'Putuskan', activeConnection: 'Koneksi aktif',
    publicIP: 'IP Publik', isp: 'Penyedia Layanan', fetchingIP: 'Mengambil IP...',
    activityLog: 'Log Aktivitas', clear: 'Hapus', logCleared: 'Log dihapus',
    ipFetched: 'IP diperoleh: {ip}', ipFetchFailed: 'Gagal mengambil IP'
};

translations.ms = {
    appTitle: 'OVBox - Pengurus OpenVPN 3', appName: 'OVBox', about: 'Tentang', help: 'Bantuan',
    website: 'Laman Web', github: 'GitHub', version: 'Versi',
    description: 'Pengurus GUI OpenVPN 3 untuk Linux',
    connected: 'Bersambung', disconnected: 'Terputus', vpnProfiles: 'Profil VPN',
    refresh: 'Muat Semula', importProfile: 'Import Profil', deleteProfile: 'Padam Profil',
    connectionControl: 'Kawalan Sambungan', selectProfile: 'Pilih profil untuk sambung',
    readyToConnect: 'Sedia untuk sambung', connectionMode: 'Mod Sambungan',
    standardMode: 'Mod Standard', stableMode: 'Mod Stabil (Disyorkan)', autoReconnect: 'Mod Sambung Auto',
    connect: 'Sambung', disconnect: 'Putus', activeConnection: 'Sambungan aktif',
    publicIP: 'IP Awam', isp: 'Pembekal Perkhidmatan', fetchingIP: 'Mendapatkan IP...',
    activityLog: 'Log Aktiviti', clear: 'Kosongkan', logCleared: 'Log dikosongkan',
    ipFetched: 'IP diperoleh: {ip}', ipFetchFailed: 'Gagal mendapatkan IP'
};

translations.ru = {
    appTitle: 'OVBox - Менеджер OpenVPN 3', appName: 'OVBox', about: 'О программе', help: 'Справка',
    website: 'Веб-сайт', github: 'GitHub', version: 'Версия',
    description: 'GUI менеджер OpenVPN 3 для Linux',
    connected: 'Подключено', disconnected: 'Отключено', vpnProfiles: 'Профили VPN',
    refresh: 'Обновить', importProfile: 'Импорт профиля', deleteProfile: 'Удалить профиль',
    connectionControl: 'Управление подключением', selectProfile: 'Выберите профиль для подключения',
    readyToConnect: 'Готов к подключению', connectionMode: 'Режим подключения',
    standardMode: 'Стандартный режим', stableMode: 'Стабильный режим (Рекомендуется)', autoReconnect: 'Режим автоподключения',
    connect: 'Подключить', disconnect: 'Отключить', activeConnection: 'Активное подключение',
    publicIP: 'Публичный IP', isp: 'Провайдер', fetchingIP: 'Получение IP...',
    activityLog: 'Журнал активности', clear: 'Очистить', logCleared: 'Журнал очищен',
    ipFetched: 'IP получен: {ip}', ipFetchFailed: 'Не удалось получить IP'
};

translations.tl = {
    appTitle: 'OVBox - OpenVPN 3 Manager', appName: 'OVBox', about: 'Tungkol', help: 'Tulong',
    website: 'Website', github: 'GitHub', version: 'Bersyon',
    description: 'OpenVPN 3 GUI Manager para sa Linux',
    connected: 'Nakakonekta', disconnected: 'Hindi nakakonekta', vpnProfiles: 'Mga Profile ng VPN',
    refresh: 'I-refresh', importProfile: 'Mag-import ng Profile', deleteProfile: 'Tanggalin ang Profile',
    connectionControl: 'Kontrol ng Koneksyon', selectProfile: 'Pumili ng profile para kumonekta',
    readyToConnect: 'Handa na kumonekta', connectionMode: 'Mode ng Koneksyon',
    standardMode: 'Standard na Mode', stableMode: 'Stable na Mode (Inirerekomenda)', autoReconnect: 'Auto-Reconnect Mode',
    connect: 'Kumonekta', disconnect: 'Diskonekata', activeConnection: 'Aktibong koneksyon',
    publicIP: 'Pampublikong IP', isp: 'Tagapagbigay', fetchingIP: 'Kinukuha ang IP...',
    activityLog: 'Log ng Aktibidad', clear: 'Linisin', logCleared: 'Nalinisan ang log',
    ipFetched: 'Nakuha ang IP: {ip}', ipFetchFailed: 'Hindi nakuha ang IP'
};

console.log('Extended i18n loaded with 12 languages');

// Add menu translation update at end
const originalUpdateUI = updateUILanguage;
updateUILanguage = function() {
    originalUpdateUI();
    
    // Update menu bar
    if (typeof window !== 'undefined' && window.electronAPI && window.electronAPI.updateMenuLanguage) {
        window.electronAPI.updateMenuLanguage({
            menuFile: t('menuFile'), menuEdit: t('menuEdit'), menuView: t('menuView'), menuHelp: t('menuHelp'),
            importProfile: t('importProfile'), quit: t('quit'), undo: t('undo'), redo: t('redo'),
            cut: t('cut'), copy: t('copy'), paste: t('paste'), selectAll: t('selectAll'),
            reload: t('reload'), forceReload: t('forceReload'), resetZoom: t('resetZoom'),
            zoomIn: t('zoomIn'), zoomOut: t('zoomOut'), toggleFullscreen: t('toggleFullscreen'),
            aboutApp: t('aboutApp'), website: t('website'), github: t('github'),
            documentation: t('documentation'), reportIssue: t('reportIssue'), toggleDevTools: t('toggleDevTools')
        }).catch(err => console.error('Failed to update menu:', err));
    }
};
