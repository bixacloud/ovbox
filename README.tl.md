# OVBox - Modernong OpenVPN 3 Manager

<p align="center">
  <img src="i.png" alt="Logo ng OVBox" width="128" height="128">
</p>

<p align="center">
  <strong>Isang maganda at modernong GUI manager para sa OpenVPN 3 sa Linux</strong>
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

## 📋 Pangkalahatang-ideya

**OVBox** ay isang modernong at user-friendly na graphical interface para sa pamamahala ng mga koneksyon ng OpenVPN 3 sa Linux. Binuo gamit ang Electron.js, nagbibigay ito ng intuitive na paraan upang mag-import, mamahala at kumonekta sa mga VPN profile na may suporta para sa authentication, real-time monitoring at maraming wika.

## ✨ Mga Feature

### 🔐 Pamamahala ng Profile
- **Mag-import ng mga OpenVPN profile** (mga .ovpn file)
- **Awtomatikong detection** ng mga kinakailangan sa authentication
- **Pag-iimbak ng credentials** - Ilagay ang username/password nang isang beses sa pag-import
- **Awtomatikong paglilinis** - Nag-aalis ng mga hindi suportadong directive (compress, comp-lzo)
- **Grid layout** - Maganda at compact na pagpapakita ng profile
- **Madaling pagtanggal** - Alisin ang mga profile sa isang click

### 🌐 Pamamahala ng Koneksyon
- **Kumonekta/mag-disconnect sa isang click**
- **Maraming mode ng koneksyon**:
  - Standard Mode
  - Stable Mode (Persistent TUN)
  - Automatic Reconnection Mode
- **Real-time status monitoring**
- **Awtomatikong muling pagkonekta** sa mga problema sa network
- **System tray integration** - Kontrolin ang VPN mula sa tray icon

### 📊 Monitoring at Impormasyon
- **Pagpapakita ng public IP address** (bago at pagkatapos ng VPN connection)
- **Impormasyon ng ISP** na may mga detalye ng lokasyon
- **Real-time bandwidth monitoring** (Bilis ng download/upload)
- **Mga istatistika ng koneksyon**
- **Mga log ng aktibidad** na may detalyadong mga event
- **Pamamahala ng session**

### 🌍 Suportang Multi-wika
Sinusuportahan ng OVBox ang 14 wika:
- 🇺🇸 English (Ingles)
- 🇻🇳 Tiếng Việt (Vietnamese)
- 🇮🇩 Bahasa Indonesia (Indonesian)
- 🇨🇳 中文 (Simplified Chinese)
- 🇰🇷 한국어 (Korean)
- 🇯🇵 日本語 (Japanese)
- 🇫🇷 Français (French)
- 🇩🇪 Deutsch (German)
- 🇪🇸 Español (Spanish)
- 🇹🇭 ภาษาไทย (Thai)
- 🇲🇾 Bahasa Melayu (Malay)
- 🇷🇺 Русский (Russian)
- 🇵🇭 Filipino (Tagalog)
- 🇵🇹 Português (Portuguese)

### 🎨 User Interface
- **Modernong dark theme** - Komportable sa mga mata
- **Responsive design** - Umaangkop sa iba't ibang laki ng window
- **Malambot na mga animation** - Pinong karanasan ng user
- **Suporta sa system tray** - I-minimize sa tray
- **Native na mga notification**

## 📦 Mga Kinakailangan

### Kinakailangan ng Sistema
- **Operating System**: Linux (Ubuntu, Debian, Fedora, Arch, atbp.)
- **OpenVPN 3**: Dapat naka-install sa inyong sistema
- **Node.js**: 14.x o mas mataas (para sa development)

### Pag-install ng OpenVPN 3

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

## 🚀 Pag-install

### Opsyon 1: Mag-download ng Pre-built Binary (Inirerekomenda)
1. Pumunta sa [Releases](../../releases) page
2. I-download ang pinakabagong `.AppImage` o `.deb` file
3. Gawing executable at patakbuhin:
```bash
chmod +x OVBox-*.AppImage
./OVBox-*.AppImage
```

### Opsyon 2: Buuin mula sa Source Code
```bash
# I-clone ang repository
git clone https://github.com/yourusername/ovbox.git
cd ovbox

# I-install ang mga dependencies
npm install

# Patakbuhin ang application
npm start

# Buuin para sa distribution
npm run build
```

## 📖 Paggamit

### Mag-import ng VPN Profile
1. I-click ang button na **"Import Profile"** o gamitin ang menu na `File → Import Profile`
2. Piliin ang inyong `.ovpn` configuration file
3. Kung kinakailangan ang authentication, ilagay ang username at password
4. Ang profile ay mai-import at handa nang gamitin

### Kumonekta sa VPN
1. Pumili ng profile mula sa grid
2. Pumili ng connection mode (Inirerekomenda ang Stable Mode)
3. I-click ang **"Connect"**
4. Maghintay habang naitatayo ang koneksyon
5. I-monitor ang inyong bagong IP address at bandwidth

### Pamahalaan ang mga Profile
- **Tanggalin**: I-click ang trash icon sa profile card
- **I-refresh**: I-click ang refresh button para i-reload ang mga profile
- **Tingnan ang mga Detalye**: Pumili ng profile para makita ang impormasyon ng koneksyon

### System Tray
- **Double-click**: Ipakita/Itago ang main window
- **Right-click**: I-access ang quick actions menu
- **Tooltip**: Tingnan ang status ng koneksyon at mga istatistika

## 🔧 Configuration

### Lokasyon ng mga Profile File
Ang mga nai-import na profile ay nakaimbak sa:
```
~/.config/openvpn3/
```

### Pag-iimbak ng Credentials
Ang mga authentication credentials ay ligtas na nakaimbak sa:
```
<profile-directory>/<profile-name>-pass.txt
```

### Mga Binagong Profile
Lumilikha ang OVBox ng mga binagong bersyon ng profile upang masiguro ang compatibility:
```
<profile-directory>/<profile-name>-modified.ovpn
```

## 🛠️ Troubleshooting

### Mga Problema sa Koneksyon
- **Nabigo ang authentication**: Muling i-import ang profile at suriin ang credentials
- **Hindi makakonekta**: Siguraduhin na naka-install at tumatakbo ang OpenVPN 3
- **Agad na nag-disconnect**: Suriin kung ang profile ay may mga hindi suportadong directive

### Mga Problema sa Profile
- **Hindi lumalabas ang profile**: I-click ang refresh button
- **Nabigo ang pag-import**: Suriin kung valid ang .ovpn file
- **Mga error sa compression**: Awtomatikong nag-aalis ang OVBox ng mga hindi suportadong compression directive

### Mga Karaniwang Error
```bash
# Suriin ang status ng OpenVPN 3
openvpn3 sessions-list

# Tingnan ang mga log
openvpn3 log --session-path <path>

# I-restart ang OpenVPN 3 service
sudo systemctl restart openvpn3
```

## 🤝 Pag-ambag

Malugod na tinatanggap ang mga kontribusyon! Huwag mag-atubiling magsumite ng Pull Request.

1. I-fork ang repository
2. Lumikha ng inyong feature branch (`git checkout -b feature/KahangahanganFeature`)
3. I-commit ang inyong mga pagbabago (`git commit -m 'Magdagdag ng kahanga-hangang feature'`)
4. I-push sa branch (`git push origin feature/KahangahanganFeature`)
5. Magbukas ng Pull Request

## 📄 Lisensya

Ang proyektong ito ay lisensyado sa ilalim ng MIT License - tingnan ang [LICENSE](LICENSE) file para sa mga detalye.

## 🙏 Mga Pasasalamat

- Binuo gamit ang [Electron.js](https://www.electronjs.org/)
- Gumagamit ng [OpenVPN 3 Linux](https://github.com/OpenVPN/openvpn3-linux)
- Ang icon design ay inspirado ng modernong VPN aesthetics

## 📞 Suporta

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Email**: support@ovbox.tech

---

<p align="center">
  Ginawa nang may ❤️ ng OVBox Team
</p>
