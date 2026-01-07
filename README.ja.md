# OVBox - モダンな OpenVPN 3 マネージャー

<p align="center">
  <img src="i.png" alt="OVBox ロゴ" width="128" height="128">
</p>

<p align="center">
  <strong>Linux 用のシンプルでモダンな OpenVPN 3 GUI マネージャー</strong>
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

## 📋 概要

**OVBox** は、Linux で OpenVPN 3 接続を管理するための、モダンで使いやすいグラフィカルインターフェースです。Electron.js で構築され、認証、リアルタイム監視、多言語サポートを備えた VPN プロファイルのインポート、管理、接続を直感的に行えます。

## ✨ 機能

### 🔐 プロファイル管理
- **OpenVPN プロファイルのインポート** (.ovpn ファイル)
- **自動検出** 認証要件の
- **認証情報の保存** - インポート時にユーザー名/パスワードを一度入力
- **自動クリーンアップ** - サポートされていないディレクティブを削除 (compress, comp-lzo)
- **グリッドレイアウト** - 美しくコンパクトなプロファイル表示
- **簡単な削除** - ワンクリックでプロファイルを削除

### 🌐 接続管理
- **ワンクリック接続/切断**
- **複数の接続モード**:
  - 標準モード
  - 安定モード (永続的 TUN)
  - 自動再接続モード
- **リアルタイムステータス監視**
- **自動再接続** ネットワーク問題時に
- **システムトレイ統合** - トレイアイコンから VPN を制御

### 📊 監視と情報
- **パブリック IP アドレス表示** (VPN 接続前後)
- **ISP 情報** 位置情報の詳細付き
- **リアルタイム帯域幅監視** (ダウンロード/アップロード速度)
- **接続統計**
- **アクティビティログ** 詳細なイベント付き
- **セッション管理**

### 🌍 多言語サポート
OVBox は 14 言語をサポート:
- 🇺🇸 English (英語)
- 🇻🇳 Tiếng Việt (ベトナム語)
- 🇮🇩 Bahasa Indonesia (インドネシア語)
- 🇨🇳 中文 (簡体字中国語)
- 🇰🇷 한국어 (韓国語)
- 🇯🇵 日本語
- 🇫🇷 Français (フランス語)
- 🇩🇪 Deutsch (ドイツ語)
- 🇪🇸 Español (スペイン語)
- 🇹🇭 ภาษาไทย (タイ語)
- 🇲🇾 Bahasa Melayu (マレー語)
- 🇷🇺 Русский (ロシア語)
- 🇵🇭 Filipino (タガログ語)
- 🇵🇹 Português (ポルトガル語)

### 🎨 ユーザーインターフェース
- **モダンなダークテーマ** - 目に優しい
- **レスポンシブデザイン** - 異なるウィンドウサイズに適応
- **スムーズなアニメーション** - 洗練されたユーザー体験
- **システムトレイサポート** - トレイに最小化
- **ネイティブ通知**

## 📦 要件

### システム要件
- **オペレーティングシステム**: Linux (Ubuntu, Debian, Fedora, Arch など)
- **OpenVPN 3**: システムにインストールされている必要があります
- **Node.js**: 14.x 以上 (開発用)

### OpenVPN 3 のインストール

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

## 🚀 インストール

### オプション 1: ビルド済みバイナリをダウンロード (推奨)
1. [Releases](../../releases) ページに移動
2. 最新の `.AppImage` または `.deb` ファイルをダウンロード
3. 実行可能にして実行:
```bash
chmod +x OVBox-*.AppImage
./OVBox-*.AppImage
```

### オプション 2: ソースコードからビルド
```bash
# リポジトリをクローン
git clone https://github.com/yourusername/ovbox.git
cd ovbox

# 依存関係をインストール
npm install

# アプリケーションを実行
npm start

# 配布用にビルド
npm run build
```

## 📖 使用方法

### VPN プロファイルのインポート
1. **"Import Profile"** ボタンをクリックするか、`File → Import Profile` メニューを使用
2. `.ovpn` 設定ファイルを選択
3. 認証が必要な場合、ユーザー名とパスワードを入力
4. プロファイルがインポートされ、使用準備完了

### VPN に接続
1. グリッドからプロファイルを選択
2. 接続モードを選択 (安定モード推奨)
3. **"Connect"** をクリック
4. 接続が確立されるまで待機
5. 新しい IP アドレスと帯域幅を監視

### プロファイルの管理
- **削除**: プロファイルカードのゴミ箱アイコンをクリック
- **更新**: 更新ボタンをクリックしてプロファイルを再読み込み
- **詳細表示**: プロファイルを選択して接続情報を表示

### システムトレイ
- **ダブルクリック**: メインウィンドウの表示/非表示
- **右クリック**: クイックアクションメニューにアクセス
- **ツールチップ**: 接続状態と統計を表示

## 🔧 設定

### プロファイルファイルの場所
インポートされたプロファイルは以下に保存:
```
~/.config/openvpn3/
```

### 認証情報の保存
認証情報は安全に保存:
```
<プロファイル-ディレクトリ>/<プロファイル名>-pass.txt
```

### 変更されたプロファイル
OVBox は互換性を確保するために変更されたプロファイルバージョンを作成:
```
<プロファイル-ディレクトリ>/<プロファイル名>-modified.ovpn
```

## 🛠️ トラブルシューティング

### 接続の問題
- **認証失敗**: プロファイルを再インポートして認証情報を確認
- **接続できない**: OpenVPN 3 がインストールされ実行中であることを確認
- **すぐに切断される**: プロファイルにサポートされていないディレクティブがないか確認

### プロファイルの問題
- **プロファイルが表示されない**: 更新ボタンをクリック
- **インポート失敗**: .ovpn ファイルが有効か確認
- **圧縮エラー**: OVBox はサポートされていない圧縮ディレクティブを自動的に削除

### 一般的なエラー
```bash
# OpenVPN 3 の状態を確認
openvpn3 sessions-list

# ログを表示
openvpn3 log --session-path <パス>

# OpenVPN 3 サービスを再起動
sudo systemctl restart openvpn3
```

## 🤝 貢献

貢献を歓迎します！お気軽にプルリクエストを提出してください。

1. リポジトリをフォーク
2. フィーチャーブランチを作成 (`git checkout -b feature/素晴らしい機能`)
3. 変更をコミット (`git commit -m '素晴らしい機能を追加'`)
4. ブランチにプッシュ (`git push origin feature/素晴らしい機能`)
5. プルリクエストを開く

## 📄 ライセンス

このプロジェクトは MIT ライセンスの下でライセンスされています - 詳細は [LICENSE](LICENSE) ファイルを参照してください。

## 🙏 謝辞

- [Electron.js](https://www.electronjs.org/) で構築
- [OpenVPN 3 Linux](https://github.com/OpenVPN/openvpn3-linux) を使用
- アイコンデザインはモダンな VPN 美学にインスパイア

## 📞 サポート

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Email**: support@ovbox.tech

---

<p align="center">
  ❤️ を込めて OVBox チームが作成
</p>
