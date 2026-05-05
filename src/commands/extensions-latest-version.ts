import * as vscode from 'vscode';

import { fetchMarketplaceData } from '../services/latest-version/marketplace-data-getter';
import { createExtensionModel } from '../models/extension-model/extension-model-creator';
import { getLatestVersion } from '../services/latest-version/latest-version-getter';
import { output } from '../services/output-file/output-file';
import { makeOutputPath } from '../services/output-file/output-path-maker';

export function latestVersionExport() {
  const allExtensions = vscode.extensions.all;
  
  const lines: string[] = [];
  allExtensions.forEach(async ext => {
    const extension = createExtensionModel(ext);
    if(extension == undefined){
      console.error('extension is undefined');
      return;
    }
    const responseData = await fetchMarketplaceData(extension);
    if(responseData === undefined) {
      console.error('response data is undefined');
      return;
    }
    const latestVersion = getLatestVersion(responseData);
    lines.push(`${extension.id}: ${extension.version} -> ${latestVersion}`);
  });

  const outputPath = makeOutputPath('latest-versions.txt')
  output(lines.join('\n'), outputPath)
  vscode.window.showInformationMessage(`Exported to: ${outputPath}`);
}

