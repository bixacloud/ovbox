# OVBox - Gestionnaire Moderne OpenVPN 3

<p align="center">
  <img src="i.png" alt="Logo OVBox" width="128" height="128">
</p>

<p align="center">
  <strong>Un gestionnaire GUI moderne et élégant pour OpenVPN 3 sur Linux</strong>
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

## 📋 Vue d'ensemble

**OVBox** est une interface graphique moderne et conviviale pour gérer les connexions OpenVPN 3 sur Linux. Construit avec Electron.js, il offre un moyen intuitif d'importer, gérer et se connecter aux profils VPN avec prise en charge de l'authentification, surveillance en temps réel et support multilingue.

## ✨ Fonctionnalités

### 🔐 Gestion des Profils
- **Importer des profils OpenVPN** (fichiers .ovpn)
- **Détection automatique** des exigences d'authentification
- **Stockage des identifiants** - Saisissez nom d'utilisateur/mot de passe une fois lors de l'importation
- **Nettoyage automatique** - Supprime les directives non prises en charge (compress, comp-lzo)
- **Disposition en grille** - Affichage élégant et compact des profils
- **Suppression facile** - Supprimez les profils en un clic

### 🌐 Gestion des Connexions
- **Connecter/déconnecter en un clic**
- **Plusieurs modes de connexion** :
  - Mode Standard
  - Mode Stable (TUN Persistant)
  - Mode de Reconnexion Automatique
- **Surveillance de l'état en temps réel**
- **Reconnexion automatique** en cas de problèmes réseau
- **Intégration de la barre système** - Contrôlez le VPN depuis l'icône de la barre

### 📊 Surveillance et Informations
- **Affichage de l'adresse IP publique** (avant et après la connexion VPN)
- **Informations FAI** avec détails de localisation
- **Surveillance de la bande passante en temps réel** (Vitesses de téléchargement/téléversement)
- **Statistiques de connexion**
- **Journaux d'activité** avec événements détaillés
- **Gestion des sessions**

### 🌍 Support Multilingue
OVBox prend en charge 14 langues :
- 🇺🇸 English (Anglais)
- 🇻🇳 Tiếng Việt (Vietnamien)
- 🇮🇩 Bahasa Indonesia (Indonésien)
- 🇨🇳 中文 (Chinois Simplifié)
- 🇰🇷 한국어 (Coréen)
- 🇯🇵 日本語 (Japonais)
- 🇫🇷 Français
- 🇩🇪 Deutsch (Allemand)
- 🇪🇸 Español (Espagnol)
- 🇹🇭 ภาษาไทย (Thaï)
- 🇲🇾 Bahasa Melayu (Malais)
- 🇷🇺 Русский (Russe)
- 🇵🇭 Filipino (Tagalog)
- 🇵🇹 Português (Portugais)

### 🎨 Interface Utilisateur
- **Thème sombre moderne** - Agréable pour les yeux
- **Design réactif** - S'adapte aux différentes tailles de fenêtre
- **Animations fluides** - Expérience utilisateur soignée
- **Support de la barre système** - Réduire dans la barre
- **Notifications natives**

## 📦 Prérequis

### Configuration Système
- **Système d'exploitation** : Linux (Ubuntu, Debian, Fedora, Arch, etc.)
- **OpenVPN 3** : Doit être installé sur votre système
- **Node.js** : 14.x ou supérieur (pour le développement)

### Installation d'OpenVPN 3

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

### Option 1 : Télécharger le Binaire Précompilé (Recommandé)
1. Accédez à la page [Releases](../../releases)
2. Téléchargez le dernier fichier `.AppImage` ou `.deb`
3. Rendez-le exécutable et lancez-le :
```bash
chmod +x OVBox-*.AppImage
./OVBox-*.AppImage
```

### Option 2 : Compiler depuis les Sources
```bash
# Cloner le dépôt
git clone https://github.com/yourusername/ovbox.git
cd ovbox

# Installer les dépendances
npm install

# Exécuter l'application
npm start

# Compiler pour la distribution
npm run build
```

## 📖 Utilisation

### Importer un Profil VPN
1. Cliquez sur le bouton **"Import Profile"** ou utilisez le menu `File → Import Profile`
2. Sélectionnez votre fichier de configuration `.ovpn`
3. Si l'authentification est requise, saisissez nom d'utilisateur et mot de passe
4. Le profil sera importé et prêt à l'emploi

### Se Connecter au VPN
1. Sélectionnez un profil dans la grille
2. Choisissez le mode de connexion (Mode Stable recommandé)
3. Cliquez sur **"Connect"**
4. Attendez que la connexion soit établie
5. Surveillez votre nouvelle adresse IP et bande passante

### Gérer les Profils
- **Supprimer** : Cliquez sur l'icône de corbeille sur la carte du profil
- **Actualiser** : Cliquez sur le bouton d'actualisation pour recharger les profils
- **Voir les Détails** : Sélectionnez un profil pour voir les informations de connexion

### Barre Système
- **Double-clic** : Afficher/Masquer la fenêtre principale
- **Clic droit** : Accéder au menu d'actions rapides
- **Info-bulle** : Voir l'état de connexion et les statistiques

## 🔧 Configuration

### Emplacement des Fichiers de Profil
Les profils importés sont stockés dans :
```
~/.config/openvpn3/
```

### Stockage des Identifiants
Les identifiants d'authentification sont stockés en toute sécurité dans :
```
<répertoire-profil>/<nom-profil>-pass.txt
```

### Profils Modifiés
OVBox crée des versions modifiées des profils pour garantir la compatibilité :
```
<répertoire-profil>/<nom-profil>-modified.ovpn
```

## 🛠️ Dépannage

### Problèmes de Connexion
- **Échec de l'authentification** : Réimportez le profil et vérifiez les identifiants
- **Impossible de se connecter** : Assurez-vous qu'OpenVPN 3 est installé et en cours d'exécution
- **Se déconnecte immédiatement** : Vérifiez si le profil contient des directives non prises en charge

### Problèmes de Profil
- **Le profil ne s'affiche pas** : Cliquez sur le bouton d'actualisation
- **Échec de l'importation** : Vérifiez si le fichier .ovpn est valide
- **Erreurs de compression** : OVBox supprime automatiquement les directives de compression non prises en charge

### Erreurs Courantes
```bash
# Vérifier l'état d'OpenVPN 3
openvpn3 sessions-list

# Voir les journaux
openvpn3 log --session-path <chemin>

# Redémarrer le service OpenVPN 3
sudo systemctl restart openvpn3
```

## 🤝 Contribuer

Les contributions sont les bienvenues ! N'hésitez pas à soumettre une Pull Request.

1. Forkez le dépôt
2. Créez votre branche de fonctionnalité (`git checkout -b feature/FonctionnaliteIncroyable`)
3. Committez vos modifications (`git commit -m 'Ajouter une fonctionnalité incroyable'`)
4. Poussez vers la branche (`git push origin feature/FonctionnaliteIncroyable`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT - consultez le fichier [LICENSE](LICENSE) pour plus de détails.

## 🙏 Remerciements

- Construit avec [Electron.js](https://www.electronjs.org/)
- Utilise [OpenVPN 3 Linux](https://github.com/OpenVPN/openvpn3-linux)
- Design d'icône inspiré de l'esthétique VPN moderne

## 📞 Support

- **Issues** : [GitHub Issues](../../issues)
- **Discussions** : [GitHub Discussions](../../discussions)
- **Email** : support@ovbox.tech

---

<p align="center">
  Fait avec ❤️ par l'Équipe OVBox
</p>
