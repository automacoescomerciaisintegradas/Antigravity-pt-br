import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

let myStatusBarItem: vscode.StatusBarItem;
let isOn = false;
let isMultiTab = false;

// Interface for the config file
interface AntigravityConfig {
    antigravity_executable: string;
    antigravity_args: string[];
}

export function activate(context: vscode.ExtensionContext) {
    console.log('Congratulations, your extension "auto-all-antigravity" is now active!');

    // Create Status Bar Item
    myStatusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    context.subscriptions.push(myStatusBarItem);
    updateStatusBar();
    myStatusBarItem.show();

    // Command: Toggle ON/OFF
    context.subscriptions.push(vscode.commands.registerCommand('auto-all-antigravity.toggleOnOff', () => {
        isOn = !isOn;
        updateStatusBar();
        vscode.window.showInformationMessage(`Auto-All Antigravity: ${isOn ? 'ACTIVATED' : 'DEACTIVATED'}`);
        if (isOn) {
            checkAndLoadConfig();
        }
    }));

    // Command: Toggle Multi-Tab Mode
    context.subscriptions.push(vscode.commands.registerCommand('auto-all-antigravity.toggleMultiTab', () => {
        isMultiTab = !isMultiTab;
        updateStatusBar();
        vscode.window.showInformationMessage(`Auto-All Antigravity: Multi-Tab Mode ${isMultiTab ? 'ON' : 'OFF'}`);
    }));

    // Command: Settings (Impact Panel)
    context.subscriptions.push(vscode.commands.registerCommand('auto-all-antigravity.openSettings', () => {
        createImpactPanel(context);
    }));

    // Initial check
    checkAndLoadConfig();
}

function updateStatusBar() {
    const icon = isOn ? '$(rocket)' : '$(circle-slash)';
    const text = `Antigravity: ${isOn ? 'ON' : 'OFF'} | ${isMultiTab ? 'Multi' : 'Single'}`;
    myStatusBarItem.text = `${icon} ${text}`;
    myStatusBarItem.tooltip = "Click to open settings";
    myStatusBarItem.command = 'auto-all-antigravity.openSettings';

    if (isOn) {
        myStatusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
    } else {
        myStatusBarItem.backgroundColor = undefined;
    }
}

function checkAndLoadConfig() {
    try {
        const homeDir = os.homedir();
        const configPath = path.join(homeDir, '.antigravity_tools', 'gui_config.json');

        if (fs.existsSync(configPath)) {
            const configContent = fs.readFileSync(configPath, 'utf8');
            const config: AntigravityConfig = JSON.parse(configContent);
            console.log('Antigravity Config Loaded:', config);
            // Here you would functionally use the config
            // For now we just acknowledge it
        } else {
            console.log('Antigravity config not found at:', configPath);
        }
    } catch (error) {
        console.error('Error loading Antigravity config:', error);
    }
}

function createImpactPanel(context: vscode.ExtensionContext) {
    const panel = vscode.window.createWebviewPanel(
        'antigravitySettings',
        'Painel de Impacto Antigravity',
        vscode.ViewColumn.One,
        {
            enableScripts: true
        }
    );

    panel.webview.html = getWebviewContent();
}

function getWebviewContent() {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Painel de Impacto</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            padding: 20px;
            background-color: #1e1e1e; /* Dark background */
            color: #ffffff;
        }
        h1 {
            color: #007acc;
            text-transform: uppercase;
            letter-spacing: 2px;
            border-bottom: 1px solid #333;
            padding-bottom: 10px;
        }
        .card {
            background-color: #252526;
            padding: 15px;
            margin-bottom: 15px;
            border-radius: 5px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.3);
            border-left: 4px solid #007acc;
        }
        .status-indicator {
            display: inline-block;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background-color: #00ff00;
            margin-right: 10px;
        }
        .metric {
            font-size: 2em;
            font-weight: bold;
            color: #4ec9b0;
        }
        .label {
            font-size: 0.9em;
            color: #cccccc;
        }
        button {
            background-color: #0e639c;
            color: white;
            border: none;
            padding: 10px 20px;
            cursor: pointer;
            font-size: 14px;
            border-radius: 2px;
            transition: background 0.3s;
        }
        button:hover {
            background-color: #1177bb;
        }
    </style>
</head>
<body>
    <h1>Painel de Impacto Antigravity</h1>
    
    <div class="card">
        <h2>Status do Sistema</h2>
        <p><span class="status-indicator"></span>Conectado ao Antigravity Manager</p>
        <p>Versão: 1.0.11</p>
    </div>

    <div class="card">
        <h2>Métricas de Automação</h2>
        <div style="display: flex; gap: 40px;">
            <div>
                <div class="metric">100%</div>
                <div class="label">Eficiência</div>
            </div>
            <div>
                <div class="metric">0ms</div>
                <div class="label">Latência</div>
            </div>
             <div>
                <div class="metric">∞</div>
                <div class="label">Potencial</div>
            </div>
        </div>
    </div>

    <div class="card">
        <h2>Configuração Rápida</h2>
        <p>Gerencie suas configurações de automação diretamente por aqui.</p>
        <button onclick="console.log('Sync triggered')">Sincronizar Cloud</button>
    </div>

    <footer style="margin-top: 40px; border-top: 1px solid #333; padding-top: 20px; font-size: 0.8em; color: #888; text-align: center;">
        <p><strong>Desenvolvido por Automações Comerciais Integradas! ⚙️</strong></p>
        <p>contato@automacoescomerciais.com.br</p>
        <p>&copy; 2025 Automações Comerciais Integradas. Todos os direitos reservados.</p>
    </footer>
</body>
</html>`;
}

export function deactivate() { }
