// ===== AI BROWSER - Com Leitura Automática e Agente Integrado =====

// Elementos DOM
const tabsContainer = document.getElementById('tabs-container');
const newTabBtn = document.getElementById('new-tab-btn');
const webviewsContainer = document.getElementById('webviews-container');
const urlInput = document.getElementById('url-input');
const backBtn = document.getElementById('back-btn');
const forwardBtn = document.getElementById('forward-btn');
const refreshBtn = document.getElementById('refresh-btn');
const homeBtn = document.getElementById('home-btn');
const goBtn = document.getElementById('go-btn');
const aiChatBtn = document.getElementById('ai-chat-btn');
const settingsBtn = document.getElementById('settings-btn');
const aiPanel = document.getElementById('ai-panel');
const closeAiPanel = document.getElementById('close-ai-panel');
const settingsPanel = document.getElementById('settings-panel');
const closeSettings = document.getElementById('close-settings');
const aiInput = document.getElementById('ai-input');
const aiSendBtn = document.getElementById('ai-send-btn');
const aiPanelContent = document.getElementById('ai-panel-content');
const saveSettingsBtn = document.getElementById('save-settings-btn');
const clearChatBtn = document.getElementById('clear-chat-btn');

// Estado
let currentSettings = {};
let tabs = [];
let activeTabId = null;
let currentMode = 'chat'; // 'chat' ou 'agent'

const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

// ===== SISTEMA DE ABAS =====

function createTab(url = null) {
  const tabId = 'tab-' + Date.now();
  const tabUrl = url || currentSettings.home_url || 'https://www.google.com';
  
  // Criar elemento da aba
  const tabEl = document.createElement('div');
  tabEl.className = 'tab';
  tabEl.id = tabId;
  tabEl.innerHTML = `
    <img class="tab-favicon" src="https://www.google.com/favicon.ico" onerror="this.style.display='none'">
    <span class="tab-title">Nova aba</span>
    <button class="tab-close"><i class="bi bi-x"></i></button>
  `;
  
  // Criar webview
  const webview = document.createElement('webview');
  webview.id = 'wv-' + tabId;
  webview.setAttribute('allowpopups', '');
  webview.setAttribute('useragent', USER_AGENT);
  webview.setAttribute('partition', 'persist:main');
  webview.src = tabUrl;
  
  tabsContainer.appendChild(tabEl);
  webviewsContainer.appendChild(webview);
  
  const tabData = {
    id: tabId,
    url: tabUrl,
    title: 'Nova aba',
    webview: webview,
    element: tabEl,
    pageContexts: [], // Array de contextos (múltiplos links)
    contextLoaded: false
  };
  tabs.push(tabData);
  
  // Events da aba
  tabEl.addEventListener('click', (e) => {
    if (!e.target.closest('.tab-close')) switchToTab(tabId);
  });
  tabEl.querySelector('.tab-close').addEventListener('click', (e) => {
    e.stopPropagation();
    closeTab(tabId);
  });
  
  // Events do webview
  setupWebviewEvents(webview, tabId);
  
  switchToTab(tabId);
  return tabId;
}

function setupWebviewEvents(webview, tabId) {
  webview.addEventListener('did-start-loading', () => {
    if (activeTabId === tabId) {
      refreshBtn.querySelector('i').classList.add('spinning');
    }
  });
  
  webview.addEventListener('did-stop-loading', () => {
    if (activeTabId === tabId) {
      refreshBtn.querySelector('i').classList.remove('spinning');
    }
  });
  
  webview.addEventListener('did-navigate', (e) => {
    const tab = tabs.find(t => t.id === tabId);
    if (tab) {
      const oldUrl = tab.url;
      tab.url = e.url;
      tab.contextLoaded = false; // Marcar que precisa carregar novo contexto
      // NÃO limpar pageContext - vamos acumular!
      
      if (activeTabId === tabId) {
        urlInput.value = e.url;
        updateUrlIcon(e.url);
        // Se painel aberto e URL mudou, adicionar novo contexto (não limpar)
        if (aiPanel.classList.contains('active') && oldUrl !== e.url) {
          addNewPageContext(); // Nova função que adiciona sem limpar
        }
      }
    }
  });
  
  webview.addEventListener('did-finish-load', () => {
    const tab = tabs.find(t => t.id === tabId);
    if (tab && activeTabId === tabId && aiPanel.classList.contains('active') && !tab.contextLoaded) {
      addNewPageContext(); // Adicionar contexto sem limpar
    }
  });
  
  webview.addEventListener('page-title-updated', (e) => {
    const tab = tabs.find(t => t.id === tabId);
    if (tab) {
      tab.title = e.title;
      tab.element.querySelector('.tab-title').textContent = e.title;
    }
  });
  
  webview.addEventListener('page-favicon-updated', (e) => {
    const tab = tabs.find(t => t.id === tabId);
    if (tab && e.favicons?.[0]) {
      tab.element.querySelector('.tab-favicon').src = e.favicons[0];
    }
  });
  
  webview.addEventListener('new-window', (e) => {
    e.preventDefault();
    createTab(e.url);
  });
}

function switchToTab(tabId) {
  tabs.forEach(t => {
    t.element.classList.remove('active');
    t.webview.classList.remove('active');
  });
  
  const tab = tabs.find(t => t.id === tabId);
  if (tab) {
    tab.element.classList.add('active');
    tab.webview.classList.add('active');
    activeTabId = tabId;
    urlInput.value = tab.url;
    updateUrlIcon(tab.url);
  }
}

function closeTab(tabId) {
  const idx = tabs.findIndex(t => t.id === tabId);
  if (idx === -1) return;
  
  tabs[idx].element.remove();
  tabs[idx].webview.remove();
  tabs.splice(idx, 1);
  
  if (tabs.length === 0) {
    createTab();
  } else if (activeTabId === tabId) {
    switchToTab(tabs[Math.min(idx, tabs.length - 1)].id);
  }
}

function getActiveTab() {
  return tabs.find(t => t.id === activeTabId);
}

function getActiveWebview() {
  return getActiveTab()?.webview;
}

// ===== NAVEGAÇÃO =====

function navigateToUrl() {
  let url = urlInput.value.trim();
  if (!url) return;
  
  if (!url.match(/^https?:\/\//i)) {
    url = url.includes('.') && !url.includes(' ') 
      ? 'https://' + url 
      : 'https://www.google.com/search?q=' + encodeURIComponent(url);
  }
  
  const wv = getActiveWebview();
  if (wv) wv.src = url;
  goBtn.style.display = 'none';
}

function updateUrlIcon(url) {
  const icon = document.querySelector('.url-icon');
  if (url?.startsWith('https://')) {
    icon.className = 'bi bi-lock-fill url-icon';
  } else if (url?.startsWith('http://')) {
    icon.className = 'bi bi-info-circle url-icon';
  } else {
    icon.className = 'bi bi-search url-icon';
  }
}

// ===== PAINEL DE IA =====

function toggleAiPanel() {
  settingsPanel.classList.remove('active');
  const wasActive = aiPanel.classList.contains('active');
  aiPanel.classList.toggle('active');
  
  if (!wasActive && aiPanel.classList.contains('active')) {
    loadPageContextAuto();
  }
}

// Carregar contexto inicial (primeira vez que abre o painel)
async function loadPageContextAuto() {
  const tab = getActiveTab();
  if (!tab) return;
  
  // Limpar conteúdo (só na primeira vez da aba)
  aiPanelContent.innerHTML = '';
  tab.pageContexts = []; // Resetar contextos
  
  await extractAndShowContext(tab, true);
}

// Adicionar novo contexto sem limpar o anterior (quando navega na mesma aba)
async function addNewPageContext() {
  const tab = getActiveTab();
  if (!tab) return;
  
  // Verificar se já tem esse URL nos contextos
  const alreadyHas = tab.pageContexts?.some(ctx => ctx.url === tab.url);
  if (alreadyHas) return;
  
  // Mostrar notificação de novo link
  showNewLinkNotification(tab.url);
  
  await extractAndShowContext(tab, false);
}

// Função principal de extração
async function extractAndShowContext(tab, isFirst) {
  const statusId = 'status-' + Date.now();
  showReadingStatus('loading', tab.title || 'Página', tab.url, 0, '', statusId);
  
  try {
    const content = await extractPageContent();
    
    if (content && content.text && content.text.length > 50) {
      // Adicionar ao array de contextos
      tab.pageContexts = tab.pageContexts || [];
      tab.pageContexts.push(content);
      tab.contextLoaded = true;
      updateReadingStatus(statusId, 'success', content.title, tab.url, content.text.length);
      showContextCount(tab.pageContexts.length);
    } else {
      // Tentar com screenshot
      updateReadingStatus(statusId, 'loading', tab.title, tab.url, 0, 'Tentando via screenshot...');
      const screenshot = await captureScreenshot();
      
      if (screenshot) {
        const result = await window.electronAPI.analyzeScreenshot(screenshot, 
          'Extraia TODO o texto visível desta página. Liste título, conteúdo principal, e informações relevantes.');
        
        if (result.success) {
          const ctx = { title: tab.title, url: tab.url, text: result.data, fromScreenshot: true };
          tab.pageContexts = tab.pageContexts || [];
          tab.pageContexts.push(ctx);
          tab.contextLoaded = true;
          updateReadingStatus(statusId, 'success', tab.title, tab.url, result.data.length, 'Via Screenshot');
          showContextCount(tab.pageContexts.length);
        } else {
          updateReadingStatus(statusId, 'error', tab.title, tab.url);
        }
      } else {
        updateReadingStatus(statusId, 'error', tab.title, tab.url);
      }
    }
  } catch (e) {
    console.error('Erro ao carregar contexto:', e);
    updateReadingStatus(statusId, 'error', tab.title, tab.url);
  }
}

// Mostrar notificação de novo link detectado
function showNewLinkNotification(url) {
  const notif = document.createElement('div');
  notif.className = 'new-link-notification';
  notif.innerHTML = `
    <i class="bi bi-link-45deg"></i>
    <span>Novo link detectado! Extraindo conteúdo...</span>
  `;
  aiPanelContent.appendChild(notif);
  aiPanelContent.scrollTop = aiPanelContent.scrollHeight;
  
  // Remover após 3 segundos
  setTimeout(() => notif.remove(), 3000);
}

// Mostrar contador de contextos
function showContextCount(count) {
  let counter = document.getElementById('context-counter');
  if (!counter) {
    counter = document.createElement('div');
    counter.id = 'context-counter';
    counter.className = 'context-counter';
    aiPanelContent.insertBefore(counter, aiPanelContent.firstChild);
  }
  counter.innerHTML = `
    <i class="bi bi-layers"></i>
    <span>${count} ${count === 1 ? 'página carregada' : 'páginas carregadas'}</span>
    <button class="clear-contexts-btn" title="Limpar todos os contextos">
      <i class="bi bi-trash3"></i>
    </button>
  `;
  
  counter.querySelector('.clear-contexts-btn').addEventListener('click', () => {
    const tab = getActiveTab();
    if (tab) {
      tab.pageContexts = [];
      loadPageContextAuto();
    }
  });
}

function showReadingStatus(status, title, url, charCount = 0, method = '', statusId = null) {
  const id = statusId || 'page-status';
  let statusDiv = document.getElementById(id);
  if (!statusDiv) {
    statusDiv = document.createElement('div');
    statusDiv.id = id;
    statusDiv.className = 'page-status';
    aiPanelContent.appendChild(statusDiv);
  }
  
  const shortUrl = url ? new URL(url).hostname : '';
  
  if (status === 'loading') {
    statusDiv.innerHTML = `
      <div class="status-card loading">
        <div class="status-icon"><i class="bi bi-arrow-repeat spinning"></i></div>
        <div class="status-info">
          <div class="status-title">Lendo página...</div>
          <div class="status-url">${shortUrl}</div>
          ${method ? `<div class="status-method">${method}</div>` : ''}
        </div>
      </div>
    `;
  } else if (status === 'success') {
    const methodText = method || (charCount > 0 ? 'Via Texto' : '');
    statusDiv.innerHTML = `
      <div class="status-card success">
        <div class="status-icon"><i class="bi bi-check-circle-fill"></i></div>
        <div class="status-info">
          <div class="status-title">${title || 'Página'}</div>
          <div class="status-url">${shortUrl}</div>
          <div class="status-meta">
            <span class="badge success">${methodText}</span>
            <span class="char-count">${formatNumber(charCount)} caracteres</span>
          </div>
        </div>
      </div>
      <div class="ready-message">
        <i class="bi bi-chat-dots"></i>
        Pronto! Pergunte qualquer coisa sobre esta página ou use o Agente para interagir.
      </div>
      <div class="quick-actions">
        <button class="quick-btn" data-action="rewrite"><i class="bi bi-pencil-square"></i> Criar matéria</button>
        <button class="quick-btn" data-action="summarize"><i class="bi bi-list-check"></i> Resumir</button>
        <button class="quick-btn" data-action="main-points"><i class="bi bi-bookmark"></i> Pontos principais</button>
        <button class="quick-btn" data-action="extract-data"><i class="bi bi-table"></i> Extrair dados</button>
      </div>
    `;
    
    // Event listeners para ações rápidas
    statusDiv.querySelectorAll('.quick-btn').forEach(btn => {
      btn.addEventListener('click', () => handleQuickAction(btn.dataset.action));
    });
  } else {
    statusDiv.innerHTML = `
      <div class="status-card error">
        <div class="status-icon"><i class="bi bi-exclamation-triangle"></i></div>
        <div class="status-info">
          <div class="status-title">Não foi possível ler a página</div>
          <div class="status-url">${shortUrl}</div>
        </div>
      </div>
      <button class="retry-btn" id="retry-read"><i class="bi bi-arrow-repeat"></i> Tentar novamente</button>
    `;
    
    document.getElementById('retry-read')?.addEventListener('click', loadPageContextAuto);
  }
  
}

// Atualizar status existente
function updateReadingStatus(statusId, status, title, url, charCount = 0, method = '') {
  const statusDiv = document.getElementById(statusId);
  if (statusDiv) {
    // Chamar showReadingStatus para atualizar o conteúdo
    showReadingStatus(status, title, url, charCount, method, statusId);
  }
}

function handleQuickAction(action) {
  const prompts = {
    'rewrite': 'Reescreva o conteúdo desta página como uma matéria jornalística original. Use as mesmas informações mas com palavras e estrutura diferentes. Mantenha os fatos, nomes, números e citações, mas reformule o texto completamente.',
    'summarize': 'Resuma o conteúdo desta página de forma clara e objetiva em 3-5 parágrafos',
    'main-points': 'Liste os pontos principais desta página em tópicos organizados',
    'extract-data': 'Extraia os dados mais importantes desta página: nomes de pessoas, valores, datas, números, estatísticas, etc. Organize em uma lista.'
  };
  
  if (prompts[action]) {
    aiInput.value = prompts[action];
    sendMessage();
  }
}

// ===== EXTRAÇÃO DE CONTEÚDO =====

// Combinar múltiplos contextos em um só para enviar à IA
function combineContexts(contexts) {
  if (!contexts || contexts.length === 0) return null;
  if (contexts.length === 1) return contexts[0];
  
  // Combinar todos os textos com separadores claros
  let combinedText = '';
  contexts.forEach((ctx, index) => {
    combinedText += `\n\n═══════════════════════════════════════\n`;
    combinedText += `📄 PÁGINA ${index + 1}: ${ctx.title || 'Sem título'}\n`;
    combinedText += `🔗 URL: ${ctx.url || 'N/A'}\n`;
    combinedText += `═══════════════════════════════════════\n\n`;
    combinedText += ctx.text || '';
  });
  
  return {
    title: `${contexts.length} páginas combinadas`,
    url: contexts.map(c => c.url).join(' | '),
    text: combinedText,
    isMultiple: true,
    count: contexts.length
  };
}

async function extractPageContent() {
  const wv = getActiveWebview();
  if (!wv) return null;
  
  try {
    const result = await wv.executeJavaScript(`
      (function() {
        const title = document.title;
        const url = window.location.href;
        let text = '';
        
        // Tentar artigo principal
        const main = document.querySelector('article, main, [role="main"], .content, .post');
        if (main) {
          text = main.innerText;
        } else {
          // Pegar elementos de texto
          const els = document.querySelectorAll('h1,h2,h3,h4,p,li,td,th,span,div');
          const seen = new Set();
          els.forEach(el => {
            const t = el.innerText?.trim();
            if (t && t.length > 15 && !seen.has(t)) {
              seen.add(t);
              text += t + '\\n';
            }
          });
        }
        
        return JSON.stringify({ title, url, text: text.substring(0, 20000) });
      })();
    `);
    return JSON.parse(result);
  } catch (e) {
    return null;
  }
}

async function captureScreenshot() {
  try {
    const result = await window.electronAPI.captureScreenshot();
    return result.success ? result.data : null;
  } catch (e) {
    return null;
  }
}

// ===== AGENTE AVANÇADO - Funções de Automação =====

// Analisar estrutura da página para o agente
async function analyzePageStructure() {
  const wv = getActiveWebview();
  if (!wv) return null;
  
  try {
    const structure = await wv.executeJavaScript(`
      (function() {
        const elements = {
          forms: [],
          inputs: [],
          buttons: [],
          links: [],
          selects: [],
          checkboxes: [],
          modals: [],
          dropdowns: []
        };
        
        // Formulários
        document.querySelectorAll('form').forEach((form, i) => {
          elements.forms.push({
            index: i,
            id: form.id || null,
            action: form.action || null,
            method: form.method || 'get',
            fields: form.querySelectorAll('input, select, textarea').length
          });
        });
        
        // Inputs
        document.querySelectorAll('input:not([type="hidden"])').forEach(input => {
          if (input.offsetParent !== null) {
            elements.inputs.push({
              type: input.type || 'text',
              name: input.name || null,
              id: input.id || null,
              placeholder: input.placeholder || null,
              label: document.querySelector('label[for="' + input.id + '"]')?.textContent?.trim() || null,
              required: input.required,
              value: input.type === 'password' ? '***' : (input.value?.substring(0, 50) || null)
            });
          }
        });
        
        // Botões
        document.querySelectorAll('button, input[type="submit"], input[type="button"], [role="button"]').forEach(btn => {
          if (btn.offsetParent !== null) {
            elements.buttons.push({
              text: btn.textContent?.trim()?.substring(0, 50) || btn.value || null,
              type: btn.type || null,
              id: btn.id || null,
              class: btn.className?.substring(0, 100) || null
            });
          }
        });
        
        // Selects
        document.querySelectorAll('select').forEach(select => {
          if (select.offsetParent !== null) {
            const options = Array.from(select.options).slice(0, 10).map(o => o.text);
            elements.selects.push({
              name: select.name || null,
              id: select.id || null,
              options: options,
              selected: select.options[select.selectedIndex]?.text || null
            });
          }
        });
        
        // Checkboxes e Radios
        document.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach(cb => {
          if (cb.offsetParent !== null) {
            elements.checkboxes.push({
              type: cb.type,
              name: cb.name || null,
              id: cb.id || null,
              label: document.querySelector('label[for="' + cb.id + '"]')?.textContent?.trim() || 
                     cb.closest('label')?.textContent?.trim() || null,
              checked: cb.checked
            });
          }
        });
        
        // Dropdowns customizados (React-Select, Select2, etc)
        document.querySelectorAll('[class*="select"], [class*="dropdown"], [role="combobox"], [role="listbox"]').forEach(dd => {
          if (dd.offsetParent !== null && !dd.tagName.toLowerCase().match(/^(select|option)$/)) {
            elements.dropdowns.push({
              class: dd.className?.substring(0, 100) || null,
              text: dd.textContent?.trim()?.substring(0, 50) || null
            });
          }
        });
        
        // Modals
        document.querySelectorAll('[role="dialog"], .modal, [class*="modal"], [class*="dialog"]').forEach(modal => {
          elements.modals.push({
            id: modal.id || null,
            class: modal.className?.substring(0, 100) || null,
            visible: modal.offsetParent !== null || modal.style.display !== 'none'
          });
        });
        
        return JSON.stringify(elements, null, 2);
      })();
    `);
    return structure;
  } catch (e) {
    console.error('Erro ao analisar estrutura:', e);
    return null;
  }
}

// Executar comando do agente com retry
async function executeAgentWithRetry(command, processId, maxRetries = 2) {
  const tab = getActiveTab();
  const pageInfo = { url: tab?.url, title: tab?.title };
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      // Na primeira tentativa ou após erro, analisar estrutura
      let pageStructure = null;
      if (attempt === 0 || attempt > 0) {
        addStep(processId, 'bi-search', 'Analisando estrutura da página...');
        pageStructure = await analyzePageStructure();
        updateStep(processId, pageStructure ? 'done' : 'error');
      }
      
      addStep(processId, 'bi-robot', attempt > 0 ? `Tentativa ${attempt + 1}: Gerando código...` : 'Gerando código de automação...');
      const codeResult = await window.electronAPI.executeAgentCommand(command, pageInfo, pageStructure);
      
      if (!codeResult.success) {
        updateStep(processId, 'error');
        if (attempt === maxRetries) {
          return { success: false, error: codeResult.error };
        }
        continue;
      }
      
      updateStep(processId, 'done');
      addStep(processId, 'bi-play-circle', 'Executando na página...');
      
      // Executar o código
      const execResult = await getActiveWebview().executeJavaScript(codeResult.code);
      
      if (execResult?.success) {
        updateStep(processId, 'done');
        return { success: true, data: execResult.data };
      } else {
        updateStep(processId, 'error');
        if (attempt === maxRetries) {
          return { success: false, error: execResult?.error || 'Erro na execução' };
        }
        // Adicionar contexto do erro para próxima tentativa
        command = `${command}\n\nERRO ANTERIOR: ${execResult?.error}. Tente uma abordagem diferente.`;
      }
    } catch (e) {
      updateStep(processId, 'error');
      if (attempt === maxRetries) {
        return { success: false, error: e.message };
      }
    }
  }
  
  return { success: false, error: 'Máximo de tentativas excedido' };
}

// Detectar se é comando de agente
function isAgentCommand(message) {
  const agentPatterns = [
    /\b(clica|clicar|clique|click)\b/i,
    /\b(preenche|preencher|preencha|digita|digitar|digite|escreve|escrever|escreva)\b/i,
    /\b(seleciona|selecionar|selecione|escolhe|escolher|escolha)\b/i,
    /\b(faz|fazer|faça)\s+(login|cadastro|registro)/i,
    /\b(envia|enviar|envie|submit)\b/i,
    /\b(abre|abrir|abra)\s+(modal|menu|dropdown)/i,
    /\b(fecha|fechar|feche)\s+(modal|menu|popup)/i,
    /\b(marca|marcar|marque|desmarca|desmarcar)\b.*\b(checkbox|opção)/i,
    /\b(scroll|rola|rolar)\b/i,
    /\b(navega|navegar|navegue|vai|vá)\s+(para|até|pro)/i,
    /\b(extrai|extrair|extraia|pega|pegar|pegue)\s+(dados|tabela|preços|lista)/i,
    /\b(upload|anexa|anexar|anexe)\b/i,
    /\b(próxima|anterior)\s+página/i,
    /\b(aceita|aceitar|aceite)\s+(termos|cookies)/i
  ];
  
  return agentPatterns.some(pattern => pattern.test(message));
}

// ===== ENVIO DE MENSAGEM (Chat + Agente) =====

async function sendMessage() {
  const message = aiInput.value.trim();
  if (!message) return;
  
  aiInput.value = '';
  aiInput.style.height = 'auto';
  
  // Mostrar mensagem do usuário
  showUserMessage(message);
  
  // Criar processo de pensamento
  const processId = createThinkingProcess();
  
  try {
    const tab = getActiveTab();
    let result;
    
    // Detectar modo automaticamente se não estiver explícito
    const useAgent = currentMode === 'agent' || (currentMode === 'chat' && isAgentCommand(message));
    
    if (useAgent) {
      // MODO AGENTE AVANÇADO
      result = await executeAgentWithRetry(message, processId);
      
      if (result.success) {
        const responseText = typeof result.data === 'object' 
          ? '✅ **Ação executada com sucesso!**\n\n```json\n' + JSON.stringify(result.data, null, 2) + '\n```'
          : '✅ **' + (result.data || 'Comando executado com sucesso!') + '**';
        showProcessResponse(processId, responseText);
      } else {
        showProcessError(processId, result.error);
      }
      
    } else {
      // MODO CHAT
      const needsScreenshot = /tela|imagem|screenshot|print|vejo|visual|foto/i.test(message);
      
      if (needsScreenshot) {
        addStep(processId, 'bi-camera', 'Capturando tela...');
        const screenshot = await captureScreenshot();
        updateStep(processId, screenshot ? 'done' : 'error');
        
        if (screenshot) {
          addStep(processId, 'bi-eye', 'Analisando imagem...');
          result = await window.electronAPI.analyzeScreenshot(screenshot, message);
          updateStep(processId, result.success ? 'done' : 'error');
        }
      } else {
        // Usar contextos acumulados (múltiplas páginas)
        const contexts = tab?.pageContexts || [];
        
        if (contexts.length === 0) {
          addStep(processId, 'bi-file-text', 'Lendo página...');
          const content = await extractPageContent();
          if (content) {
            tab.pageContexts = [content];
          }
          updateStep(processId, content ? 'done' : 'error');
        } else {
          addStep(processId, 'bi-layers', `Usando ${contexts.length} contexto(s) carregado(s)`);
          updateStep(processId, 'done');
        }
        
        // Combinar todos os contextos em um só
        const combinedContext = combineContexts(tab?.pageContexts || []);
        
        addStep(processId, 'bi-cpu', 'Processando...');
        result = await window.electronAPI.chatWithAI(message, combinedContext);
        updateStep(processId, result?.success ? 'done' : 'error');
      }
      
      if (result?.success) {
        showProcessResponse(processId, result.data);
      } else {
        showProcessError(processId, result?.error || 'Erro ao processar');
      }
    }
    
  } catch (e) {
    showProcessError(processId, e.message);
  }
}

// ===== UI DO CHAT =====

function showUserMessage(text) {
  const div = document.createElement('div');
  div.className = 'message user';
  div.innerHTML = `<div class="message-content">${escapeHtml(text)}</div>`;
  aiPanelContent.appendChild(div);
  scrollToBottom();
}

let currentProcess = null;

function createThinkingProcess() {
  const id = 'process-' + Date.now();
  const div = document.createElement('div');
  div.className = 'thinking-process';
  div.id = id;
  div.innerHTML = `
    <div class="process-header">
      <div class="process-avatar"><i class="bi bi-stars"></i></div>
      <div class="process-info">
        <span class="process-label">Assistente IA</span>
        <span class="process-status">Processando...</span>
      </div>
    </div>
    <div class="process-steps"></div>
    <div class="process-response" style="display:none;"></div>
  `;
  aiPanelContent.appendChild(div);
  currentProcess = { id, stepCount: 0 };
  scrollToBottom();
  return id;
}

function addStep(processId, icon, text) {
  const process = document.getElementById(processId);
  if (!process) return;
  
  currentProcess.stepCount++;
  const stepId = `${processId}-step-${currentProcess.stepCount}`;
  
  const step = document.createElement('div');
  step.className = 'process-step loading';
  step.id = stepId;
  step.innerHTML = `
    <div class="step-icon"><i class="bi bi-arrow-repeat spinning"></i></div>
    <div class="step-text"><i class="bi ${icon}"></i> ${text}</div>
  `;
  
  process.querySelector('.process-steps').appendChild(step);
  scrollToBottom();
  return stepId;
}

function updateStep(processId, status) {
  const stepId = `${processId}-step-${currentProcess.stepCount}`;
  const step = document.getElementById(stepId);
  if (!step) return;
  
  step.className = `process-step ${status}`;
  const icon = step.querySelector('.step-icon i');
  icon.className = status === 'done' ? 'bi bi-check-circle-fill' : 'bi bi-x-circle-fill';
}

function showProcessResponse(processId, content) {
  const process = document.getElementById(processId);
  if (!process) return;
  
  process.querySelector('.process-status').textContent = 'Concluído';
  process.querySelector('.process-status').classList.add('done');
  
  const response = process.querySelector('.process-response');
  response.style.display = 'block';
  response.innerHTML = `
    <div class="response-divider"><span>Resposta</span></div>
    <div class="response-body">${formatMarkdown(content)}</div>
    <div class="response-actions">
      <button class="action-btn copy-btn"><i class="bi bi-clipboard"></i> Copiar</button>
    </div>
  `;
  
  response.querySelector('.copy-btn').addEventListener('click', function() {
    navigator.clipboard.writeText(content);
    this.innerHTML = '<i class="bi bi-check"></i> Copiado!';
    setTimeout(() => this.innerHTML = '<i class="bi bi-clipboard"></i> Copiar', 2000);
  });
  
  scrollToBottom();
}

function showProcessError(processId, error) {
  const process = document.getElementById(processId);
  if (!process) return;
  
  process.querySelector('.process-status').textContent = 'Erro';
  process.querySelector('.process-status').classList.add('error');
  
  const response = process.querySelector('.process-response');
  response.style.display = 'block';
  response.innerHTML = `<div class="response-error"><i class="bi bi-exclamation-triangle"></i> ${error}</div>`;
  
  scrollToBottom();
}

function scrollToBottom() {
  aiPanelContent.scrollTop = aiPanelContent.scrollHeight;
}

// ===== FORMATAÇÃO =====

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatNumber(n) {
  return n >= 1000 ? (n/1000).toFixed(1) + 'k' : n.toString();
}

function formatMarkdown(text) {
  let f = escapeHtml(text);
  f = f.replace(/```(\w*)\n?([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
  f = f.replace(/`([^`]+)`/g, '<code>$1</code>');
  f = f.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  f = f.replace(/^## (.+)$/gm, '<h4>$1</h4>');
  f = f.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  f = f.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  f = f.replace(/^- (.+)$/gm, '<li>$1</li>');
  f = f.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');
  f = f.replace(/(<li>.*<\/li>)+/gs, '<ul>$&</ul>');
  f = f.replace(/\n\n+/g, '</p><p>');
  return '<p>' + f + '</p>';
}

// ===== CONFIGURAÇÕES =====

function loadSettingsToForm() {
  document.getElementById('ai-api-key').value = currentSettings.ai_api_key || '';
  document.getElementById('ai-api-url').value = currentSettings.ai_api_url || 'https://api.together.xyz/v1/chat/completions';
  document.getElementById('ai-model').value = currentSettings.ai_model || 'deepseek-ai/DeepSeek-V3';
  document.getElementById('home-url').value = currentSettings.home_url || 'https://www.google.com';
}

async function saveSettings() {
  const settings = {
    ai_api_key: document.getElementById('ai-api-key').value,
    ai_api_url: document.getElementById('ai-api-url').value,
    ai_model: document.getElementById('ai-model').value,
    home_url: document.getElementById('home-url').value
  };
  
  if (await window.electronAPI.saveSettings(settings)) {
    currentSettings = settings;
    alert('Configurações salvas!');
    settingsPanel.classList.remove('active');
  }
}

// ===== INICIALIZAÇÃO =====

async function init() {
  currentSettings = await window.electronAPI.getSettings();
  loadSettingsToForm();
  
  createTab();
  
  // Navegação
  newTabBtn.addEventListener('click', () => createTab());
  backBtn.addEventListener('click', () => getActiveWebview()?.goBack());
  forwardBtn.addEventListener('click', () => getActiveWebview()?.goForward());
  refreshBtn.addEventListener('click', () => getActiveWebview()?.reload());
  homeBtn.addEventListener('click', () => {
    const wv = getActiveWebview();
    if (wv) wv.src = currentSettings.home_url || 'https://www.google.com';
  });
  
  goBtn.addEventListener('click', navigateToUrl);
  urlInput.addEventListener('keypress', e => { if (e.key === 'Enter') navigateToUrl(); });
  urlInput.addEventListener('input', () => goBtn.style.display = urlInput.value.trim() ? 'flex' : 'none');
  urlInput.addEventListener('focus', () => urlInput.select());
  
  // Painel IA
  aiChatBtn.addEventListener('click', toggleAiPanel);
  closeAiPanel.addEventListener('click', () => aiPanel.classList.remove('active'));
  clearChatBtn.addEventListener('click', loadPageContextAuto);
  
  // Configurações
  settingsBtn.addEventListener('click', () => {
    aiPanel.classList.remove('active');
    settingsPanel.classList.toggle('active');
  });
  closeSettings.addEventListener('click', () => settingsPanel.classList.remove('active'));
  saveSettingsBtn.addEventListener('click', saveSettings);
  
  // Chat
  aiSendBtn.addEventListener('click', sendMessage);
  aiInput.addEventListener('keypress', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
  aiInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 100) + 'px';
  });
  
  // Toggle de modo (Chat/Agente)
  const agentQuickPanel = document.getElementById('agent-quick-panel');
  
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentMode = btn.dataset.mode;
      
      // Mostrar/esconder painel de ações rápidas
      if (agentQuickPanel) {
        agentQuickPanel.style.display = currentMode === 'agent' ? 'block' : 'none';
      }
      
      aiInput.placeholder = currentMode === 'agent' 
        ? 'Digite um comando (ex: Faça login com email teste@email.com)...'
        : 'Pergunte algo sobre a página...';
    });
  });
  
  // Ações rápidas do agente
  document.querySelectorAll('.agent-suggestion').forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.cmd;
      if (cmd) {
        aiInput.value = cmd;
        sendMessage();
      }
    });
  });
}

// ===== FUNÇÕES AUXILIARES DO AGENTE =====

// Mostrar capacidades do agente quando modo é ativado
function showAgentCapabilities() {
  const capabilities = `
    <div class="agent-welcome-card">
      <div class="agent-icon-large">
        <i class="bi bi-robot"></i>
      </div>
      <h3>Agente de Automação Web</h3>
      <p>Posso interagir com qualquer página web. Experimente:</p>
      <div class="agent-capabilities">
        <div class="capability-item">
          <i class="bi bi-box-arrow-in-right"></i>
          <span>Login em sites</span>
        </div>
        <div class="capability-item">
          <i class="bi bi-ui-checks"></i>
          <span>Preencher formulários</span>
        </div>
        <div class="capability-item">
          <i class="bi bi-cursor"></i>
          <span>Clicar em elementos</span>
        </div>
        <div class="capability-item">
          <i class="bi bi-list-ul"></i>
          <span>Selecionar dropdowns</span>
        </div>
        <div class="capability-item">
          <i class="bi bi-table"></i>
          <span>Extrair dados</span>
        </div>
        <div class="capability-item">
          <i class="bi bi-window"></i>
          <span>Interagir com modals</span>
        </div>
        <div class="capability-item">
          <i class="bi bi-arrow-left-right"></i>
          <span>Navegar páginas</span>
        </div>
        <div class="capability-item">
          <i class="bi bi-upload"></i>
          <span>Upload de arquivos</span>
        </div>
      </div>
    </div>
  `;
  return capabilities;
}

document.addEventListener('DOMContentLoaded', init);
