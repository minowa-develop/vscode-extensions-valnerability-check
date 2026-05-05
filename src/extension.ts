import * as vscode from 'vscode';
import { showExtentions } from './commands/show-extentions';
import { extentionInfoExport } from './commands/extentions-info-export.ts';
import { OUTPUT_PATH } from './consts/export-path';

export function activate(context: vscode.ExtensionContext) {
	console.log('Congratulations, your extension "extentions-vulnerability" is now active!');

	context.subscriptions.push(...commands);
}

const commands = [
	vscode.commands.registerCommand('extentions-vulnerability.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from extentions-vulnerability!');
	}),
	vscode.commands.registerCommand('extentions-vulnerability.extentionsInfoExport', () => {
		extentionInfoExport(OUTPUT_PATH);
	}),
	vscode.commands.registerCommand('extentions-vulnerability.showExtentions', () => {
		showExtentions();
	}),
	vscode.commands.registerCommand('extentions-vulnerability.dummy', () => {}),
];

// This method is called when your extension is deactivated
export function deactivate() {}
