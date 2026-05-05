import * as vscode from 'vscode';
import { makeOutputPath } from '../services/output-file/output-path-maker';
import { output } from '../services/output-file/output-file';

export function extensionInfoExport() {
  const allExtensions = vscode.extensions.all;
  
  const lines: string[] = [];
  allExtensions.forEach(ext => {
    lines.push(`ID: ${ext.id}`);
    lines.push(`Active: ${ext.isActive}`);
    lines.push(`Path: ${ext.extensionPath}`);
    lines.push(`PackageJSON: ${ext.packageJSON}`);
    lines.push(`------------------------------------------------`);
  });

  const outputPath = makeOutputPath('latest-versions.txt')
  output(lines.join('\n'), outputPath)
  vscode.window.showInformationMessage(`Exported to: ${outputPath}`);
}