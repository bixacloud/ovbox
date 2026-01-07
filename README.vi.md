# OVBox - Trình quản lý OpenVPN 3 hiện đại

<p align="center">
  <img src="i.png" alt="Logo OVBox" width="128" height="128">
</p>

<p align="center">
  <strong>Giao diện đẹp mắt, hiện đại để quản lý OpenVPN 3 trên Linux</strong>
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

## 📋 Tổng quan

**OVBox** là giao diện đồ họa hiện đại, thân thiện với người dùng để quản lý kết nối OpenVPN 3 trên Linux. Được xây dựng bằng Electron.js, nó cung cấp cách thức trực quan để import, quản lý và kết nối các profile VPN với hỗ trợ xác thực, giám sát thời gian thực và đa ngôn ngữ.

## ✨ Tính năng

### 🔐 Quản lý Cấu hình
- **Import profile OpenVPN** (file .ovpn)
- **Tự động phát hiện** yêu cầu xác thực
- **Lưu trữ thông tin đăng nhập** - Nhập username/password một lần khi import
- **Tự động dọn dẹp** - Loại bỏ các chỉ thị không được hỗ trợ (compress, comp-lzo)
- **Giao diện lưới** - Hiển thị profile đẹp mắt, gọn gàng
- **Xóa dễ dàng** - Xóa profile chỉ với một lần nhấp

### 🌐 Quản lý Kết nối
- **Kết nối/ngắt kết nối một chạm**
- **Nhiều chế độ kết nối**:
  - Chế độ tiêu chuẩn
  - Chế độ ổn định (Persistent TUN)
  - Chế độ tự động kết nối lại
- **Giám sát trạng thái thời gian thực**
- **Tự động kết nối lại** khi có vấn đề về mạng
- **Tích hợp system tray** - Điều khiển VPN từ biểu tượng tray

### 📊 Giám sát & Thông tin
- **Hiển thị địa chỉ IP công khai** (trước và sau khi kết nối VPN)
- **Thông tin ISP** với chi tiết vị trí
- **Giám sát băng thông theo thời gian thực** (Tốc độ tải xuống/tải lên)
- **Thống kê kết nối**
- **Nhật ký hoạt động** với các sự kiện chi tiết
- **Quản lý phiên làm việc**

### 🌍 Hỗ trợ Đa ngôn ngữ
OVBox hỗ trợ 14 ngôn ngữ:
- 🇺🇸 English (Tiếng Anh)
- 🇻🇳 Tiếng Việt
- 🇮🇩 Bahasa Indonesia
- 🇨🇳 中文 (Tiếng Trung Giản thể)
- 🇰🇷 한국어 (Tiếng Hàn)
- 🇯🇵 日本語 (Tiếng Nhật)
- 🇫🇷 Français (Tiếng Pháp)
- 🇩🇪 Deutsch (Tiếng Đức)
- 🇪🇸 Español (Tiếng Tây Ban Nha)
- 🇹🇭 ภาษาไทย (Tiếng Thái)
- 🇲🇾 Bahasa Melayu (Tiếng Mã Lai)
- 🇷🇺 Русский (Tiếng Nga)
- 🇵🇭 Filipino (Tiếng Philippines)
- 🇵🇹 Português (Tiếng Bồ Đào Nha)

### 🎨 Giao diện Người dùng
- **Giao diện tối hiện đại** - Dễ nhìn, không gây mỏi mắt
- **Thiết kế responsive** - Thích ứng với nhiều kích thước cửa sổ
- **Hiệu ứng mượt mà** - Trải nghiệm người dùng được đánh bóng
- **Hỗ trợ system tray** - Thu nhỏ xuống tray
- **Thông báo native**

## 📦 Yêu cầu

### Yêu cầu Hệ thống
- **Hệ điều hành**: Linux (Ubuntu, Debian, Fedora, Arch, v.v.)
- **OpenVPN 3**: Phải được cài đặt trên hệ thống
- **Node.js**: 14.x trở lên (cho phát triển)

### Cài đặt OpenVPN 3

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

## 🚀 Cài đặt

### Tùy chọn 1: Tải xuống File Binary Đã Build (Khuyến nghị)
1. Truy cập trang [Releases](../../releases)
2. Tải xuống file `.AppImage` hoặc `.deb` mới nhất
3. Cấp quyền thực thi và chạy:
```bash
chmod +x OVBox-*.AppImage
./OVBox-*.AppImage
```

### Tùy chọn 2: Build từ Mã nguồn
```bash
# Clone repository
git clone https://github.com/yourusername/ovbox.git
cd ovbox

# Cài đặt dependencies
npm install

# Chạy ứng dụng
npm start

# Build để phân phối
npm run build
```

## 📖 Sử dụng

### Nhập Cấu hình VPN
1. Nhấp nút **"Nhập Cấu hình"** hoặc dùng menu `File → Nhập Cấu hình`
2. Chọn file cấu hình `.ovpn` của bạn
3. Nếu yêu cầu xác thực, nhập username và password
4. Cấu hình sẽ được import và sẵn sàng sử dụng

### Kết nối VPN
1. Chọn một profile từ lưới
2. Chọn chế độ kết nối (khuyến nghị dùng Stable Mode)
3. Nhấp **"Connect"**
4. Đợi kết nối được thiết lập
5. Theo dõi địa chỉ IP mới và băng thông

### Quản lý Cấu hình
- **Xóa**: Nhấp vào biểu tượng thùng rác trên card profile
- **Làm mới**: Nhấp nút refresh để tải lại profiles
- **Xem chi tiết**: Chọn profile để xem thông tin kết nối

### System Tray
- **Double-click**: Hiện/Ẩn cửa sổ chính
- **Right-click**: Truy cập menu thao tác nhanh
- **Tooltip**: Xem trạng thái kết nối và thống kê

## 🔧 Cấu hình

### Vị trí File Cấu hình
Cấu hình đã nhập được lưu trữ tại:
```
~/.config/openvpn3/
```

### Lưu trữ Thông tin Đăng nhập
Thông tin xác thực được lưu trữ an toàn tại:
```
<thư-mục-profile>/<tên-profile>-pass.txt
```

### Profile Đã chỉnh sửa
OVBox tạo phiên bản đã chỉnh sửa của profile để đảm bảo tương thích:
```
<thư-mục-profile>/<tên-profile>-modified.ovpn
```

## 🛠️ Khắc phục Sự cố

### Vấn đề Kết nối
- **Xác thực thất bại**: Import lại profile và kiểm tra thông tin đăng nhập
- **Không thể kết nối**: Đảm bảo OpenVPN 3 đã được cài đặt và đang chạy
- **Ngắt kết nối ngay lập tức**: Kiểm tra xem profile có chỉ thị không được hỗ trợ không

### Vấn đề Cấu hình
- **Cấu hình không hiển thị**: Nhấp nút refresh
- **Import thất bại**: Kiểm tra xem file .ovpn có hợp lệ không
- **Lỗi Compress**: OVBox tự động loại bỏ các chỉ thị compress không được hỗ trợ

### Lỗi Thường gặp
```bash
# Kiểm tra trạng thái OpenVPN 3
openvpn3 sessions-list

# Xem logs
openvpn3 log --session-path <đường-dẫn>

# Khởi động lại dịch vụ OpenVPN 3
sudo systemctl restart openvpn3
```

## 🤝 Đóng góp

Chúng tôi hoan nghênh mọi đóng góp! Vui lòng tạo Pull Request.

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/TinhNangTuyetVoi`)
3. Commit thay đổi (`git commit -m 'Thêm tính năng tuyệt vời'`)
4. Push lên branch (`git push origin feature/TinhNangTuyetVoi`)
5. Mở Pull Request

## 📄 Giấy phép

Dự án này được cấp phép theo Giấy phép MIT - xem file [LICENSE](LICENSE) để biết chi tiết.

## 🙏 Lời cảm ơn

- Được xây dựng với [Electron.js](https://www.electronjs.org/)
- Sử dụng [OpenVPN 3 Linux](https://github.com/OpenVPN/openvpn3-linux)
- Thiết kế icon lấy cảm hứng từ thẩm mỹ VPN hiện đại

## 📞 Hỗ trợ

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Email**: support@ovbox.tech

---

<p align="center">
  Được tạo với ❤️ bởi Đội ngũ OVBox
</p>
