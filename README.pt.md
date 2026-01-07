# OVBox - Gerenciador Moderno de OpenVPN 3

<p align="center">
  <img src="i.png" alt="Logo OVBox" width="128" height="128">
</p>

<p align="center">
  <strong>Um gerenciador GUI bonito e moderno para OpenVPN 3 no Linux</strong>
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

## 📋 Visão Geral

**OVBox** é uma interface gráfica moderna e fácil de usar para gerenciar conexões OpenVPN 3 no Linux. Construído com Electron.js, fornece uma maneira intuitiva de importar, gerenciar e conectar-se a perfis VPN com suporte para autenticação, monitoramento em tempo real e múltiplos idiomas.

## ✨ Recursos

### 🔐 Gerenciamento de Perfis
- **Importar perfis OpenVPN** (arquivos .ovpn)
- **Detecção automática** de requisitos de autenticação
- **Armazenamento de credenciais** - Digite usuário/senha uma vez durante a importação
- **Limpeza automática** - Remove diretivas não suportadas (compress, comp-lzo)
- **Layout em grade** - Exibição bonita e compacta de perfis
- **Exclusão fácil** - Remova perfis com um clique

### 🌐 Gerenciamento de Conexões
- **Conectar/desconectar com um clique**
- **Múltiplos modos de conexão**:
  - Modo Padrão
  - Modo Estável (TUN Persistente)
  - Modo de Reconexão Automática
- **Monitoramento de status em tempo real**
- **Reconexão automática** em problemas de rede
- **Integração com bandeja do sistema** - Controle a VPN pelo ícone da bandeja

### 📊 Monitoramento e Informações
- **Exibição de endereço IP público** (antes e depois da conexão VPN)
- **Informações do ISP** com detalhes de localização
- **Monitoramento de largura de banda em tempo real** (Velocidades de download/upload)
- **Estatísticas de conexão**
- **Logs de atividade** com eventos detalhados
- **Gerenciamento de sessões**

### 🌍 Suporte Multi-idioma
OVBox suporta 14 idiomas:
- 🇺🇸 English (Inglês)
- 🇻🇳 Tiếng Việt (Vietnamita)
- 🇮🇩 Bahasa Indonesia (Indonésio)
- 🇨🇳 中文 (Chinês Simplificado)
- 🇰🇷 한국어 (Coreano)
- 🇯🇵 日本語 (Japonês)
- 🇫🇷 Français (Francês)
- 🇩🇪 Deutsch (Alemão)
- 🇪🇸 Español (Espanhol)
- 🇹🇭 ภาษาไทย (Tailandês)
- 🇲🇾 Bahasa Melayu (Malaio)
- 🇷🇺 Русский (Russo)
- 🇵🇭 Filipino (Tagalo)
- 🇵🇹 Português

### 🎨 Interface do Usuário
- **Tema escuro moderno** - Confortável para os olhos
- **Design responsivo** - Adapta-se a diferentes tamanhos de janela
- **Animações suaves** - Experiência de usuário refinada
- **Suporte à bandeja do sistema** - Minimizar para bandeja
- **Notificações nativas**

## 📦 Requisitos

### Requisitos do Sistema
- **Sistema Operacional**: Linux (Ubuntu, Debian, Fedora, Arch, etc.)
- **OpenVPN 3**: Deve estar instalado no seu sistema
- **Node.js**: 14.x ou superior (para desenvolvimento)

### Instalação do OpenVPN 3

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

## 🚀 Instalação

### Opção 1: Baixar Binário Pré-compilado (Recomendado)
1. Acesse a página de [Releases](../../releases)
2. Baixe o último arquivo `.AppImage` ou `.deb`
3. Torne-o executável e execute:
```bash
chmod +x OVBox-*.AppImage
./OVBox-*.AppImage
```

### Opção 2: Compilar do Código Fonte
```bash
# Clonar o repositório
git clone https://github.com/yourusername/ovbox.git
cd ovbox

# Instalar dependências
npm install

# Executar a aplicação
npm start

# Compilar para distribuição
npm run build
```

## 📖 Uso

### Importar um Perfil VPN
1. Clique no botão **"Import Profile"** ou use o menu `File → Import Profile`
2. Selecione seu arquivo de configuração `.ovpn`
3. Se autenticação for necessária, digite usuário e senha
4. O perfil será importado e estará pronto para uso

### Conectar à VPN
1. Selecione um perfil da grade
2. Escolha o modo de conexão (Modo Estável é recomendado)
3. Clique em **"Connect"**
4. Aguarde a conexão ser estabelecida
5. Monitore seu novo endereço IP e largura de banda

### Gerenciar Perfis
- **Excluir**: Clique no ícone de lixeira no card do perfil
- **Atualizar**: Clique no botão de atualização para recarregar perfis
- **Ver Detalhes**: Selecione um perfil para ver informações de conexão

### Bandeja do Sistema
- **Clique duplo**: Mostrar/Ocultar janela principal
- **Clique direito**: Acessar menu de ações rápidas
- **Dica**: Ver status de conexão e estatísticas

## 🔧 Configuração

### Localização dos Arquivos de Perfil
Os perfis importados são armazenados em:
```
~/.config/openvpn3/
```

### Armazenamento de Credenciais
As credenciais de autenticação são armazenadas com segurança em:
```
<diretório-perfil>/<nome-perfil>-pass.txt
```

### Perfis Modificados
OVBox cria versões modificadas de perfis para garantir compatibilidade:
```
<diretório-perfil>/<nome-perfil>-modified.ovpn
```

## 🛠️ Solução de Problemas

### Problemas de Conexão
- **Autenticação falhou**: Reimporte o perfil e verifique as credenciais
- **Não é possível conectar**: Certifique-se de que o OpenVPN 3 está instalado e em execução
- **Desconecta imediatamente**: Verifique se o perfil possui diretivas não suportadas

### Problemas de Perfil
- **Perfil não aparece**: Clique no botão de atualização
- **Importação falhou**: Verifique se o arquivo .ovpn é válido
- **Erros de compressão**: OVBox remove automaticamente diretivas de compressão não suportadas

### Erros Comuns
```bash
# Verificar status do OpenVPN 3
openvpn3 sessions-list

# Ver logs
openvpn3 log --session-path <caminho>

# Reiniciar serviço OpenVPN 3
sudo systemctl restart openvpn3
```

## 🤝 Contribuir

Contribuições são bem-vindas! Sinta-se à vontade para enviar um Pull Request.

1. Faça fork do repositório
2. Crie seu branch de recurso (`git checkout -b feature/RecursoIncrivel`)
3. Faça commit das suas alterações (`git commit -m 'Adicionar algum recurso incrível'`)
4. Faça push para o branch (`git push origin feature/RecursoIncrivel`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - consulte o arquivo [LICENSE](LICENSE) para detalhes.

## 🙏 Agradecimentos

- Construído com [Electron.js](https://www.electronjs.org/)
- Usa [OpenVPN 3 Linux](https://github.com/OpenVPN/openvpn3-linux)
- Design do ícone inspirado na estética VPN moderna

## 📞 Suporte

- **Issues**: [GitHub Issues](../../issues)
- **Discussions**: [GitHub Discussions](../../discussions)
- **Email**: support@ovbox.tech

---

<p align="center">
  Feito com ❤️ pela Equipe OVBox
</p>
