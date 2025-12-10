# 📂 Estrutura do Projeto - AI Browser

## 🌳 Árvore de Arquivos

```
ai-browser/
│
├── 📄 package.json              # Configurações do projeto e dependências
├── 📄 package-lock.json         # Lock de versões das dependências
│
├── 🔧 main.js                   # Processo principal do Electron
├── 🔧 preload.js                # Script de preload (bridge seguro)
├── 🔧 renderer.js               # Lógica da interface (renderer process)
│
├── 🎨 index.html                # Interface principal do navegador
├── 🎨 styles.css                # Estilos e animações
│
├── 📁 assets/                   # Recursos visuais
│   ├── icon.svg                 # Ícone em SVG
│   ├── icon.png                 # Ícone em PNG (512x512)
│   ├── icon.ico                 # Ícone para Windows
│   └── icon.icns                # Ícone para macOS
│
├── 📁 node_modules/             # Dependências instaladas (npm)
├── 📁 dist/                     # Executáveis gerados (após build)
│
├── 🚀 start.bat                 # Script para iniciar (Windows)
├── 🚀 build.bat                 # Script para criar executável (Windows)
│
├── 📚 README.md                 # Documentação principal
├── 📚 INICIO_RAPIDO.md          # Guia de início rápido
├── 📚 INSTALACAO.md             # Guia de instalação detalhado
├── 📚 RECURSOS.md               # Lista de funcionalidades
├── 📚 EXEMPLOS.md               # Casos de uso e exemplos
├── 📚 API_INFO.md               # Informações sobre Together AI
├── 📚 ESTRUTURA.md              # Este arquivo
├── 📚 CHANGELOG.md              # Histórico de versões
├── 📚 CONTRIBUTING.md           # Guia de contribuição
│
├── 📄 LICENSE                   # Licença MIT
└── 📄 .gitignore                # Arquivos ignorados pelo Git
```

## 🔍 Descrição dos Arquivos

### 🎯 Arquivos Principais

#### `main.js` (Processo Principal)
```javascript
// Responsabilidades:
- Criar janela do navegador
- Gerenciar configurações
- Comunicação com API Together AI
- Handlers IPC (comunicação entre processos)
- Salvar/carregar settings
```

#### `preload.js` (Bridge Seguro)
```javascript
// Responsabilidades:
- Expor APIs seguras para o renderer
- Isolamento de contexto
- Comunicação IPC segura
```

#### `renderer.js` (Interface)
```javascript
// Responsabilidades:
- Lógica da interface do usuário
- Manipulação de eventos
- Interação com webview
- Chat com IA
- Navegação
```

#### `index.html` (Estrutura)
```html
<!-- Componentes principais: -->
- Barra de navegação
- Webview (navegador)
- Painel de IA
- Painel de configurações
- Loading overlay
```

#### `styles.css` (Visual)
```css
/* Estilos para: */
- Layout responsivo
- Gradientes e cores
- Animações
- Componentes
- Temas
```

### 📦 Arquivos de Configuração

#### `package.json`
```json
{
  "name": "ai-browser",
  "version": "1.0.0",
  "scripts": {
    "start": "Inicia em modo dev",
    "build:win": "Cria executável Windows",
    "build:mac": "Cria executável macOS",
    "build:linux": "Cria executável Linux"
  },
  "dependencies": {
    "axios": "Requisições HTTP"
  },
  "devDependencies": {
    "electron": "Framework desktop",
    "electron-builder": "Criar executáveis"
  }
}
```

### 📚 Documentação

| Arquivo | Propósito |
|---------|-----------|
| `README.md` | Visão geral e introdução |
| `INICIO_RAPIDO.md` | Setup em 5 minutos |
| `INSTALACAO.md` | Guia passo a passo |
| `RECURSOS.md` | Lista de funcionalidades |
| `EXEMPLOS.md` | Casos de uso práticos |
| `API_INFO.md` | Detalhes da API Together AI |
| `ESTRUTURA.md` | Este arquivo |
| `CHANGELOG.md` | Histórico de mudanças |
| `CONTRIBUTING.md` | Como contribuir |

## 🔄 Fluxo de Dados

```
┌─────────────────────────────────────────────────┐
│                   USUÁRIO                        │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│              index.html (UI)                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │ Navbar   │  │ Webview  │  │ AI Panel │      │
│  └──────────┘  └──────────┘  └──────────┘      │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│           renderer.js (Lógica UI)                │
│  - Eventos de clique                             │
│  - Manipulação de DOM                            │
│  - Chamadas IPC                                  │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│         preload.js (Bridge Seguro)               │
│  - electronAPI.getSettings()                     │
│  - electronAPI.analyzePage()                     │
│  - electronAPI.chatWithAI()                      │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│           main.js (Processo Principal)           │
│  - IPC Handlers                                  │
│  - Gerenciamento de janelas                      │
│  - Comunicação com API                           │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────┐
│          Together AI (API Externa)               │
│  - Modelo: DeepSeek-V3                          │
│  - Endpoint: /v1/chat/completions               │
└─────────────────────────────────────────────────┘
```

## 🎨 Componentes da Interface

### Barra de Navegação
```
┌─────────────────────────────────────────────────┐
│ [←] [→] [↻] [🏠] │ 🔒 [URL Bar...] [→] │ [🤖] [💬] [⚙️] │
└─────────────────────────────────────────────────┘
```

### Layout Principal
```
┌─────────────────────────────────────────────────┐
│                  Navbar                          │
├──────────────────────────────┬──────────────────┤
│                              │                  │
│                              │   AI Panel       │
│        Webview               │   ┌──────────┐   │
│     (Navegador Web)          │   │ Chat     │   │
│                              │   │ Messages │   │
│                              │   └──────────┘   │
│                              │   [Input] [Send] │
└──────────────────────────────┴──────────────────┘
```

### Painel de Configurações (Overlay)
```
┌─────────────────────────────────────────────────┐
│  ⚙️ Configurações                          [X]   │
├─────────────────────────────────────────────────┤
│                                                  │
│  🤖 Assistente de IA                    [Beta]   │
│  ┌────────────────────────────────────────────┐ │
│  │ API Key: [********************]           │ │
│  │ API URL: [https://api.together.xyz...]    │ │
│  │ Modelo:  [deepseek-ai/DeepSeek-V3]        │ │
│  │                                            │ │
│  │           [💾 Salvar Configurações]        │ │
│  └────────────────────────────────────────────┘ │
│                                                  │
│  🏠 Navegação                                    │
│  ┌────────────────────────────────────────────┐ │
│  │ Página Inicial: [https://google.com]      │ │
│  └────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

## 🔐 Armazenamento de Dados

### Configurações do Usuário
```
Windows:  %APPDATA%/ai-browser/settings.json
macOS:    ~/Library/Application Support/ai-browser/settings.json
Linux:    ~/.config/ai-browser/settings.json
```

### Estrutura do settings.json
```json
{
  "ai_api_key": "sua-chave-aqui",
  "ai_api_url": "https://api.together.xyz/v1/chat/completions",
  "ai_model": "deepseek-ai/DeepSeek-V3",
  "home_url": "https://www.google.com"
}
```

## 🚀 Processo de Build

### Desenvolvimento
```bash
npm install          # Instala dependências
npm start            # Inicia em modo dev
```

### Produção
```bash
npm run build:win    # Cria instalador Windows
# Resultado: dist/AI Browser Setup 1.0.0.exe

npm run build:mac    # Cria instalador macOS
# Resultado: dist/AI Browser-1.0.0.dmg

npm run build:linux  # Cria instalador Linux
# Resultado: dist/AI Browser-1.0.0.AppImage
```

## 📊 Dependências

### Produção
- **axios** (^1.6.2): Cliente HTTP para requisições à API

### Desenvolvimento
- **electron** (^28.0.0): Framework para apps desktop
- **electron-builder** (^24.9.1): Criar instaladores

### Externas (CDN)
- **Bootstrap Icons**: Ícones da interface

## 🎯 Pontos de Entrada

### Para Usuários
1. **Executável**: Clique no instalador gerado
2. **Desenvolvimento**: Execute `start.bat` ou `npm start`

### Para Desenvolvedores
1. **main.js**: Processo principal do Electron
2. **renderer.js**: Lógica da interface
3. **styles.css**: Personalização visual

## 🔧 Arquivos de Configuração

| Arquivo | Propósito |
|---------|-----------|
| `.gitignore` | Arquivos ignorados pelo Git |
| `package.json` | Configuração do projeto |
| `package-lock.json` | Lock de versões |

## 📝 Notas Importantes

### Segurança
- ✅ Isolamento de contexto habilitado
- ✅ Node integration desabilitado no renderer
- ✅ Preload script para comunicação segura
- ✅ API key armazenada localmente

### Performance
- ✅ Limite de caracteres para análise (5000)
- ✅ Limite de contexto no chat (2000)
- ✅ Carregamento assíncrono
- ✅ Cache de configurações

### Compatibilidade
- ✅ Windows 10/11
- ✅ macOS 10.13+
- ✅ Linux (Ubuntu 18.04+)

---

**Esta estrutura foi projetada para ser:**
- 📦 **Modular**: Fácil de manter e expandir
- 🔒 **Segura**: Isolamento e boas práticas
- 🚀 **Performática**: Otimizada para uso real
- 📚 **Documentada**: Cada parte explicada
