import * as vscode from 'vscode';
import { showExtensions } from './commands/extensions-show';
import { extensionInfoExport } from './commands/extensions-info-export.ts';
import { latestVersionExport } from './commands/extensions-latest-version';

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "extentions-vulnerability" is now active!');

	context.subscriptions.push(...commands);
}

const commands = [
	vscode.commands.registerCommand('extentions-vulnerability.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from extentions-vulnerability!');
	}),
	vscode.commands.registerCommand('extentions-vulnerability.extensionsInfoExport', () => {
		extensionInfoExport();
	}),
	vscode.commands.registerCommand('extentions-vulnerability.showExtensions', () => {
		showExtensions();
	}),
	vscode.commands.registerCommand('extentions-vulnerability.latestVersionExport', () => {
		latestVersionExport();
	}),
	vscode.commands.registerCommand('extentions-vulnerability.dummy', () => {}),
];

// This method is called when your extension is deactivated
export function deactivate() {}
