# OVBox - 现代 OpenVPN 3 GUI 管理器

<p align="center">
  <img src="i.png" alt="OVBox Logo" width="128" height="128">
</p>

<p align="center">
  <strong>适用于 Linux 的简洁、实用的 OpenVPN 3 GUI 管理器</strong>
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

## 📋 概述

**OVBox** 是一个现代化、用户友好的图形界面，用于管理 Linux 上的 OpenVPN 3 连接。使用 Electron.js 构建，它提供了一种直观的方式来导入、管理和连接到 VPN 配置文件，支持身份验证、实时监控和多语言支持。

## ✨ 特性

### 🔐 配置文件管理
- **导入 OpenVPN 配置文件** (.ovpn 文件)
- **自动检测** 身份验证要求
- **凭据存储** - 导入时输入一次用户名/密码
- **自动清理** - 删除不支持的指令（compress、comp-lzo）
- **网格布局** - 紧凑的配置文件显示
- **轻松删除** - 一键删除配置文件

### 🌐 连接管理
- **一键连接/断开**
- **多种连接模式**：
  - 标准模式
  - 稳定模式（持久 TUN）
  - 自动重连模式
- **实时状态监控**
- **自动重连** 网络问题时
- **系统托盘集成** - 从托盘图标控制 VPN

### 📊 监控与信息
- **公共 IP 地址显示**（VPN 连接前后）
- **ISP 信息** 包含位置详情
- **实时带宽监控**（下载/上传速度）
- **连接统计**
- **活动日志** 包含详细事件
- **会话管理**

### 🌍 多语言支持
OVBox 支持 14 种语言：
- 🇺🇸 English（英语）
- 🇻🇳 Tiếng Việt（越南语）
- 🇮🇩 Bahasa Indonesia（印尼语）
- 🇨🇳 中文（简体中文）
- 🇰🇷 한국어（韩语）
- 🇯🇵 日本語（日语）
- 🇫🇷 Français（法语）
- 🇩🇪 Deutsch（德语）
- 🇪🇸 Español（西班牙语）
- 🇹🇭 ภาษาไทย（泰语）
- 🇲🇾 Bahasa Melayu（马来语）
- 🇷🇺 Русский（俄语）
- 🇵🇭 Filipino（菲律宾语）
- 🇵🇹 Português（葡萄牙语）

### 🎨 用户界面
- **现代暗色主题** - 护眼
- **响应式设计** - 适应不同窗口大小
- **流畅动画** - 精致的用户体验
- **系统托盘支持** - 最小化到托盘
- **原生通知**

## 📦 系统要求

### 系统要求
- **操作系统**：Linux（Ubuntu、Debian、Fedora、Arch 等）
- **OpenVPN 3**：必须安装在系统上
- **Node.js**：14.x 或更高版本（用于开发）

### 安装 OpenVPN 3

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

## 🚀 安装

### 选项 1：下载预构建二进制文件（推荐）
1. 访问 [Releases](../../releases) 页面
2. 下载最新的 `.AppImage` 或 `.deb` 文件
3. 设置可执行权限并运行：
```bash
chmod +x OVBox-*.AppImage
./OVBox-*.AppImage
```

### 选项 2：从源代码构建
```bash
# 克隆仓库
git clone https://github.com/yourusername/ovbox.git
cd ovbox

# 安装依赖
npm install

# 运行应用
npm start

# 构建分发包
npm run build
```

## 📖 使用方法

### 导入 VPN 配置文件
1. 点击 **"Import Profile"** 按钮或使用 `File → Import Profile` 菜单
2. 选择您的 `.ovpn` 配置文件
3. 如果需要身份验证，输入用户名和密码
4. 配置文件将被导入并准备使用

### 连接到 VPN
1. 从网格中选择一个配置文件
2. 选择连接模式（推荐稳定模式）
3. 点击 **"Connect"**
4. 等待连接建立
5. 监控您的新 IP 地址和带宽

### 管理配置文件
- **删除**：点击配置文件卡片上的垃圾桶图标
- **刷新**：点击刷新按钮重新加载配置文件
- **查看详情**：选择配置文件查看连接信息

### 系统托盘
- **双击**：显示/隐藏主窗口
- **右键**：访问快速操作菜单
- **工具提示**：查看连接状态和统计信息

## 🔧 配置

### 配置文件位置
导入的配置文件存储在：
```
~/.config/openvpn3/
```

### 凭据存储
身份验证凭据安全存储在：
```
<配置文件目录>/<配置文件名>-pass.txt
```

### 修改的配置文件
OVBox 创建修改版本的配置文件以确保兼容性：
```
<配置文件目录>/<配置文件名>-modified.ovpn
```

## 🛠️ 故障排除

### 连接问题
- **身份验证失败**：重新导入配置文件并检查凭据
- **无法连接**：确保 OpenVPN 3 已安装并正在运行
- **立即断开**：检查配置文件是否有不支持的指令

### 配置文件问题
- **配置文件未显示**：点击刷新按钮
- **导入失败**：检查 .ovpn 文件是否有效
- **压缩错误**：OVBox 自动删除不支持的压缩指令

### 常见错误
```bash
# 检查 OpenVPN 3 状态
openvpn3 sessions-list

# 查看日志
openvpn3 log --session-path <路径>

# 重启 OpenVPN 3 服务
sudo systemctl restart openvpn3
```

## 🤝 贡献

欢迎贡献！请随时提交拉取请求。

1. Fork 仓库
2. 创建功能分支（`git checkout -b feature/AmazingFeature`）
3. 提交更改（`git commit -m '添加某个功能'`）
4. 推送到分支（`git push origin feature/AmazingFeature`）
5. 打开拉取请求

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件。

## 🙏 致谢

- 使用 [Electron.js](https://www.electronjs.org/) 构建
- 使用 [OpenVPN 3 Linux](https://github.com/OpenVPN/openvpn3-linux)
- 图标设计灵感来自现代 VPN 美学

## 📞 支持

- **Issues**：[GitHub Issues](../../issues)
- **Discussions**：[GitHub Discussions](../../discussions)
- **Email**: support@ovbox.tech

---

<p align="center">
  由 OVBox 团队用 ❤️ 制作
</p>
