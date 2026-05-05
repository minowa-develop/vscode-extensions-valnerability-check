import * as vscode from 'vscode';

export function getExtentions() {
  
}

export function test(): void {
  const ext = vscode.extensions.getExtension('publisher.extensionName');
  if (ext) {
    vscode.window.showInformationMessage(JSON.stringify(ext.packageJSON));
    vscode.window.showInformationMessage(String(ext.isActive));
    vscode.window.showInformationMessage(String(ext.exports));
  }
}
