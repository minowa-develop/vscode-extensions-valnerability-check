import * as vscode from 'vscode';
import { showExtentions } from './services/test';

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "extentions-vulnerability" is now active!');

	context.subscriptions.push(...commands);
}

const commands = [
	vscode.commands.registerCommand('extentions-vulnerability.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from extentions-vulnerability!');
	}),
	vscode.commands.registerCommand('extentions-vulnerability.showExtentions', () => {
		vscode.window.showInformationMessage('startq');
		showExtentions();
	})
];

// This method is called when your extension is deactivated
export function deactivate() {}
