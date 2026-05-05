import { Extension } from "vscode";

export function isVscodeExtension(value: unknown): value is Extension<unknown> {
  if (typeof value !== "object" || value === null) return false;

  const v = value as any;

  // id: string
  if (typeof v.id !== "string") return false;

  // packageJSON: object
  if (typeof v.packageJSON !== "object" || v.packageJSON === null) return false;

  const pkg = v.packageJSON;

  // 必要な package.json の属性
  if (typeof pkg.name !== "string") return false;
  if (typeof pkg.publisher !== "string") return false;
  if (typeof pkg.version !== "string") return false;

  // exports は unknown で OK（型ガード不要）
  // ただし存在チェックだけはしておく
  if (!("exports" in v)) return false;

  return true;
}
