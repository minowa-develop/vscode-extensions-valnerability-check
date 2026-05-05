import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

export function extentionInfoExport(output: string) {
  const allExtensions = vscode.extensions.all;
  
  const lines: string[] = [];
  allExtensions.forEach(ext => {
    lines.push(`ID: ${ext.id}`);
    lines.push(`Active: ${ext.isActive}`);
    lines.push(`Path: ${ext.extensionPath}`);
    lines.push(`PackageJSON: ${ext.packageJSON}`);
    lines.push(`------------------------------------------------`);
  });
  const fullPath = path.resolve(output);
  fs.writeFileSync(fullPath, lines.join('\n'), 'utf8');

  vscode.window.showInformationMessage(`Exported to: ${fullPath}`);
}