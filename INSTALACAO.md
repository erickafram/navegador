# 📦 Guia de Instalação - AI Browser

## Passo 1: Instalar Node.js

1. Baixe o Node.js em: https://nodejs.org/
2. Instale a versão LTS (recomendada)
3. Verifique a instalação abrindo o PowerShell e digitando:
```bash
node --version
npm --version
```

## Passo 2: Instalar Dependências

1. Abra o PowerShell ou Terminal
2. Navegue até a pasta do projeto:
```bash
cd c:\wamp64\www\programa
```

3. Instale as dependências:
```bash
npm install
```

Aguarde a instalação de todos os pacotes necessários.

## Passo 3: Testar o Navegador

Execute o navegador em modo de desenvolvimento:
```bash
npm start
```

O navegador deve abrir automaticamente.

## Passo 4: Configurar a API Together AI

1. Acesse: https://api.together.xyz
2. Crie uma conta (se ainda não tiver)
3. Gere uma chave de API
4. No navegador, clique no ícone de configurações (⚙️)
5. Cole sua chave de API no campo "Chave da API Together AI"
6. Clique em "Salvar Configurações"

## Passo 5: Criar Executável (Instalador)

### Para Windows:

```bash
npm run build:win
```

O instalador será criado em: `dist/AI Browser Setup X.X.X.exe`

### Para macOS:

```bash
npm run build:mac
```

O instalador será criado em: `dist/AI Browser-X.X.X.dmg`

### Para Linux:

```bash
npm run build:linux
```

O instalador será criado em: `dist/AI Browser-X.X.X.AppImage`

## 🎯 Primeiro Uso

1. Instale o executável gerado
2. Abra o AI Browser
3. Configure sua chave de API (Configurações)
4. Navegue para qualquer site
5. Clique no ícone do robô (🤖) para analisar a página
6. Use o chat para fazer perguntas sobre o conteúdo

## 🔧 Solução de Problemas

### Erro ao instalar dependências
```bash
npm cache clean --force
npm install
```

### Erro ao criar executável
Certifique-se de ter todas as dependências instaladas:
```bash
npm install --save-dev electron-builder
```

### Navegador não abre
Verifique se não há outro processo do Electron rodando:
```bash
taskkill /F /IM electron.exe
npm start
```

### API não funciona
- Verifique se a chave de API está correta
- Confirme que tem créditos na conta Together AI
- Verifique sua conexão com a internet

## 📝 Notas Importantes

- **Windows**: O instalador NSIS permite escolher o local de instalação
- **Ícone**: Para um ícone personalizado, substitua os arquivos em `assets/`
- **Assinatura**: Para distribuição, considere assinar o executável
- **Atualizações**: Incremente a versão no `package.json` antes de cada build

## 🎨 Personalização

### Alterar o ícone:
1. Substitua `assets/icon.png` (512x512 px)
2. Para Windows: Converta para `.ico`
3. Para macOS: Converta para `.icns`

### Alterar cores:
Edite o arquivo `styles.css` e modifique os gradientes:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Alterar página inicial:
No arquivo `main.js`, modifique:
```javascript
ai_api_url: 'https://api.together.xyz/v1/chat/completions',
```

## 📊 Requisitos do Sistema

### Mínimos:
- **OS**: Windows 10, macOS 10.13, Ubuntu 18.04
- **RAM**: 4 GB
- **Espaço**: 200 MB

### Recomendados:
- **OS**: Windows 11, macOS 12+, Ubuntu 22.04
- **RAM**: 8 GB
- **Espaço**: 500 MB
- **Internet**: Conexão estável para API

## 🚀 Próximos Passos

Após a instalação, você pode:
1. Personalizar a interface
2. Adicionar mais funcionalidades de IA
3. Implementar histórico de conversas
4. Adicionar suporte a múltiplas abas
5. Criar extensões personalizadas

---

**Dúvidas?** Consulte o README.md ou abra uma issue no repositório.
