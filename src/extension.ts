import * as vscode from 'vscode'

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "api-endpoint-explorer" is now active!');
	const disposable = vscode.commands.registerCommand('api-endpoint-explorer.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from API-Endpoint-Explorer!');
	});

	context.subscriptions.push(disposable);
}

export function deactivate() {}