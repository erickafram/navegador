# ⚡ Início Rápido - AI Browser

## 🚀 Em 5 Minutos

### 1️⃣ Instalar Node.js
- Baixe: https://nodejs.org/
- Instale a versão LTS
- Reinicie o terminal

### 2️⃣ Instalar Dependências
```bash
cd c:\wamp64\www\programa
npm install
```

### 3️⃣ Executar o Navegador
```bash
npm start
```
**OU** clique duas vezes em `start.bat`

### 4️⃣ Configurar API
1. Obtenha chave em: https://api.together.xyz
2. No navegador: Configurações (⚙️)
3. Cole a chave da API
4. Salvar

### 5️⃣ Usar a IA
1. Navegue para qualquer site
2. Clique no robô (🤖)
3. Veja a análise automática!

## 📦 Criar Instalador

### Windows
```bash
npm run build:win
```
**OU** clique duas vezes em `build.bat`

Instalador em: `dist/AI Browser Setup.exe`

## 🎯 Comandos Principais

```bash
# Executar em desenvolvimento
npm start

# Criar executável Windows
npm run build:win

# Criar executável macOS
npm run build:mac

# Criar executável Linux
npm run build:linux
```

## 📁 Arquivos Importantes

```
programa/
├── start.bat          ← Clique para iniciar
├── build.bat          ← Clique para criar instalador
├── main.js            ← Lógica principal
├── index.html         ← Interface
├── styles.css         ← Estilos
├── renderer.js        ← Interações
└── README.md          ← Documentação completa
```

## 🆘 Problemas Comuns

### "npm não é reconhecido"
→ Instale Node.js e reinicie o terminal

### "Erro ao instalar dependências"
```bash
npm cache clean --force
npm install
```

### "API não funciona"
→ Verifique se configurou a chave corretamente

### "Navegador não abre"
→ Feche outros processos Electron e tente novamente

## 📚 Documentação Completa

- **README.md** - Visão geral do projeto
- **INSTALACAO.md** - Guia detalhado de instalação
- **RECURSOS.md** - Lista de funcionalidades
- **EXEMPLOS.md** - Casos de uso práticos
- **API_INFO.md** - Informações sobre a API
- **CONTRIBUTING.md** - Como contribuir

## 💡 Primeiros Passos

1. **Configure a API** (obrigatório)
2. **Navegue para um site** (ex: Wikipedia)
3. **Clique no robô** para análise automática
4. **Use o chat** para fazer perguntas
5. **Experimente as sugestões** rápidas

## 🎨 Personalizar

### Mudar Página Inicial
Configurações → Navegação → Página Inicial

### Testar Diferentes Sites
- https://pt.wikipedia.org
- https://www.bbc.com/portuguese
- https://tecnoblog.net
- Qualquer site de notícias ou artigos

### Experimentar Comandos
- "Resuma esta página"
- "Quais são os pontos principais?"
- "Explique de forma simples"

## 🔗 Links Úteis

- **Together AI**: https://api.together.xyz
- **DeepSeek-V3**: https://github.com/deepseek-ai/DeepSeek-V3
- **Electron**: https://www.electronjs.org
- **Node.js**: https://nodejs.org

## ✅ Checklist de Instalação

- [ ] Node.js instalado
- [ ] Dependências instaladas (`npm install`)
- [ ] Navegador abre (`npm start`)
- [ ] API configurada
- [ ] Primeira análise funcionou
- [ ] Chat com IA funcionando

## 🎉 Pronto!

Agora você tem um navegador com IA funcionando!

**Próximos passos:**
1. Explore diferentes sites
2. Teste os recursos de IA
3. Crie seu executável
4. Compartilhe com amigos

---

**Dúvidas?** Consulte README.md ou abra uma issue!
