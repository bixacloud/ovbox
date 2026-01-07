# OVBox - 현대적인 OpenVPN 3 관리자

<p align="center">
  <img src="i.png" alt="OVBox 로고" width="128" height="128">
</p>

<p align="center">
  <strong>Linux용 아름답고 현대적인 OpenVPN 3 GUI 관리자</strong>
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

## 📋 개요

**OVBox**는 Linux에서 OpenVPN 3 연결을 관리하기 위한 현대적이고 사용하기 쉬운 그래픽 인터페이스입니다. Electron.js로 구축되어 인증, 실시간 모니터링 및 다국어 지원을 갖춘 VPN 프로필을 가져오고 관리하며 연결하는 직관적인 방법을 제공합니다.

## ✨ 기능

### 🔐 프로필 관리
- **OpenVPN 프로필 가져오기** (.ovpn 파일)
- **자동 감지** 인증 요구사항
- **자격 증명 저장** - 가져오기 시 사용자명/비밀번호 한 번만 입력
- **자동 정리** - 지원되지 않는 지시문 제거 (compress, comp-lzo)
- **그리드 레이아웃** - 아름답고 컴팩트한 프로필 디스플레이
- **쉬운 삭제** - 원클릭으로 프로필 제거

### 🌐 연결 관리
- **원클릭 연결/연결 해제**
- **여러 연결 모드**:
  - 표준 모드
  - 안정 모드 (영구 TUN)
  - 자동 재연결 모드
- **실시간 상태 모니터링**
- **자동 재연결** 네트워크 문제 시
- **시스템 트레이 통합** - 트레이 아이콘에서 VPN 제어

### 📊 모니터링 및 정보
- **공개 IP 주소 표시** (VPN 연결 전후)
- **ISP 정보** 위치 세부정보 포함
- **실시간 대역폭 모니터링** (다운로드/업로드 속도)
- **연결 통계**
- **활동 로그** 상세 이벤트 포함
- **세션 관리**

### 🌍 다국어 지원
OVBox는 14개 언어 지원:
- 🇺🇸 English (영어)
- 🇻🇳 Tiếng Việt (베트남어)
- 🇮🇩 Bahasa Indonesia (인도네시아어)
- 🇨🇳 中文 (중국어 간체)
- 🇰🇷 한국어
- 🇯🇵 日本語 (일본어)
- 🇫🇷 Français (프랑스어)
- 🇩🇪 Deutsch (독일어)
- 🇪🇸 Español (스페인어)
- 🇹🇭 ภาษาไทย (태국어)
- 🇲🇾 Bahasa Melayu (말레이어)
- 🇷🇺 Русский (러시아어)
- 🇵🇭 Filipino (타갈로그어)
- 🇵🇹 Português (포르투갈어)

### 🎨 사용자 인터페이스
- **현대적인 다크 테마** - 눈에 편안함
- **반응형 디자인** - 다양한 창 크기에 적응
- **부드러운 애니메이션** - 세련된 사용자 경험
- **시스템 트레이 지원** - 트레이로 최소화
- **네이티브 알림**

## 📦 요구사항

### 시스템 요구사항
- **운영 체제**: Linux (Ubuntu, Debian, Fedora, Arch 등)
- **OpenVPN 3**: 시스템에 설치되어 있어야 함
- **Node.js**: 14.x 이상 (개발용)

### OpenVPN 3 설치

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

## 🚀 설치

### 옵션 1: 미리 빌드된 바이너리 다운로드 (권장)
1. [Releases](../../releases) 페이지로 이동
2. 최신 `.AppImage` 또는 `.deb` 파일 다운로드
3. 실행 가능하게 만들고 실행:
```bash
chmod +x OVBox-*.AppImage
./OVBox-*.AppImage
```

### 옵션 2: 소스 코드에서 빌드
```bash
# 저장소 클론
git clone https://github.com/yourusername/ovbox.git
cd ovbox

# 종속성 설치
npm install

# 애플리케이션 실행
npm start

# 배포용 빌드
npm run build
```

## 📖 사용법

### VPN 프로필 가져오기
1. **"Import Profile"** 버튼을 클릭하거나 `File → Import Profile` 메뉴 사용
2. `.ovpn` 구성 파일 선택
3. 인증이 필요한 경우 사용자명과 비밀번호 입력
4. 프로필이 가져와지고 사용 준비 완료

### VPN에 연결
1. 그리드에서 프로필 선택
2. 연결 모드 선택 (안정 모드 권장)
3. **"Connect"** 클릭
4. 연결이 설정될 때까지 대기
5. 새 IP 주소 및 대역폭 모니터링

### 프로필 관리
- **삭제**: 프로필 카드의 휴지통 아이콘 클릭
- **새로고침**: 새로고침 버튼을 클릭하여 프로필 다시 로드
- **세부정보 보기**: 프로필을 선택하여 연결 정보 보기

### 시스템 트레이
- **더블 클릭**: 메인 창 표시/숨기기
- **오른쪽 클릭**: 빠른 작업 메뉴 액세스
- **툴팁**: 연결 상태 및 통계 보기

## 🔧 구성

### 프로필 파일 위치
가져온 프로필은 다음에 저장됨:
```
~/.config/openvpn3/
```

### 자격 증명 저장
인증 자격 증명은 안전하게 저장됨:
```
<프로필-디렉토리>/<프로필명>-pass.txt
```

### 수정된 프로필
OVBox는 호환성을 보장하기 위해 수정된 프로필 버전을 생성:
```
<프로필-디렉토리>/<프로필명>-modified.ovpn
```

## 🛠️ 문제 해결

### 연결 문제
- **인증 실패**: 프로필을 다시 가져오고 자격 증명 확인
- **연결할 수 없음**: OpenVPN 3이 설치되고 실행 중인지 확인
- **즉시 연결 해제됨**: 프로필에 지원되지 않는 지시문이 있는지 확인

### 프로필 문제
- **프로필이 표시되지 않음**: 새로고침 버튼 클릭
- **가져오기 실패**: .ovpn 파일이 유효한지 확인
- **압축 오류**: OVBox는 지원되지 않는 압축 지시문을 자동으로 제거

### 일반적인 오류
```bash
# OpenVPN 3 상태 확인
openvpn3 sessions-list

# 로그 보기
openvpn3 log --session-path <경로>

# OpenVPN 3 서비스 재시작
sudo systemctl restart openvpn3
```

## 🤝 기여

기여를 환영합니다! 풀 리퀘스트를 자유롭게 제출해주세요.

1. 저장소 포크
2. 기능 브랜치 생성 (`git checkout -b feature/멋진기능`)
3. 변경사항 커밋 (`git commit -m '멋진 기능 추가'`)
4. 브랜치에 푸시 (`git push origin feature/멋진기능`)
5. 풀 리퀘스트 열기

## 📄 라이선스

이 프로젝트는 MIT 라이선스에 따라 라이선스가 부여됩니다 - 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 🙏 감사의 말

- [Electron.js](https://www.electronjs.org/)로 구축
- [OpenVPN 3 Linux](https://github.com/OpenVPN/openvpn3-linux) 사용
- 아이콘 디자인은 현대적인 VPN 미학에서 영감을 받음

## 📞 지원

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Email**: support@ovbox.tech

---

<p align="center">
  ❤️로 만든 OVBox 팀
</p>
