# 🤝 Guia de Contribuição

Obrigado por considerar contribuir com o AI Browser! Este documento fornece diretrizes para contribuir com o projeto.

## 📋 Índice

- [Código de Conduta](#código-de-conduta)
- [Como Contribuir](#como-contribuir)
- [Reportando Bugs](#reportando-bugs)
- [Sugerindo Melhorias](#sugerindo-melhorias)
- [Pull Requests](#pull-requests)
- [Padrões de Código](#padrões-de-código)
- [Estrutura do Projeto](#estrutura-do-projeto)

## 📜 Código de Conduta

Este projeto adota um código de conduta que esperamos que todos os participantes sigam:

- Seja respeitoso e inclusivo
- Aceite críticas construtivas
- Foque no que é melhor para a comunidade
- Mostre empatia com outros membros

## 🚀 Como Contribuir

### 1. Fork o Repositório

```bash
# Clone seu fork
git clone https://github.com/seu-usuario/ai-browser.git
cd ai-browser

# Adicione o repositório original como upstream
git remote add upstream https://github.com/original/ai-browser.git
```

### 2. Crie uma Branch

```bash
# Atualize sua main
git checkout main
git pull upstream main

# Crie uma branch para sua feature/fix
git checkout -b feature/nome-da-feature
# ou
git checkout -b fix/nome-do-bug
```

### 3. Faça suas Alterações

- Escreva código limpo e bem documentado
- Siga os padrões de código do projeto
- Adicione comentários quando necessário
- Teste suas alterações

### 4. Commit suas Mudanças

```bash
# Adicione os arquivos modificados
git add .

# Faça commit com mensagem descritiva
git commit -m "feat: adiciona suporte a múltiplas abas"
```

#### Padrão de Commits

Use o padrão Conventional Commits:

- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `docs:` Documentação
- `style:` Formatação (não afeta código)
- `refactor:` Refatoração de código
- `test:` Adiciona ou modifica testes
- `chore:` Tarefas de manutenção

### 5. Push e Pull Request

```bash
# Push para seu fork
git push origin feature/nome-da-feature

# Abra um Pull Request no GitHub
```

## 🐛 Reportando Bugs

Antes de reportar um bug, verifique se ele já não foi reportado.

### Template de Bug Report

```markdown
**Descrição do Bug**
Descrição clara e concisa do bug.

**Como Reproduzir**
1. Vá para '...'
2. Clique em '...'
3. Role até '...'
4. Veja o erro

**Comportamento Esperado**
O que você esperava que acontecesse.

**Screenshots**
Se aplicável, adicione screenshots.

**Ambiente:**
- OS: [ex: Windows 11]
- Versão do AI Browser: [ex: 1.0.0]
- Versão do Node.js: [ex: 18.0.0]

**Contexto Adicional**
Qualquer outra informação relevante.
```

## 💡 Sugerindo Melhorias

### Template de Feature Request

```markdown
**A melhoria está relacionada a um problema?**
Descrição clara do problema.

**Descreva a solução que você gostaria**
Descrição clara da solução proposta.

**Alternativas consideradas**
Outras soluções que você considerou.

**Contexto Adicional**
Screenshots, mockups, etc.
```

## 🔀 Pull Requests

### Checklist

Antes de submeter um PR, verifique:

- [ ] O código segue os padrões do projeto
- [ ] Comentários foram adicionados quando necessário
- [ ] A documentação foi atualizada
- [ ] Não há conflitos com a branch main
- [ ] O código foi testado localmente
- [ ] Commits seguem o padrão Conventional Commits

### Processo de Review

1. Um mantenedor irá revisar seu PR
2. Podem ser solicitadas alterações
3. Faça as alterações solicitadas
4. Após aprovação, o PR será merged

## 📝 Padrões de Código

### JavaScript

```javascript
// Use const/let, não var
const apiKey = 'xxx';
let counter = 0;

// Nomes descritivos
function analyzePageContent(content) {
  // ...
}

// Arrow functions quando apropriado
const handleClick = () => {
  // ...
};

// Async/await para operações assíncronas
async function fetchData() {
  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Erro:', error);
  }
}
```

### CSS

```css
/* Use classes descritivas */
.ai-panel-header {
  /* ... */
}

/* Organize por seções */
/* === Navbar === */
/* === AI Panel === */
/* === Settings === */

/* Use variáveis para cores repetidas */
/* (considere adicionar CSS variables) */
```

### HTML

```html
<!-- Use indentação consistente -->
<!-- Adicione comentários para seções -->
<!-- Use classes semânticas -->

<div class="settings-panel">
  <div class="settings-header">
    <!-- ... -->
  </div>
</div>
```

## 📁 Estrutura do Projeto

```
ai-browser/
├── main.js              # Processo principal do Electron
├── preload.js           # Script de preload
├── index.html           # Interface principal
├── styles.css           # Estilos
├── renderer.js          # Lógica do renderer
├── package.json         # Dependências e scripts
├── assets/              # Recursos (ícones, imagens)
├── docs/                # Documentação adicional
└── dist/                # Build output (não commitado)
```

## 🧪 Testando

### Teste Local

```bash
# Instale dependências
npm install

# Execute em modo dev
npm start

# Teste o build
npm run build:win
```

### Áreas para Testar

- [ ] Navegação básica (voltar, avançar, atualizar)
- [ ] Entrada de URL e busca
- [ ] Análise de página com IA
- [ ] Chat com IA
- [ ] Salvar e carregar configurações
- [ ] Interface responsiva
- [ ] Tratamento de erros

## 🎯 Áreas que Precisam de Ajuda

### Alta Prioridade
- [ ] Suporte a múltiplas abas
- [ ] Histórico de navegação
- [ ] Marcadores/Favoritos
- [ ] Modo escuro

### Média Prioridade
- [ ] Atalhos de teclado
- [ ] Tradução de interface
- [ ] Temas personalizáveis
- [ ] Extensões

### Baixa Prioridade
- [ ] Sincronização na nuvem
- [ ] Perfis de usuário
- [ ] Estatísticas de uso
- [ ] Modo leitura

## 📚 Recursos Úteis

### Electron
- [Documentação Oficial](https://www.electronjs.org/docs)
- [Electron Builder](https://www.electron.build/)

### Together AI
- [Documentação da API](https://docs.together.ai/)
- [Modelos Disponíveis](https://docs.together.ai/docs/inference-models)

### DeepSeek
- [DeepSeek-V3](https://github.com/deepseek-ai/DeepSeek-V3)

## 💬 Comunicação

- **Issues**: Para bugs e features
- **Discussions**: Para perguntas e ideias
- **Pull Requests**: Para contribuições de código

## 🙏 Agradecimentos

Obrigado por contribuir com o AI Browser! Sua ajuda é muito apreciada.

### Principais Contribuidores

- [Lista será atualizada]

---

**Dúvidas?** Abra uma issue ou discussion!
