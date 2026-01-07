# OVBox - Pengurus OpenVPN 3 Moden

<p align="center">
  <img src="i.png" alt="Logo OVBox" width="128" height="128">
</p>

<p align="center">
  <strong>Pengurus GUI yang cantik dan moden untuk OpenVPN 3 di Linux</strong>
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

## 📋 Gambaran Keseluruhan

**OVBox** ialah antara muka grafik yang moden dan mesra pengguna untuk mengurus sambungan OpenVPN 3 di Linux. Dibina dengan Electron.js, ia menyediakan cara yang intuitif untuk mengimport, mengurus dan menyambung ke profil VPN dengan sokongan untuk pengesahan, pemantauan masa nyata dan berbilang bahasa.

## ✨ Ciri-ciri

### 🔐 Pengurusan Profil
- **Import profil OpenVPN** (fail .ovpn)
- **Pengesanan automatik** keperluan pengesahan
- **Penyimpanan kelayakan** - Masukkan nama pengguna/kata laluan sekali semasa import
- **Pembersihan automatik** - Buang arahan yang tidak disokong (compress, comp-lzo)
- **Susun atur grid** - Paparan profil yang cantik dan padat
- **Pemadaman mudah** - Buang profil dengan satu klik

### 🌐 Pengurusan Sambungan
- **Sambung/putus dengan satu klik**
- **Pelbagai mod sambungan**:
  - Mod Standard
  - Mod Stabil (TUN Berterusan)
  - Mod Sambung Semula Automatik
- **Pemantauan status masa nyata**
- **Sambung semula automatik** semasa masalah rangkaian
- **Integrasi dulang sistem** - Kawal VPN dari ikon dulang

### 📊 Pemantauan dan Maklumat
- **Paparan alamat IP awam** (sebelum dan selepas sambungan VPN)
- **Maklumat ISP** dengan butiran lokasi
- **Pemantauan jalur lebar masa nyata** (Kelajuan muat turun/muat naik)
- **Statistik sambungan**
- **Log aktiviti** dengan peristiwa terperinci
- **Pengurusan sesi**

### 🌍 Sokongan Pelbagai Bahasa
OVBox menyokong 14 bahasa:
- 🇺🇸 English (Inggeris)
- 🇻🇳 Tiếng Việt (Vietnam)
- 🇮🇩 Bahasa Indonesia (Indonesia)
- 🇨🇳 中文 (Cina Ringkas)
- 🇰🇷 한국어 (Korea)
- 🇯🇵 日本語 (Jepun)
- 🇫🇷 Français (Perancis)
- 🇩🇪 Deutsch (Jerman)
- 🇪🇸 Español (Sepanyol)
- 🇹🇭 ภาษาไทย (Thai)
- 🇲🇾 Bahasa Melayu
- 🇷🇺 Русский (Rusia)
- 🇵🇭 Filipino (Tagalog)
- 🇵🇹 Português (Portugis)

### 🎨 Antara Muka Pengguna
- **Tema gelap moden** - Selesa untuk mata
- **Reka bentuk responsif** - Menyesuaikan dengan saiz tetingkap yang berbeza
- **Animasi lancar** - Pengalaman pengguna yang halus
- **Sokongan dulang sistem** - Minimize ke dulang
- **Pemberitahuan natif**

## 📦 Keperluan

### Keperluan Sistem
- **Sistem Operasi**: Linux (Ubuntu, Debian, Fedora, Arch, dll.)
- **OpenVPN 3**: Mesti dipasang pada sistem anda
- **Node.js**: 14.x atau lebih tinggi (untuk pembangunan)

### Pemasangan OpenVPN 3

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

## 🚀 Pemasangan

### Pilihan 1: Muat Turun Binari Pra-bina (Disyorkan)
1. Pergi ke halaman [Releases](../../releases)
2. Muat turun fail `.AppImage` atau `.deb` terkini
3. Jadikan boleh laku dan jalankan:
```bash
chmod +x OVBox-*.AppImage
./OVBox-*.AppImage
```

### Pilihan 2: Bina dari Kod Sumber
```bash
# Klon repositori
git clone https://github.com/yourusername/ovbox.git
cd ovbox

# Pasang dependencies
npm install

# Jalankan aplikasi
npm start

# Bina untuk pengedaran
npm run build
```

## 📖 Penggunaan

### Import Profil VPN
1. Klik butang **"Import Profile"** atau guna menu `File → Import Profile`
2. Pilih fail konfigurasi `.ovpn` anda
3. Jika pengesahan diperlukan, masukkan nama pengguna dan kata laluan
4. Profil akan diimport dan sedia untuk digunakan

### Sambung ke VPN
1. Pilih profil dari grid
2. Pilih mod sambungan (Mod Stabil disyorkan)
3. Klik **"Connect"**
4. Tunggu sambungan diwujudkan
5. Pantau alamat IP dan jalur lebar baharu anda

### Urus Profil
- **Padam**: Klik ikon tong sampah pada kad profil
- **Refresh**: Klik butang refresh untuk muat semula profil
- **Lihat Butiran**: Pilih profil untuk melihat maklumat sambungan

### Dulang Sistem
- **Klik dua kali**: Tunjuk/Sembunyi tetingkap utama
- **Klik kanan**: Akses menu tindakan pantas
- **Tooltip**: Lihat status sambungan dan statistik

## 🔧 Konfigurasi

### Lokasi Fail Profil
Profil yang diimport disimpan di:
```
~/.config/openvpn3/
```

### Penyimpanan Kelayakan
Kelayakan pengesahan disimpan dengan selamat di:
```
<direktori-profil>/<nama-profil>-pass.txt
```

### Profil Diubahsuai
OVBox mencipta versi profil yang diubahsuai untuk memastikan keserasian:
```
<direktori-profil>/<nama-profil>-modified.ovpn
```

## 🛠️ Penyelesaian Masalah

### Masalah Sambungan
- **Pengesahan gagal**: Import semula profil dan semak kelayakan
- **Tidak dapat menyambung**: Pastikan OpenVPN 3 dipasang dan berjalan
- **Putus serta-merta**: Semak jika profil mempunyai arahan yang tidak disokong

### Masalah Profil
- **Profil tidak muncul**: Klik butang refresh
- **Import gagal**: Semak jika fail .ovpn adalah sah
- **Ralat pemampatan**: OVBox secara automatik membuang arahan pemampatan yang tidak disokong

### Ralat Biasa
```bash
# Semak status OpenVPN 3
openvpn3 sessions-list

# Lihat log
openvpn3 log --session-path <laluan>

# Mulakan semula perkhidmatan OpenVPN 3
sudo systemctl restart openvpn3
```

## 🤝 Menyumbang

Sumbangan dialu-alukan! Jangan teragak-agak untuk menghantar Pull Request.

1. Fork repositori
2. Cipta cawangan ciri anda (`git checkout -b feature/CiriMengagumkan`)
3. Commit perubahan anda (`git commit -m 'Tambah ciri mengagumkan'`)
4. Push ke cawangan (`git push origin feature/CiriMengagumkan`)
5. Buka Pull Request

## 📄 Lesen

Projek ini dilesenkan di bawah Lesen MIT - lihat fail [LICENSE](LICENSE) untuk butiran.

## 🙏 Penghargaan

- Dibina dengan [Electron.js](https://www.electronjs.org/)
- Menggunakan [OpenVPN 3 Linux](https://github.com/OpenVPN/openvpn3-linux)
- Reka bentuk ikon diilhamkan oleh estetika VPN moden

## 📞 Sokongan

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Email**: support@ovbox.tech

---

<p align="center">
  Dibuat dengan ❤️ oleh Pasukan OVBox
</p>
