import * as vscode from 'vscode';

export function showExtentions() {
  console.log('begin test method.');
  const allExtensions = vscode.extensions.all;
  
  allExtensions.forEach(ext => {
    console.log("ID:", ext.id);
    console.log("Active:", ext.isActive);
    console.log("Path:", ext.extensionPath);
    console.log("PackageJSON:", ext.packageJSON);
    console.log("------------------------------------------------");
  });
  console.log('end test method.');
}