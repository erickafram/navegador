# 🧪 Guia de Testes - AI Browser

## ✅ Checklist de Testes

### 1. Instalação e Setup

#### Pré-requisitos
- [ ] Node.js instalado (verificar com `node --version`)
- [ ] npm instalado (verificar com `npm --version`)
- [ ] Chave de API Together AI obtida

#### Instalação
```bash
cd c:\wamp64\www\programa
npm install
```

- [ ] Dependências instaladas sem erros
- [ ] Pasta `node_modules` criada
- [ ] Arquivo `package-lock.json` gerado

### 2. Execução em Desenvolvimento

```bash
npm start
```

**Verificar:**
- [ ] Navegador abre em ~2-3 segundos
- [ ] Janela tem tamanho correto (1400x900)
- [ ] Interface carrega completamente
- [ ] Não há erros no console

### 3. Testes de Navegação

#### Barra de Endereço
- [ ] Digite `google.com` → deve adicionar `https://`
- [ ] Digite `test search` → deve buscar no Google
- [ ] Digite `https://wikipedia.org` → deve navegar diretamente
- [ ] Pressione Enter → deve navegar/buscar

#### Botões de Navegação
- [ ] **Voltar** (←): Funciona após navegar
- [ ] **Avançar** (→): Funciona após voltar
- [ ] **Atualizar** (↻): Recarrega a página
- [ ] **Home** (🏠): Vai para página inicial

#### Webview
- [ ] Página carrega corretamente
- [ ] JavaScript funciona (testar site interativo)
- [ ] Links clicáveis funcionam
- [ ] Scroll funciona
- [ ] Formulários funcionam

### 4. Testes de IA

#### Configuração
1. Clique no ícone de configurações (⚙️)
2. Cole sua API Key
3. Clique em "Salvar Configurações"

**Verificar:**
- [ ] Painel de configurações abre
- [ ] API Key é salva
- [ ] Mensagem de sucesso aparece
- [ ] Painel fecha após salvar

#### Análise de Página
1. Navegue para: `https://pt.wikipedia.org/wiki/Inteligência_artificial`
2. Clique no botão do robô (🤖)

**Verificar:**
- [ ] Loading overlay aparece
- [ ] Painel de IA abre
- [ ] Análise é exibida em ~3-5 segundos
- [ ] Resposta é relevante ao conteúdo
- [ ] Loading desaparece após resposta

#### Chat com IA
1. Com uma página aberta, clique no chat (💬)
2. Digite: "Resuma esta página em 3 pontos"
3. Clique em Enviar ou pressione Enter

**Verificar:**
- [ ] Painel de chat abre
- [ ] Mensagem do usuário aparece (azul/roxo)
- [ ] Loading aparece
- [ ] Resposta da IA aparece (cinza)
- [ ] Resposta é contextual à página
- [ ] Scroll automático funciona

#### Sugestões Rápidas
1. Abra o painel de IA
2. Clique em "Analisar esta página"

**Verificar:**
- [ ] Botão de sugestão funciona
- [ ] Input é preenchido
- [ ] Análise é executada
- [ ] Resposta é exibida

### 5. Testes de Interface

#### Responsividade
- [ ] Redimensione a janela → interface se adapta
- [ ] Tamanho mínimo respeitado (800x600)
- [ ] Painel de IA se ajusta
- [ ] Webview se ajusta

#### Animações
- [ ] Botão de IA tem animação de pulso
- [ ] Mensagens aparecem com slide-in
- [ ] Transições são suaves
- [ ] Hover effects funcionam

#### Painéis
- [ ] Painel de IA abre/fecha suavemente
- [ ] Painel de configurações desliza
- [ ] Botões de fechar (X) funcionam
- [ ] Overlays não interferem na navegação

### 6. Testes de Persistência

#### Configurações
1. Configure API Key e página inicial
2. Feche o navegador
3. Abra novamente

**Verificar:**
- [ ] API Key foi salva
- [ ] Página inicial foi salva
- [ ] Configurações carregam automaticamente

#### Localização do arquivo
```
Windows: %APPDATA%/ai-browser/settings.json
```

- [ ] Arquivo `settings.json` existe
- [ ] Contém as configurações corretas
- [ ] Formato JSON válido

### 7. Testes de Erro

#### API Key Inválida
1. Configure uma API Key falsa
2. Tente analisar uma página

**Verificar:**
- [ ] Erro é capturado
- [ ] Mensagem de erro clara
- [ ] Navegador não trava
- [ ] Possível tentar novamente

#### Sem Internet
1. Desconecte a internet
2. Tente navegar

**Verificar:**
- [ ] Erro de conexão é exibido
- [ ] Navegador não trava
- [ ] Possível tentar novamente após reconectar

#### Página Vazia
1. Navegue para `about:blank`
2. Tente analisar com IA

**Verificar:**
- [ ] IA responde apropriadamente
- [ ] Não há erro crítico
- [ ] Mensagem clara ao usuário

### 8. Testes de Performance

#### Tempo de Resposta
- [ ] Inicialização: < 3 segundos
- [ ] Navegação: < 2 segundos
- [ ] Análise de IA: < 5 segundos
- [ ] Chat: < 4 segundos

#### Uso de Recursos
Abra o Gerenciador de Tarefas:
- [ ] Memória: < 300 MB
- [ ] CPU: < 10% em idle
- [ ] CPU: < 50% durante análise

#### Múltiplas Análises
1. Analise 5 páginas diferentes
2. Use o chat 10 vezes

**Verificar:**
- [ ] Performance se mantém
- [ ] Sem vazamento de memória
- [ ] Respostas consistentes

### 9. Testes de Segurança

#### Isolamento
- [ ] DevTools não acessível em produção
- [ ] Node integration desabilitado
- [ ] Context isolation habilitado

#### Dados Sensíveis
- [ ] API Key não aparece em logs
- [ ] API Key não é enviada para outros lugares
- [ ] Configurações são locais

### 10. Build e Distribuição

#### Criar Executável
```bash
npm run build:win
```

**Verificar:**
- [ ] Build completa sem erros
- [ ] Pasta `dist` é criada
- [ ] Instalador `.exe` é gerado
- [ ] Tamanho do instalador: ~100-150 MB

#### Instalação
1. Execute o instalador
2. Escolha local de instalação
3. Complete a instalação

**Verificar:**
- [ ] Instalação sem erros
- [ ] Atalho criado na área de trabalho
- [ ] Atalho criado no menu iniciar
- [ ] Aplicativo abre normalmente

#### Aplicativo Instalado
- [ ] Funciona como em desenvolvimento
- [ ] Todas as funcionalidades operacionais
- [ ] Ícone correto no executável
- [ ] Ícone correto na janela

### 11. Testes de Compatibilidade

#### Sites Diversos
Teste com diferentes tipos de sites:

- [ ] **Notícias**: https://www.bbc.com/portuguese
- [ ] **Wikipedia**: https://pt.wikipedia.org
- [ ] **Blog**: https://tecnoblog.net
- [ ] **E-commerce**: https://www.amazon.com.br
- [ ] **Documentação**: https://developer.mozilla.org

**Verificar:**
- [ ] Todos carregam corretamente
- [ ] IA consegue analisar
- [ ] Conteúdo é extraído
- [ ] Respostas são relevantes

#### Idiomas
- [ ] Português: Funciona perfeitamente
- [ ] Inglês: Funciona perfeitamente
- [ ] Outros idiomas: Funciona (pode variar)

### 12. Testes de Usabilidade

#### Primeira Experiência
Peça para alguém usar pela primeira vez:

- [ ] Interface é intuitiva
- [ ] Botões são claros
- [ ] Configuração é fácil
- [ ] IA é útil

#### Fluxo de Trabalho
- [ ] Navegar → Analisar → Ler resposta: < 10 segundos
- [ ] Abrir chat → Perguntar → Resposta: < 8 segundos
- [ ] Configurar API → Usar IA: < 2 minutos

## 📊 Resultados Esperados

### ✅ Sucesso
- Todos os testes principais passam
- Performance aceitável
- Sem erros críticos
- Usabilidade boa

### ⚠️ Aceitável
- Alguns testes menores falham
- Performance um pouco abaixo
- Erros não-críticos ocasionais
- Usabilidade razoável

### ❌ Falha
- Testes principais falham
- Performance ruim
- Erros críticos frequentes
- Usabilidade problemática

## 🐛 Reportar Problemas

Se encontrar bugs, anote:

1. **O que aconteceu**: Descrição do bug
2. **Como reproduzir**: Passos para replicar
3. **Esperado**: O que deveria acontecer
4. **Ambiente**: OS, versão do Node, etc.
5. **Logs**: Mensagens de erro (se houver)

## 📝 Template de Relatório

```markdown
### Bug: [Título curto]

**Descrição:**
[O que aconteceu]

**Passos para reproduzir:**
1. [Primeiro passo]
2. [Segundo passo]
3. [Terceiro passo]

**Esperado:**
[O que deveria acontecer]

**Ambiente:**
- OS: Windows 11
- Node: v18.0.0
- Versão: 1.0.0

**Logs:**
```
[Cole logs aqui]
```

**Screenshots:**
[Se aplicável]
```

## 🎯 Testes Prioritários

### Alta Prioridade (Deve funcionar)
1. ✅ Navegação básica
2. ✅ Análise de IA
3. ✅ Chat com IA
4. ✅ Salvar configurações
5. ✅ Build executável

### Média Prioridade (Importante)
1. ✅ Sugestões rápidas
2. ✅ Tratamento de erros
3. ✅ Performance
4. ✅ Interface responsiva

### Baixa Prioridade (Desejável)
1. ✅ Animações
2. ✅ Ícones
3. ✅ Mensagens de feedback

## 🚀 Próximos Passos Após Testes

1. **Todos passaram**: Pronto para uso! 🎉
2. **Alguns falhas**: Corrigir bugs críticos
3. **Muitas falhas**: Revisar implementação

---

**Boa sorte com os testes! 🧪**
