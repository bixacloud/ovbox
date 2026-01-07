# OVBox - Moderner OpenVPN 3 Manager

<p align="center">
  <img src="i.png" alt="OVBox Logo" width="128" height="128">
</p>

<p align="center">
  <strong>Ein schöner und moderner GUI-Manager für OpenVPN 3 unter Linux</strong>
</p>

<p align="center">
  <a href="README.md">English</a> •
  <a href="README.vi.md">Tiếng Việt</a> •
  <a href="README.id.md">Bahasa Indonesia</a> •
  <a href="README.zh.md">中文</a> •
  <a href="README.ko.md">한국어</a> •
  <a href="README.ja.md">日本語</a> •
  <a href="README.fr.md">Français</a> •
  <a href="README.de.md">Deutsch</a> •
  <a href="README.es.md">Español</a> •
  <a href="README.th.md">ภาษาไทย</a> •
  <a href="README.ms.md">Bahasa Melayu</a> •
  <a href="README.ru.md">Русский</a> •
  <a href="README.tl.md">Filipino</a> •
  <a href="README.pt.md">Português</a>
</p>

---

## 📋 Überblick

**OVBox** ist eine moderne und benutzerfreundliche grafische Oberfläche zur Verwaltung von OpenVPN 3-Verbindungen unter Linux. Entwickelt mit Electron.js, bietet es eine intuitive Möglichkeit, VPN-Profile zu importieren, zu verwalten und sich mit ihnen zu verbinden, mit Unterstützung für Authentifizierung, Echtzeit-Überwachung und mehreren Sprachen.

## ✨ Funktionen

### 🔐 Profilverwaltung
- **OpenVPN-Profile importieren** (.ovpn-Dateien)
- **Automatische Erkennung** von Authentifizierungsanforderungen
- **Speicherung von Anmeldedaten** - Benutzername/Passwort einmal beim Import eingeben
- **Automatische Bereinigung** - Entfernt nicht unterstützte Direktiven (compress, comp-lzo)
- **Rasterlayout** - Schöne und kompakte Profilanzeige
- **Einfaches Löschen** - Profile mit einem Klick entfernen

### 🌐 Verbindungsverwaltung
- **Ein-Klick-Verbindung/Trennung**
- **Mehrere Verbindungsmodi**:
  - Standard-Modus
  - Stabiler Modus (Persistentes TUN)
  - Automatischer Wiederverbindungsmodus
- **Echtzeit-Statusüberwachung**
- **Automatische Wiederverbindung** bei Netzwerkproblemen
- **System-Tray-Integration** - VPN über Tray-Symbol steuern

### 📊 Überwachung und Informationen
- **Anzeige der öffentlichen IP-Adresse** (vor und nach VPN-Verbindung)
- **ISP-Informationen** mit Standortdetails
- **Echtzeit-Bandbreitenüberwachung** (Download-/Upload-Geschwindigkeiten)
- **Verbindungsstatistiken**
- **Aktivitätsprotokolle** mit detaillierten Ereignissen
- **Sitzungsverwaltung**

### 🌍 Mehrsprachige Unterstützung
OVBox unterstützt 14 Sprachen:
- 🇺🇸 English (Englisch)
- 🇻🇳 Tiếng Việt (Vietnamesisch)
- 🇮🇩 Bahasa Indonesia (Indonesisch)
- 🇨🇳 中文 (Vereinfachtes Chinesisch)
- 🇰🇷 한국어 (Koreanisch)
- 🇯🇵 日本語 (Japanisch)
- 🇫🇷 Français (Französisch)
- 🇩🇪 Deutsch
- 🇪🇸 Español (Spanisch)
- 🇹🇭 ภาษาไทย (Thailändisch)
- 🇲🇾 Bahasa Melayu (Malaiisch)
- 🇷🇺 Русский (Russisch)
- 🇵🇭 Filipino (Tagalog)
- 🇵🇹 Português (Portugiesisch)

### 🎨 Benutzeroberfläche
- **Modernes dunkles Design** - Augenschonend
- **Responsives Design** - Passt sich verschiedenen Fenstergrößen an
- **Flüssige Animationen** - Polierte Benutzererfahrung
- **System-Tray-Unterstützung** - In Tray minimieren
- **Native Benachrichtigungen**

## 📦 Anforderungen

### Systemanforderungen
- **Betriebssystem**: Linux (Ubuntu, Debian, Fedora, Arch, etc.)
- **OpenVPN 3**: Muss auf Ihrem System installiert sein
- **Node.js**: 14.x oder höher (für Entwicklung)

### OpenVPN 3 Installation

#### Ubuntu/Debian
```bash
sudo apt install apt-transport-https
sudo wget https://swupdate.openvpn.net/repos/openvpn-repo-pkg-key.pub
sudo apt-key add openvpn-repo-pkg-key.pub
sudo wget -O /etc/apt/sources.list.d/openvpn3.list https://swupdate.openvpn.net/community/openvpn3/repos/openvpn3-$(lsb_release -cs).list
sudo apt update
sudo apt install openvpn3
```

#### Fedora
```bash
sudo dnf install openvpn3-client
```

#### Arch Linux
```bash
yay -S openvpn3
```

## 🚀 Installation

### Option 1: Vorkompilierte Binärdatei herunterladen (Empfohlen)
1. Gehen Sie zur [Releases](../../releases)-Seite
2. Laden Sie die neueste `.AppImage`- oder `.deb`-Datei herunter
3. Machen Sie sie ausführbar und starten Sie sie:
```bash
chmod +x OVBox-*.AppImage
./OVBox-*.AppImage
```

### Option 2: Aus Quellcode kompilieren
```bash
# Repository klonen
git clone https://github.com/yourusername/ovbox.git
cd ovbox

# Abhängigkeiten installieren
npm install

# Anwendung ausführen
npm start

# Für Distribution kompilieren
npm run build
```

## 📖 Verwendung

### VPN-Profil importieren
1. Klicken Sie auf die Schaltfläche **"Import Profile"** oder verwenden Sie das Menü `File → Import Profile`
2. Wählen Sie Ihre `.ovpn`-Konfigurationsdatei
3. Wenn Authentifizierung erforderlich ist, geben Sie Benutzername und Passwort ein
4. Das Profil wird importiert und ist einsatzbereit

### Mit VPN verbinden
1. Wählen Sie ein Profil aus dem Raster
2. Wählen Sie den Verbindungsmodus (Stabiler Modus empfohlen)
3. Klicken Sie auf **"Connect"**
4. Warten Sie, bis die Verbindung hergestellt ist
5. Überwachen Sie Ihre neue IP-Adresse und Bandbreite

### Profile verwalten
- **Löschen**: Klicken Sie auf das Papierkorbsymbol auf der Profilkarte
- **Aktualisieren**: Klicken Sie auf die Aktualisierungsschaltfläche, um Profile neu zu laden
- **Details anzeigen**: Wählen Sie ein Profil aus, um Verbindungsinformationen anzuzeigen

### System-Tray
- **Doppelklick**: Hauptfenster anzeigen/ausblenden
- **Rechtsklick**: Schnellaktionsmenü aufrufen
- **Tooltip**: Verbindungsstatus und Statistiken anzeigen

## 🔧 Konfiguration

### Speicherort der Profildateien
Importierte Profile werden gespeichert in:
```
~/.config/openvpn3/
```

### Speicherung von Anmeldedaten
Authentifizierungsdaten werden sicher gespeichert in:
```
<profil-verzeichnis>/<profilname>-pass.txt
```

### Modifizierte Profile
OVBox erstellt modifizierte Versionen von Profilen zur Gewährleistung der Kompatibilität:
```
<profil-verzeichnis>/<profilname>-modified.ovpn
```

## 🛠️ Fehlerbehebung

### Verbindungsprobleme
- **Authentifizierung fehlgeschlagen**: Importieren Sie das Profil erneut und überprüfen Sie die Anmeldedaten
- **Verbindung nicht möglich**: Stellen Sie sicher, dass OpenVPN 3 installiert ist und läuft
- **Trennt sofort**: Überprüfen Sie, ob das Profil nicht unterstützte Direktiven enthält

### Profilprobleme
- **Profil wird nicht angezeigt**: Klicken Sie auf die Aktualisierungsschaltfläche
- **Import fehlgeschlagen**: Überprüfen Sie, ob die .ovpn-Datei gültig ist
- **Komprimierungsfehler**: OVBox entfernt automatisch nicht unterstützte Komprimierungsdirektiven

### Häufige Fehler
```bash
# OpenVPN 3-Status überprüfen
openvpn3 sessions-list

# Protokolle anzeigen
openvpn3 log --session-path <pfad>

# OpenVPN 3-Dienst neu starten
sudo systemctl restart openvpn3
```

## 🤝 Beitragen

Beiträge sind willkommen! Zögern Sie nicht, einen Pull Request einzureichen.

1. Forken Sie das Repository
2. Erstellen Sie Ihren Feature-Branch (`git checkout -b feature/TollesFunktion`)
3. Committen Sie Ihre Änderungen (`git commit -m 'Tolle Funktion hinzufügen'`)
4. Pushen Sie zum Branch (`git push origin feature/TollesFunktion`)
5. Öffnen Sie einen Pull Request

## 📄 Lizenz

Dieses Projekt ist unter der MIT-Lizenz lizenziert - siehe [LICENSE](LICENSE)-Datei für Details.

## 🙏 Danksagungen

- Entwickelt mit [Electron.js](https://www.electronjs.org/)
- Verwendet [OpenVPN 3 Linux](https://github.com/OpenVPN/openvpn3-linux)
- Icon-Design inspiriert von moderner VPN-Ästhetik

## 📞 Support

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Email**: support@ovbox.tech

---

<p align="center">
  Mit ❤️ erstellt vom OVBox-Team
</p>
