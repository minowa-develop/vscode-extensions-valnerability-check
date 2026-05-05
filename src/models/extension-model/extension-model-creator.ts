import { ExtensionModel } from "./extension-model"
import { isVscodeExtension } from "../vscode-extension/isVscodeExtension";
import { vscodeExtentionToModel } from "./vscode-extension-to-Model";

export function createExtensionModel(ext: unknown): ExtensionModel|undefined{
  if(isVscodeExtension(ext)){
    return vscodeExtentionToModel(ext);
  }
  console.error('cant adopt extension data. not support arg data.')
  return;
}