# 🔌 Informações sobre a API Together AI

## 📋 Visão Geral

O AI Browser utiliza a API da Together AI para fornecer recursos de inteligência artificial. A API permite acesso a diversos modelos de linguagem, incluindo o DeepSeek-V3.

## 🔑 Obtendo sua API Key

### Passo 1: Criar Conta
1. Acesse: https://api.together.xyz
2. Clique em "Sign Up" ou "Get Started"
3. Crie sua conta com email ou GitHub

### Passo 2: Gerar API Key
1. Faça login no dashboard
2. Navegue até "API Keys" ou "Settings"
3. Clique em "Create new API key"
4. Copie e guarde sua chave com segurança

### Passo 3: Configurar no AI Browser
1. Abra o AI Browser
2. Clique no ícone de configurações (⚙️)
3. Cole sua API key no campo apropriado
4. Clique em "Salvar Configurações"

## 💰 Preços e Créditos

### Plano Gratuito
- **Créditos iniciais**: $25 USD em créditos gratuitos
- **Validade**: Geralmente 3 meses
- **Ideal para**: Testes e uso pessoal

### Custos do DeepSeek-V3
- **Input**: ~$0.27 por milhão de tokens
- **Output**: ~$1.10 por milhão de tokens
- **Muito econômico** comparado a outros modelos

### Exemplo de Uso
```
1000 análises de página (média):
- Input: ~2M tokens = $0.54
- Output: ~500K tokens = $0.55
- Total: ~$1.09

Com $25 de créditos gratuitos:
≈ 23.000 análises de página!
```

## 🤖 Modelo DeepSeek-V3

### Características
- **Parâmetros**: 671B (Mixture of Experts)
- **Contexto**: 128K tokens
- **Idiomas**: Multilíngue (excelente em português)
- **Velocidade**: Muito rápida
- **Qualidade**: Comparável a GPT-4

### Por que DeepSeek-V3?
1. **Custo-benefício**: Muito mais barato que alternativas
2. **Performance**: Excelente qualidade de resposta
3. **Velocidade**: Respostas rápidas
4. **Multilíngue**: Ótimo suporte a português
5. **Contexto grande**: Pode analisar páginas longas

### Alternativas Disponíveis

Se quiser experimentar outros modelos, você pode alterar em `main.js`:

```javascript
// Outros modelos disponíveis na Together AI:
ai_model: 'meta-llama/Llama-3-70b-chat-hf'  // Llama 3
ai_model: 'mistralai/Mixtral-8x7B-Instruct-v0.1'  // Mixtral
ai_model: 'Qwen/Qwen2-72B-Instruct'  // Qwen 2
```

## 📡 Endpoints da API

### Chat Completions (Usado no AI Browser)
```
POST https://api.together.xyz/v1/chat/completions
```

### Parâmetros Principais
```json
{
  "model": "deepseek-ai/DeepSeek-V3",
  "messages": [
    {
      "role": "system",
      "content": "Você é um assistente..."
    },
    {
      "role": "user",
      "content": "Analise esta página..."
    }
  ],
  "max_tokens": 2000,
  "temperature": 0.7
}
```

### Parâmetros Opcionais
- **temperature**: 0.0 a 2.0 (criatividade)
- **top_p**: 0.0 a 1.0 (diversidade)
- **frequency_penalty**: -2.0 a 2.0
- **presence_penalty**: -2.0 a 2.0
- **stop**: Array de strings para parar geração

## 🔒 Segurança da API Key

### ✅ Boas Práticas
- Nunca compartilhe sua API key
- Não commite a key no Git
- Use variáveis de ambiente em produção
- Rotacione a key periodicamente
- Monitore o uso no dashboard

### ❌ Evite
- Hardcode da key no código
- Compartilhar em fóruns/chats
- Usar em repositórios públicos
- Deixar em arquivos de configuração públicos

### No AI Browser
A API key é armazenada localmente em:
```
Windows: %APPDATA%/ai-browser/settings.json
macOS: ~/Library/Application Support/ai-browser/settings.json
Linux: ~/.config/ai-browser/settings.json
```

## 📊 Monitoramento de Uso

### Dashboard Together AI
1. Acesse https://api.together.xyz
2. Faça login
3. Veja "Usage" ou "Billing"
4. Monitore:
   - Tokens usados
   - Custo acumulado
   - Créditos restantes
   - Histórico de requisições

### Limites de Rate
- **Requisições por minuto**: Varia por plano
- **Tokens por minuto**: Varia por plano
- **Requisições concorrentes**: Geralmente 10-50

### Otimização de Uso
1. **Limite de caracteres**: O browser já limita análises
2. **Cache**: Evite analisar a mesma página repetidamente
3. **Contexto**: Envie apenas o necessário
4. **Temperature**: Use valores menores (0.5-0.7) para respostas mais focadas

## 🛠️ Troubleshooting

### Erro: "Invalid API Key"
- Verifique se copiou a key corretamente
- Confirme que a key está ativa no dashboard
- Tente gerar uma nova key

### Erro: "Rate limit exceeded"
- Aguarde alguns segundos
- Reduza a frequência de requisições
- Considere upgrade do plano

### Erro: "Insufficient credits"
- Verifique saldo no dashboard
- Adicione créditos ou upgrade
- Use modelo mais econômico

### Erro: "Model not found"
- Verifique o nome do modelo
- Confirme disponibilidade na Together AI
- Use modelo padrão: `deepseek-ai/DeepSeek-V3`

## 📚 Documentação Oficial

### Links Úteis
- **API Docs**: https://docs.together.ai/
- **Modelos**: https://docs.together.ai/docs/inference-models
- **Pricing**: https://www.together.ai/pricing
- **Status**: https://status.together.ai/
- **Support**: support@together.ai

### Exemplos de Código
```javascript
// Exemplo básico de requisição
const response = await axios.post(
  'https://api.together.xyz/v1/chat/completions',
  {
    model: 'deepseek-ai/DeepSeek-V3',
    messages: [
      { role: 'user', content: 'Olá!' }
    ]
  },
  {
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    }
  }
);

console.log(response.data.choices[0].message.content);
```

## 🔄 Atualizações

### Versão da API
- Atualmente: v1
- Endpoint: `/v1/chat/completions`
- Retrocompatibilidade: Garantida

### Novos Modelos
A Together AI frequentemente adiciona novos modelos. Verifique a documentação para:
- Modelos mais recentes
- Modelos especializados
- Modelos multilíngues
- Modelos de código

## 💡 Dicas Avançadas

### Otimizar Prompts
```javascript
// ❌ Prompt genérico
"Analise esta página"

// ✅ Prompt específico
"Analise esta página e extraia: 1) Ideia principal, 2) Pontos-chave, 3) Conclusão"
```

### Streaming (Futuro)
```javascript
// Possível implementação futura
stream: true,
// Receber resposta em tempo real
```

### Ajustar Temperature
```javascript
// Análise factual
temperature: 0.3

// Criatividade
temperature: 0.9
```

## 🎯 Melhores Práticas

1. **Teste primeiro**: Use créditos gratuitos para testar
2. **Monitore uso**: Acompanhe gastos regularmente
3. **Otimize prompts**: Seja específico e claro
4. **Cache local**: Evite requisições duplicadas
5. **Tratamento de erros**: Sempre trate possíveis falhas
6. **Feedback ao usuário**: Mostre loading e erros claramente

---

**Precisa de ajuda?** Consulte a documentação oficial ou abra uma issue no repositório.
