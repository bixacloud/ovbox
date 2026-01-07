# OVBox - Manajer OpenVPN 3 Modern

<p align="center">
  <img src="i.png" alt="Logo OVBox" width="128" height="128">
</p>

<p align="center">
  <strong>Antarmuka GUI yang indah dan modern untuk mengelola OpenVPN 3 di Linux</strong>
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

## 📋 Gambaran Umum

**OVBox** adalah antarmuka grafis modern dan ramah pengguna untuk mengelola koneksi OpenVPN 3 di Linux. Dibangun dengan Electron.js, aplikasi ini menyediakan cara intuitif untuk mengimpor, mengelola, dan terhubung ke profil VPN dengan dukungan autentikasi, pemantauan real-time, dan multi-bahasa.

## ✨ Fitur

### 🔐 Manajemen Profil
- **Impor profil OpenVPN** (file .ovpn)
- **Deteksi otomatis** kebutuhan autentikasi
- **Penyimpanan kredensial** - Masukkan username/password sekali saat impor
- **Pembersihan otomatis** - Menghapus direktif yang tidak didukung (compress, comp-lzo)
- **Tampilan grid** - Tampilan profil yang indah dan kompak
- **Penghapusan mudah** - Hapus profil dengan satu klik

### 🌐 Manajemen Koneksi
- **Hubungkan/putuskan satu klik**
- **Beberapa mode koneksi**:
  - Mode Standar
  - Mode Stabil (Persistent TUN)
  - Mode Koneksi Ulang Otomatis
- **Pemantauan status real-time**
- **Koneksi ulang otomatis** saat ada masalah jaringan
- **Integrasi system tray** - Kontrol VPN dari ikon tray

### 📊 Pemantauan & Informasi
- **Tampilan alamat IP publik** (sebelum dan sesudah koneksi VPN)
- **Informasi ISP** dengan detail lokasi
- **Pemantauan bandwidth real-time** (Kecepatan Download/Upload)
- **Statistik koneksi**
- **Log aktivitas** dengan event detail
- **Manajemen sesi**

### 🌍 Dukungan Multi-Bahasa
OVBox mendukung 14 bahasa:
- 🇺🇸 English (Inggris)
- 🇻🇳 Tiếng Việt (Vietnam)
- 🇮🇩 Bahasa Indonesia
- 🇨🇳 中文 (Mandarin Sederhana)
- 🇰🇷 한국어 (Korea)
- 🇯🇵 日本語 (Jepang)
- 🇫🇷 Français (Prancis)
- 🇩🇪 Deutsch (Jerman)
- 🇪🇸 Español (Spanyol)
- 🇹🇭 ภาษาไทย (Thailand)
- 🇲🇾 Bahasa Melayu (Melayu)
- 🇷🇺 Русский (Rusia)
- 🇵🇭 Filipino (Tagalog)
- 🇵🇹 Português (Portugis)

### 🎨 Antarmuka Pengguna
- **Tema gelap modern** - Nyaman di mata
- **Desain responsif** - Beradaptasi dengan berbagai ukuran jendela
- **Animasi halus** - Pengalaman pengguna yang mulus
- **Dukungan system tray** - Minimalkan ke tray
- **Notifikasi native**

## 📦 Persyaratan

### Persyaratan Sistem
- **Sistem Operasi**: Linux (Ubuntu, Debian, Fedora, Arch, dll.)
- **OpenVPN 3**: Harus terinstal di sistem Anda
- **Node.js**: 14.x atau lebih tinggi (untuk pengembangan)

### Instalasi OpenVPN 3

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

## 🚀 Instalasi

### Opsi 1: Unduh Binary Pre-built (Direkomendasikan)
1. Buka halaman [Releases](../../releases)
2. Unduh file `.AppImage` atau `.deb` terbaru
3. Buat executable dan jalankan:
```bash
chmod +x OVBox-*.AppImage
./OVBox-*.AppImage
```

### Opsi 2: Build dari Source
```bash
# Clone repository
git clone https://github.com/yourusername/ovbox.git
cd ovbox

# Install dependencies
npm install

# Jalankan aplikasi
npm start

# Build untuk distribusi
npm run build
```

## 📖 Penggunaan

### Mengimpor Profil VPN
1. Klik tombol **"Import Profile"** atau gunakan menu `File → Import Profile`
2. Pilih file konfigurasi `.ovpn` Anda
3. Jika diperlukan autentikasi, masukkan username dan password
4. Profil akan diimpor dan siap digunakan

### Menghubungkan ke VPN
1. Pilih profil dari grid
2. Pilih mode koneksi (Stable Mode direkomendasikan)
3. Klik **"Connect"**
4. Tunggu koneksi terbentuk
5. Pantau alamat IP baru dan bandwidth Anda

### Mengelola Profil
- **Hapus**: Klik ikon tempat sampah pada kartu profil
- **Segarkan**: Klik tombol refresh untuk memuat ulang profil
- **Lihat Detail**: Pilih profil untuk melihat info koneksi

### System Tray
- **Double-click**: Tampilkan/Sembunyikan jendela utama
- **Right-click**: Akses menu aksi cepat
- **Tooltip**: Lihat status koneksi dan statistik

## 🔧 Konfigurasi

### Lokasi File Profil
Profil yang diimpor disimpan di:
```
~/.config/openvpn3/
```

### Penyimpanan Kredensial
Kredensial autentikasi disimpan dengan aman di:
```
<direktori-profil>/<nama-profil>-pass.txt
```

### Profil yang Dimodifikasi
OVBox membuat versi modifikasi profil untuk memastikan kompatibilitas:
```
<direktori-profil>/<nama-profil>-modified.ovpn
```

## 🛠️ Pemecahan Masalah

### Masalah Koneksi
- **Autentikasi gagal**: Impor ulang profil dan periksa kredensial
- **Tidak dapat terhubung**: Pastikan OpenVPN 3 terinstal dan berjalan
- **Terputus segera**: Periksa apakah profil memiliki direktif yang tidak didukung

### Masalah Profil
- **Profil tidak muncul**: Klik tombol refresh
- **Impor gagal**: Periksa apakah file .ovpn valid
- **Error Compress**: OVBox secara otomatis menghapus direktif compress yang tidak didukung

### Error Umum
```bash
# Periksa status OpenVPN 3
openvpn3 sessions-list

# Lihat logs
openvpn3 log --session-path <path>

# Restart layanan OpenVPN 3
sudo systemctl restart openvpn3
```

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan kirim Pull Request.

1. Fork repository
2. Buat feature branch (`git checkout -b feature/FiturMenakjubkan`)
3. Commit perubahan (`git commit -m 'Tambah fitur menakjubkan'`)
4. Push ke branch (`git push origin feature/FiturMenakjubkan`)
5. Buka Pull Request

## 📄 Lisensi

Proyek ini dilisensikan di bawah Lisensi MIT - lihat file [LICENSE](LICENSE) untuk detail.

## 🙏 Penghargaan

- Dibangun dengan [Electron.js](https://www.electronjs.org/)
- Menggunakan [OpenVPN 3 Linux](https://github.com/OpenVPN/openvpn3-linux)
- Desain ikon terinspirasi dari estetika VPN modern

## 📞 Dukungan

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Email**: support@ovbox.tech

---

<p align="center">
  Dibuat dengan ❤️ oleh Tim OVBox
</p>
