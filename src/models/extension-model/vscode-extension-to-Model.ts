import { Extension } from "vscode"
import { ExtensionModel } from "./extension-model"

export function vscodeExtentionToModel(ext: Extension<unknown>): ExtensionModel{
  return {
    id: ext.id,
    version: ext.packageJSON.version,
    name: ext.packageJSON.name,
    publisher: ext.packageJSON.publisher,
  }
}