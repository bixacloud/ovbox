# OVBox - Gestor Moderno de OpenVPN 3

<p align="center">
  <img src="i.png" alt="Logo OVBox" width="128" height="128">
</p>

<p align="center">
  <strong>Un gestor GUI funcional y moderno para OpenVPN 3 en Linux</strong>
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

## 📋 Descripción General

**OVBox** es una interfaz gráfica moderna y fácil de usar para gestionar conexiones OpenVPN 3 en Linux. Construido con Electron.js, proporciona una forma intuitiva de importar, gestionar y conectarse a perfiles VPN con soporte para autenticación, monitoreo en tiempo real y múltiples idiomas.

## ✨ Características

### 🔐 Gestión de Perfiles
- **Importar perfiles OpenVPN** (archivos .ovpn)
- **Detección automática** de requisitos de autenticación
- **Almacenamiento de credenciales** - Ingrese usuario/contraseña una vez durante la importación
- **Limpieza automática** - Elimina directivas no compatibles (compress, comp-lzo)
- **Diseño de cuadrícula** - Visualización hermosa y compacta de perfiles
- **Eliminación fácil** - Elimine perfiles con un clic

### 🌐 Gestión de Conexiones
- **Conectar/desconectar con un clic**
- **Múltiples modos de conexión**:
  - Modo Estándar
  - Modo Estable (TUN Persistente)
  - Modo de Reconexión Automática
- **Monitoreo de estado en tiempo real**
- **Reconexión automática** ante problemas de red
- **Integración con bandeja del sistema** - Controle la VPN desde el icono de la bandeja

### 📊 Monitoreo e Información
- **Visualización de dirección IP pública** (antes y después de la conexión VPN)
- **Información del ISP** con detalles de ubicación
- **Monitoreo de ancho de banda en tiempo real** (Velocidades de descarga/subida)
- **Estadísticas de conexión**
- **Registros de actividad** con eventos detallados
- **Gestión de sesiones**

### 🌍 Soporte Multiidioma
OVBox admite 14 idiomas:
- 🇺🇸 English (Inglés)
- 🇻🇳 Tiếng Việt (Vietnamita)
- 🇮🇩 Bahasa Indonesia (Indonesio)
- 🇨🇳 中文 (Chino Simplificado)
- 🇰🇷 한국어 (Coreano)
- 🇯🇵 日本語 (Japonés)
- 🇫🇷 Français (Francés)
- 🇩🇪 Deutsch (Alemán)
- 🇪🇸 Español
- 🇹🇭 ภาษาไทย (Tailandés)
- 🇲🇾 Bahasa Melayu (Malayo)
- 🇷🇺 Русский (Ruso)
- 🇵🇭 Filipino (Tagalo)
- 🇵🇹 Português (Portugués)

### 🎨 Interfaz de Usuario
- **Tema oscuro moderno** - Fácil para la vista
- **Diseño responsive** - Se adapta a diferentes tamaños de ventana
- **Animaciones suaves** - Experiencia de usuario pulida
- **Soporte de bandeja del sistema** - Minimizar a la bandeja
- **Notificaciones nativas**

## 📦 Requisitos

### Requisitos del Sistema
- **Sistema Operativo**: Linux (Ubuntu, Debian, Fedora, Arch, etc.)
- **OpenVPN 3**: Debe estar instalado en su sistema
- **Node.js**: 14.x o superior (para desarrollo)

### Instalación de OpenVPN 3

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

## 🚀 Instalación

### Opción 1: Descargar Binario Precompilado (Recomendado)
1. Vaya a la página de [Releases](../../releases)
2. Descargue el último archivo `.AppImage` o `.deb`
3. Hágalo ejecutable y ejecútelo:
```bash
chmod +x OVBox-*.AppImage
./OVBox-*.AppImage
```

### Opción 2: Compilar desde el Código Fuente
```bash
# Clonar el repositorio
git clone https://github.com/yourusername/ovbox.git
cd ovbox

# Instalar dependencias
npm install

# Ejecutar la aplicación
npm start

# Compilar para distribución
npm run build
```

## 📖 Uso

### Importar un Perfil VPN
1. Haga clic en el botón **"Import Profile"** o use el menú `File → Import Profile`
2. Seleccione su archivo de configuración `.ovpn`
3. Si se requiere autenticación, ingrese usuario y contraseña
4. El perfil se importará y estará listo para usar

### Conectarse a la VPN
1. Seleccione un perfil de la cuadrícula
2. Elija el modo de conexión (se recomienda Modo Estable)
3. Haga clic en **"Connect"**
4. Espere a que se establezca la conexión
5. Monitoree su nueva dirección IP y ancho de banda

### Gestionar Perfiles
- **Eliminar**: Haga clic en el icono de papelera en la tarjeta del perfil
- **Actualizar**: Haga clic en el botón de actualización para recargar perfiles
- **Ver Detalles**: Seleccione un perfil para ver información de conexión

### Bandeja del Sistema
- **Doble clic**: Mostrar/Ocultar ventana principal
- **Clic derecho**: Acceder al menú de acciones rápidas
- **Información**: Ver estado de conexión y estadísticas

## 🔧 Configuración

### Ubicación de Archivos de Perfil
Los perfiles importados se almacenan en:
```
~/.config/openvpn3/
```

### Almacenamiento de Credenciales
Las credenciales de autenticación se almacenan de forma segura en:
```
<directorio-perfil>/<nombre-perfil>-pass.txt
```

### Perfiles Modificados
OVBox crea versiones modificadas de perfiles para garantizar compatibilidad:
```
<directorio-perfil>/<nombre-perfil>-modified.ovpn
```

## 🛠️ Solución de Problemas

### Problemas de Conexión
- **Autenticación fallida**: Vuelva a importar el perfil y verifique las credenciales
- **No se puede conectar**: Asegúrese de que OpenVPN 3 esté instalado y en ejecución
- **Se desconecta inmediatamente**: Verifique si el perfil tiene directivas no compatibles

### Problemas de Perfil
- **El perfil no se muestra**: Haga clic en el botón de actualización
- **Importación fallida**: Verifique si el archivo .ovpn es válido
- **Errores de compresión**: OVBox elimina automáticamente las directivas de compresión no compatibles

### Errores Comunes
```bash
# Verificar estado de OpenVPN 3
openvpn3 sessions-list

# Ver registros
openvpn3 log --session-path <ruta>

# Reiniciar servicio OpenVPN 3
sudo systemctl restart openvpn3
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! No dude en enviar un Pull Request.

1. Haga fork del repositorio
2. Cree su rama de característica (`git checkout -b feature/CaracteristicaAsombrosa`)
3. Haga commit de sus cambios (`git commit -m 'Agregar alguna característica asombrosa'`)
4. Haga push a la rama (`git push origin feature/CaracteristicaAsombrosa`)
5. Abra un Pull Request

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - consulte el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- Construido con [Electron.js](https://www.electronjs.org/)
- Usa [OpenVPN 3 Linux](https://github.com/OpenVPN/openvpn3-linux)
- Diseño del icono inspirado en la estética VPN moderna

## 📞 Soporte

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Email**: support@ovbox.tech

---

<p align="center">
  Hecho con ❤️ por el Equipo OVBox
</p>
