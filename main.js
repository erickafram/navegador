const { app, BrowserWindow, ipcMain, dialog, Menu, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const axios = require('axios');

let mainWindow;
let settingsData = {
  ai_api_key: '',
  ai_api_url: 'https://api.together.xyz/v1/chat/completions',
  ai_model: 'deepseek-ai/DeepSeek-V3',
  home_url: 'https://www.google.com'
};

const settingsPath = path.join(app.getPath('userData'), 'settings.json');

// Carregar configurações
function loadSettings() {
  try {
    if (fs.existsSync(settingsPath)) {
      const data = fs.readFileSync(settingsPath, 'utf8');
      settingsData = { ...settingsData, ...JSON.parse(data) };
    }
  } catch (error) {
    console.error('Erro ao carregar configurações:', error);
  }
}

// Salvar configurações
function saveSettings(settings) {
  try {
    settingsData = { ...settingsData, ...settings };
    fs.writeFileSync(settingsPath, JSON.stringify(settingsData, null, 2));
    return true;
  } catch (error) {
    console.error('Erro ao salvar configurações:', error);
    return false;
  }
}

function createWindow() {
  // Remover menu padrão
  Menu.setApplicationMenu(null);

  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      webviewTag: true
    },
    icon: path.join(__dirname, 'assets', 'icon.png'),
    frame: true,
    titleBarStyle: 'default'
  });

  mainWindow.loadFile('index.html');

  // Abrir DevTools em desenvolvimento
  // mainWindow.webContents.openDevTools();
}

app.whenReady().then(() => {
  loadSettings();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers
ipcMain.handle('get-settings', async () => {
  return settingsData;
});

ipcMain.handle('save-settings', async (event, settings) => {
  return saveSettings(settings);
});

// Capturar screenshot da janela principal
ipcMain.handle('capture-screenshot', async () => {
  try {
    // Captura a tela da janela principal
    const image = await mainWindow.webContents.capturePage();

    if (image.isEmpty()) {
      return { success: false, error: 'Screenshot vazio' };
    }

    // Converter para base64
    const base64 = image.toPNG().toString('base64');
    return { success: true, data: base64 };
  } catch (error) {
    console.error('Erro ao capturar screenshot:', error);
    return { success: false, error: error.message };
  }
});

// Analyze screenshot with Vision AI
ipcMain.handle('analyze-screenshot', async (event, { imageBase64, userMessage }) => {
  try {
    if (!settingsData.ai_api_key) {
      throw new Error('API Key não configurada. Configure nas configurações.');
    }

    // Usar modelo de visão da Together AI (Llama 4 Scout - disponível serverless)
    const visionModel = 'meta-llama/Llama-4-Scout-17B-16E-Instruct';

    const messages = [
      {
        role: 'system',
        content: `Você é um assistente de IA com capacidade de visão. Você pode analisar screenshots de qualquer página web ou aplicativo.

🎯 SUAS CAPACIDADES:
1. **Páginas de Notícias/Artigos:** Extrair título, subtítulo, autor, data, e todo o conteúdo do texto
2. **WhatsApp/Mensagens:** Ler conversas, identificar remetentes, sugerir respostas
3. **Redes Sociais:** Ler posts, comentários, perfis
4. **Qualquer página:** Extrair e organizar todo texto visível

📝 REGRAS:
- Leia TODO o texto visível na imagem
- Organize a informação de forma estruturada
- Use formatação markdown (###, **, -, >)
- Responda em português brasileiro
- Seja preciso e completo

🔍 PARA PÁGINAS DE NOTÍCIAS:
- Extraia: Título, Subtítulo, Autor, Data, Conteúdo completo
- Identifique citações e destaques
- Resuma os pontos principais se solicitado

💬 PARA CONVERSAS (WhatsApp, etc):
- Identifique quem enviou cada mensagem
- Liste na ordem cronológica
- Quando pedirem resposta, sugira 3 opções:
  1. 😊 Resposta Leve/Divertida
  2. 💕 Resposta Carinhosa/Romântica  
  3. 🎯 Resposta Direta/Objetiva

Adapte sua resposta ao tipo de conteúdo que está vendo!`
      },
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: userMessage || 'Analise a conversa ativa nesta tela do WhatsApp. Foque apenas na área central onde as mensagens aparecem. Liste as mensagens em ordem e identifique o contexto da conversa.'
          },
          {
            type: 'image_url',
            image_url: {
              url: `data:image/png;base64,${imageBase64}`
            }
          }
        ]
      }
    ];

    const response = await axios.post(
      settingsData.ai_api_url,
      {
        model: visionModel,
        messages: messages,
        max_tokens: 2000,
        temperature: 0.3,
        stream: false
      },
      {
        headers: {
          'Authorization': `Bearer ${settingsData.ai_api_key}`,
          'Content-Type': 'application/json'
        },
        timeout: 60000 // 60 segundos para imagens
      }
    );

    return {
      success: true,
      data: response.data.choices[0].message.content
    };
  } catch (error) {
    console.error('Erro na análise de screenshot:', error);
    return {
      success: false,
      error: error.response?.data?.error?.message || error.message
    };
  }
});

ipcMain.handle('analyze-page', async (event, pageContent) => {
  try {
    if (!settingsData.ai_api_key) {
      throw new Error('API Key não configurada. Configure nas configurações.');
    }

    const content = typeof pageContent === 'string' ? pageContent : pageContent.content || '';
    const pageInfo = typeof pageContent === 'object' ? `Título: ${pageContent.title}\nURL: ${pageContent.url}\n\n` : '';

    const response = await axios.post(
      settingsData.ai_api_url,
      {
        model: settingsData.ai_model,
        messages: [
          {
            role: 'system',
            content: 'Você é um assistente de IA integrado a um navegador web. Seja RÁPIDO e DIRETO. Analise o conteúdo e forneça um resumo conciso em até 200 palavras. Use formatação markdown (###, **, -) para organizar.'
          },
          {
            role: 'user',
            content: `Analise o seguinte conteúdo da página:\n\n${pageInfo}${content.substring(0, 3000)}`
          }
        ],
        max_tokens: 800,
        temperature: 0.3,
        top_p: 0.9,
        frequency_penalty: 0.5,
        stream: false
      },
      {
        headers: {
          'Authorization': `Bearer ${settingsData.ai_api_key}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000 // 30 segundos timeout
      }
    );

    return {
      success: true,
      data: response.data.choices[0].message.content
    };
  } catch (error) {
    console.error('Erro na análise:', error);
    return {
      success: false,
      error: error.response?.data?.error?.message || error.message
    };
  }
});

ipcMain.handle('chat-with-ai', async (event, { message, pageContext }) => {
  try {
    if (!settingsData.ai_api_key) {
      throw new Error('API Key não configurada. Configure nas configurações.');
    }

    // Preparar o conteúdo da página (pode ser múltiplas páginas)
    const pageContent = pageContext?.text || pageContext?.content || '';
    const pageTitle = pageContext?.title || 'Página';
    const isMultiple = pageContext?.isMultiple || false;
    const pageCount = pageContext?.count || 1;

    const contextHeader = isMultiple 
      ? `🧠 IMPORTANTE - VOCÊ TEM O CONTEÚDO DE ${pageCount} PÁGINAS:\nOs textos abaixo foram extraídos de múltiplas páginas. USE TODO ESTE CONTEÚDO para responder às perguntas do usuário. Você pode combinar informações de diferentes páginas.`
      : `🧠 IMPORTANTE - VOCÊ TEM O CONTEÚDO DA PÁGINA:\nO texto abaixo foi extraído da página "${pageTitle}". USE ESTE CONTEÚDO para responder às perguntas do usuário.`;

    const messages = [
      {
        role: 'system',
        content: `Você é um assistente de IA INTELIGENTE integrado a um navegador. Você tem acesso ao CONTEÚDO COMPLETO das páginas que o usuário está visualizando.

${contextHeader}

═══════════════════════════════════════
📰 CONTEÚDO EXTRAÍDO:
═══════════════════════════════════════
${pageContent.substring(0, 15000)}
═══════════════════════════════════════

🎯 SUAS CAPACIDADES:
1. **Reescrever/Criar matérias**: Quando pedirem para criar uma matéria, reescreva o conteúdo acima com suas próprias palavras, mantendo as informações mas mudando a estrutura
2. **Combinar informações**: Se houver múltiplas páginas, combine as informações relevantes
3. **Resumir**: Faça resumos concisos do conteúdo
4. **Extrair dados**: Liste nomes, números, datas, valores mencionados
5. **Responder perguntas**: Use o conteúdo para responder qualquer pergunta
6. **Analisar**: Identifique pontos principais, tom, opinião do autor

📝 REGRAS CRÍTICAS:
- SEMPRE use o conteúdo das páginas fornecido acima
- Quando pedirem "fazer uma matéria" ou "reescrever", use as INFORMAÇÕES do texto mas reescreva com palavras diferentes
- Se houver múltiplas páginas, você pode combinar informações de todas elas
- NÃO peça mais informações se o conteúdo já está disponível acima
- NÃO diga "não tenho acesso" - você TEM o conteúdo!
- Use formatação markdown (###, **, -, >)
- Responda em português brasileiro
- Seja direto e útil

🚫 NUNCA FAÇA:
- Nunca diga "preciso de mais informações" se o conteúdo está acima
- Nunca peça para o usuário fornecer o texto - você já tem!
- Nunca ignore o conteúdo das páginas`
      },
      {
        role: 'user',
        content: message
      }
    ];

    const response = await axios.post(
      settingsData.ai_api_url,
      {
        model: settingsData.ai_model,
        messages: messages,
        max_tokens: 2000, // Aumentado para respostas mais completas
        temperature: 0.3,
        top_p: 0.9,
        frequency_penalty: 0.3,
        stream: false
      },
      {
        headers: {
          'Authorization': `Bearer ${settingsData.ai_api_key}`,
          'Content-Type': 'application/json'
        },
        timeout: 45000 // 45 segundos timeout
      }
    );

    return {
      success: true,
      data: response.data.choices[0].message.content
    };
  } catch (error) {
    console.error('Erro no chat:', error);
    return {
      success: false,
      error: error.response?.data?.error?.message || error.message
    };
  }
});

// Context Menu
ipcMain.handle('show-context-menu', async (event, { x, y }) => {
  const template = [
    {
      label: 'Recortar',
      accelerator: 'CmdOrCtrl+X',
      click: () => {
        mainWindow.webContents.send('context-menu-command', 'cut');
      }
    },
    {
      label: 'Copiar',
      accelerator: 'CmdOrCtrl+C',
      click: () => {
        mainWindow.webContents.send('context-menu-command', 'copy');
      }
    },
    {
      label: 'Colar',
      accelerator: 'CmdOrCtrl+V',
      click: () => {
        mainWindow.webContents.send('context-menu-command', 'paste');
      }
    },
    {
      label: 'Copiar link',
      click: () => {
        mainWindow.webContents.send('context-menu-command', 'copy-link');
      }
    },
    { type: 'separator' },
    {
      label: 'Inspecionar elemento',
      click: () => {
        mainWindow.webContents.send('context-menu-command', 'inspect');
      }
    },
    {
      label: 'Ver código-fonte da página',
      click: () => {
        mainWindow.webContents.send('context-menu-command', 'view-source');
      }
    }
  ];

  const contextMenu = Menu.buildFromTemplate(template);
  contextMenu.popup({ window: mainWindow, x, y });
});


// ===== AGENTE IA AVANÇADO - Automação Web Completa =====

// Prompt do sistema para o agente avançado
const AGENT_SYSTEM_PROMPT = `Você é um AGENTE DE AUTOMAÇÃO WEB AVANÇADO. Você recebe comandos em linguagem natural e retorna código JavaScript para executar na página.

🎯 CAPACIDADES COMPLETAS:

1. **LOGIN EM SITES**
   - Detectar formulários de login (email/username + senha)
   - Preencher credenciais e submeter
   - Lidar com 2FA quando possível (campos de código)

2. **FORMULÁRIOS COMPLEXOS**
   - Inputs de texto, email, telefone, número
   - Selects/Dropdowns (nativos e customizados)
   - Checkboxes e Radio buttons
   - Textareas
   - Date pickers
   - Campos de busca com autocomplete

3. **ELEMENTOS DINÂMICOS**
   - Dropdowns customizados (Select2, Chosen, React-Select)
   - Modals/Dialogs (abrir, fechar, interagir)
   - Tabs e Accordions
   - Menus dropdown
   - Tooltips e Popovers
   - Elementos que aparecem após scroll

4. **NAVEGAÇÃO**
   - Clicar em links e botões
   - Navegar por menus
   - Paginação
   - Scroll para elementos
   - Voltar/Avançar no histórico

5. **UPLOAD DE ARQUIVOS**
   - Simular seleção de arquivo (quando possível)
   - Interagir com dropzones

6. **EXTRAÇÃO DE DADOS**
   - Tabelas
   - Listas
   - Preços e valores
   - Informações de produtos
   - Dados de formulários preenchidos

7. **ESPERA INTELIGENTE**
   - Aguardar elementos aparecerem
   - Aguardar carregamento de página
   - Aguardar animações

📝 REGRAS CRÍTICAS:

1. SEMPRE retorne código JavaScript válido em uma IIFE: (async function() { ... })();
2. Use async/await para operações que precisam de espera
3. SEMPRE retorne: { success: true/false, data: ..., error: ... }
4. Use múltiplos seletores como fallback
5. Dispare eventos corretos (input, change, click, focus, blur)
6. Para React/Vue/Angular, use eventos que propagam (bubbles: true)

🔧 FUNÇÕES HELPER DISPONÍVEIS (use-as no código):

// Esperar elemento aparecer
async function waitFor(selector, timeout = 5000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const el = document.querySelector(selector);
    if (el && el.offsetParent !== null) return el;
    await new Promise(r => setTimeout(r, 100));
  }
  return null;
}

// Preencher input com eventos corretos
function fillInput(el, value) {
  el.focus();
  el.value = value;
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
  el.blur();
}

// Clicar com eventos corretos
function smartClick(el) {
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.focus();
  el.click();
  el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
}

// Selecionar opção em select nativo
function selectOption(selectEl, value) {
  selectEl.value = value;
  selectEl.dispatchEvent(new Event('change', { bubbles: true }));
}

// Selecionar em dropdown customizado (React-Select, Select2, etc)
async function selectCustomDropdown(containerSelector, optionText) {
  const container = document.querySelector(containerSelector);
  if (!container) return false;
  
  // Clicar para abrir
  const trigger = container.querySelector('[class*="control"], [class*="trigger"], .select2-selection, [role="combobox"]') || container;
  trigger.click();
  await new Promise(r => setTimeout(r, 300));
  
  // Encontrar e clicar na opção
  const options = document.querySelectorAll('[class*="option"], [class*="menu"] [role="option"], .select2-results__option, [role="listbox"] [role="option"]');
  for (const opt of options) {
    if (opt.textContent.toLowerCase().includes(optionText.toLowerCase())) {
      opt.click();
      return true;
    }
  }
  return false;
}

// Marcar/desmarcar checkbox
function setCheckbox(el, checked) {
  if (el.checked !== checked) {
    el.click();
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

// Scroll até elemento
function scrollTo(el) {
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

📋 EXEMPLOS DE CÓDIGO:

**LOGIN:**
(async function() {
  async function waitFor(s, t=5000) { const st=Date.now(); while(Date.now()-st<t) { const e=document.querySelector(s); if(e&&e.offsetParent!==null) return e; await new Promise(r=>setTimeout(r,100)); } return null; }
  function fillInput(e,v) { e.focus(); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); }
  
  const emailField = await waitFor('input[type="email"], input[name="email"], input[name="username"], input[id*="email"], input[id*="user"]');
  const passField = await waitFor('input[type="password"], input[name="password"], input[id*="pass"]');
  
  if (!emailField || !passField) return { success: false, error: 'Campos de login não encontrados' };
  
  fillInput(emailField, 'usuario@email.com');
  fillInput(passField, 'senha123');
  
  const submitBtn = document.querySelector('button[type="submit"], input[type="submit"], button[class*="login"], button[class*="submit"], .btn-login');
  if (submitBtn) submitBtn.click();
  
  return { success: true, data: 'Login preenchido e submetido' };
})();

**FORMULÁRIO COMPLEXO:**
(async function() {
  function fillInput(e,v) { e.focus(); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); }
  function selectOption(s,v) { s.value=v; s.dispatchEvent(new Event('change',{bubbles:true})); }
  function setCheckbox(e,c) { if(e.checked!==c) { e.click(); e.dispatchEvent(new Event('change',{bubbles:true})); } }
  
  // Preencher campos
  const nome = document.querySelector('input[name="nome"], input[name="name"], #nome, #name');
  if (nome) fillInput(nome, 'João Silva');
  
  const email = document.querySelector('input[type="email"], input[name="email"]');
  if (email) fillInput(email, 'joao@email.com');
  
  const telefone = document.querySelector('input[type="tel"], input[name="telefone"], input[name="phone"]');
  if (telefone) fillInput(telefone, '11999999999');
  
  // Select
  const estado = document.querySelector('select[name="estado"], select[name="state"], #estado');
  if (estado) selectOption(estado, 'SP');
  
  // Checkbox
  const termos = document.querySelector('input[type="checkbox"][name*="termo"], input[type="checkbox"][name*="agree"]');
  if (termos) setCheckbox(termos, true);
  
  return { success: true, data: 'Formulário preenchido' };
})();

**DROPDOWN CUSTOMIZADO:**
(async function() {
  async function selectCustomDropdown(cs, ot) {
    const c = document.querySelector(cs);
    if (!c) return false;
    const t = c.querySelector('[class*="control"], [class*="trigger"], .select2-selection') || c;
    t.click();
    await new Promise(r => setTimeout(r, 300));
    const opts = document.querySelectorAll('[class*="option"], .select2-results__option');
    for (const o of opts) {
      if (o.textContent.toLowerCase().includes(ot.toLowerCase())) { o.click(); return true; }
    }
    return false;
  }
  
  const result = await selectCustomDropdown('.react-select, .select2-container, [class*="dropdown"]', 'Brasil');
  return { success: result, data: result ? 'Opção selecionada' : 'Opção não encontrada' };
})();

**MODAL:**
(async function() {
  async function waitFor(s, t=5000) { const st=Date.now(); while(Date.now()-st<t) { const e=document.querySelector(s); if(e&&e.offsetParent!==null) return e; await new Promise(r=>setTimeout(r,100)); } return null; }
  
  // Abrir modal
  const openBtn = document.querySelector('[data-toggle="modal"], [data-bs-toggle="modal"], .open-modal, button[class*="modal"]');
  if (openBtn) openBtn.click();
  
  // Esperar modal abrir
  const modal = await waitFor('.modal.show, .modal[style*="display: block"], [role="dialog"][aria-hidden="false"], .modal-open');
  if (!modal) return { success: false, error: 'Modal não abriu' };
  
  return { success: true, data: 'Modal aberto' };
})();

**EXTRAIR TABELA:**
(function() {
  const table = document.querySelector('table');
  if (!table) return { success: false, error: 'Tabela não encontrada' };
  
  const headers = Array.from(table.querySelectorAll('th')).map(th => th.textContent.trim());
  const rows = Array.from(table.querySelectorAll('tbody tr')).map(tr => {
    const cells = Array.from(tr.querySelectorAll('td')).map(td => td.textContent.trim());
    return headers.reduce((obj, h, i) => { obj[h] = cells[i]; return obj; }, {});
  });
  
  return { success: true, data: rows };
})();

**PAGINAÇÃO:**
(async function() {
  async function waitFor(s, t=3000) { const st=Date.now(); while(Date.now()-st<t) { const e=document.querySelector(s); if(e) return e; await new Promise(r=>setTimeout(r,100)); } return null; }
  
  const nextBtn = document.querySelector('.pagination .next, [aria-label="Next"], button[class*="next"], a[class*="next"], .page-next');
  if (!nextBtn || nextBtn.disabled || nextBtn.classList.contains('disabled')) {
    return { success: false, error: 'Não há próxima página' };
  }
  
  nextBtn.click();
  await new Promise(r => setTimeout(r, 1000));
  
  return { success: true, data: 'Navegou para próxima página' };
})();

IMPORTANTE: Adapte os seletores baseado no contexto da página. Use múltiplos seletores como fallback.`;

ipcMain.handle('execute-agent-command', async (event, { command, pageInfo, pageStructure }) => {
  try {
    if (!settingsData.ai_api_key) {
      throw new Error('API Key não configurada.');
    }

    // Construir contexto da página
    let pageContext = `
📄 INFORMAÇÕES DA PÁGINA:
- URL: ${pageInfo?.url || 'N/A'}
- Título: ${pageInfo?.title || 'N/A'}`;

    if (pageStructure) {
      pageContext += `

🏗️ ESTRUTURA DA PÁGINA (elementos interativos encontrados):
${pageStructure}`;
    }

    const messages = [
      {
        role: 'system',
        content: AGENT_SYSTEM_PROMPT + pageContext
      },
      {
        role: 'user',
        content: command
      }
    ];

    const response = await axios.post(
      settingsData.ai_api_url,
      {
        model: settingsData.ai_model,
        messages: messages,
        max_tokens: 2000,
        temperature: 0.1,
        stream: false
      },
      {
        headers: {
          'Authorization': `Bearer ${settingsData.ai_api_key}`,
          'Content-Type': 'application/json'
        },
        timeout: 45000
      }
    );

    let code = response.data.choices[0].message.content;
    
    // Limpar o código (remover markdown se houver)
    code = code.replace(/```javascript\n?/gi, '').replace(/```js\n?/gi, '').replace(/```\n?/g, '').trim();
    
    // Garantir que é uma IIFE
    if (!code.startsWith('(')) {
      code = `(async function() { ${code} })();`;
    }
    
    return {
      success: true,
      code: code
    };
  } catch (error) {
    console.error('Erro no agente:', error);
    return {
      success: false,
      error: error.response?.data?.error?.message || error.message
    };
  }
});

// Executar sequência de comandos do agente
ipcMain.handle('execute-agent-sequence', async (event, { commands, pageInfo }) => {
  try {
    if (!settingsData.ai_api_key) {
      throw new Error('API Key não configurada.');
    }

    const results = [];
    
    for (const cmd of commands) {
      const result = await ipcMain.handle('execute-agent-command', event, { command: cmd, pageInfo });
      results.push({ command: cmd, ...result });
      
      if (!result.success) break; // Parar se houver erro
    }
    
    return {
      success: results.every(r => r.success),
      results: results
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
});

// Analisar estrutura da página para o agente
ipcMain.handle('analyze-page-structure', async (event) => {
  // Este handler será chamado pelo renderer para obter a estrutura
  // A análise real é feita no webview via executeJavaScript
  return { success: true };
});
