const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getSettings: () => ipcRenderer.invoke('get-settings'),
  saveSettings: (settings) => ipcRenderer.invoke('save-settings', settings),
  captureScreenshot: () => ipcRenderer.invoke('capture-screenshot'),
  analyzePage: (pageContent) => ipcRenderer.invoke('analyze-page', pageContent),
  analyzeScreenshot: (imageBase64, userMessage) => ipcRenderer.invoke('analyze-screenshot', { imageBase64, userMessage }),
  chatWithAI: (message, pageContext) => ipcRenderer.invoke('chat-with-ai', { message, pageContext }),
  showContextMenu: (x, y) => ipcRenderer.invoke('show-context-menu', { x, y }),
  contextMenuAction: (action) => ipcRenderer.invoke('context-menu-action', action),
  onContextMenuCommand: (callback) => ipcRenderer.on('context-menu-command', (_event, command) => callback(command)),
  
  // Agente IA Avançado
  executeAgentCommand: (command, pageInfo, pageStructure) => ipcRenderer.invoke('execute-agent-command', { command, pageInfo, pageStructure }),
  executeAgentSequence: (commands, pageInfo) => ipcRenderer.invoke('execute-agent-sequence', { commands, pageInfo })
});
