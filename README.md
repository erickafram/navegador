# AI Browser

Navegador web com Inteligência Artificial integrada usando Together AI e o modelo DeepSeek-V3.

## 🚀 Funcionalidades

- **Navegação Web Completa**: Navegue pela internet com uma interface moderna e intuitiva
- **Assistente de IA Integrado**: Analise páginas web e converse com a IA sobre o conteúdo
- **Modelo DeepSeek-V3**: Utiliza o poderoso modelo DeepSeek-V3 via Together AI
- **Análise de Página**: A IA pode ler e analisar o conteúdo da página atual
- **Chat Contextual**: Faça perguntas sobre a página que está visualizando
- **Interface Moderna**: Design bonito e responsivo com gradientes e animações

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- Chave de API da Together AI ([obtenha aqui](https://api.together.xyz))

## 🔧 Instalação

1. Clone ou baixe este repositório

2. Instale as dependências:
```bash
npm install
```

3. Execute o navegador em modo desenvolvimento:
```bash
npm start
```

## 📦 Criar Executável

Para criar um instalador do navegador:

### Windows
```bash
npm run build:win
```

### macOS
```bash
npm run build:mac
```

### Linux
```bash
npm run build:linux
```

Os instaladores serão criados na pasta `dist/`.

## ⚙️ Configuração

1. Abra o navegador
2. Clique no ícone de configurações (engrenagem)
3. Insira sua chave de API da Together AI
4. Clique em "Salvar Configurações"

## 🤖 Como Usar a IA

### Analisar Página
1. Navegue até qualquer página web
2. Clique no botão com ícone de robô na barra de navegação
3. A IA analisará automaticamente o conteúdo da página

### Chat com IA
1. Clique no ícone de chat
2. Digite sua pergunta sobre a página atual
3. A IA responderá com base no contexto da página

### Sugestões Rápidas
Use os botões de sugestão para:
- Analisar a página completa
- Obter um resumo do conteúdo
- Explicar conceitos da página

## 🎨 Recursos

- **Navegação**: Voltar, Avançar, Atualizar, Página Inicial
- **Barra de URL**: Digite URLs ou faça buscas diretas no Google
- **Painel de IA**: Interface lateral para interação com a IA
- **Configurações**: Personalize API, modelo e página inicial
- **Loading Visual**: Feedback visual durante processamento da IA

## 🔐 Segurança

- As chaves de API são armazenadas localmente no seu computador
- Nenhuma informação é enviada para servidores externos além da Together AI
- Use sempre HTTPS para navegação segura

## 📝 Tecnologias

- **Electron**: Framework para aplicações desktop
- **Together AI**: Plataforma de IA
- **DeepSeek-V3**: Modelo de linguagem avançado
- **Bootstrap Icons**: Ícones modernos
- **CSS3**: Animações e gradientes

## 🐛 Problemas Conhecidos

- Algumas páginas podem bloquear a extração de conteúdo por segurança
- A análise de páginas muito grandes pode demorar alguns segundos

## 📄 Licença

MIT License - Sinta-se livre para usar e modificar

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## 📧 Suporte

Para problemas ou dúvidas, abra uma issue no repositório.

---

Desenvolvido com ❤️ usando Electron e Together AI
