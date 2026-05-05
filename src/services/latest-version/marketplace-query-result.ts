// 一部のみ
export interface MarketplaceQueryResponse {
  results: {
    extensions: {
      versions: {
        version: string;
      }[];
    }[];
  }[];
}

export function isMarketplaceQueryResponse(value: unknown): value is MarketplaceQueryResponse {
  if (typeof value !== "object" || value === null) return false;

  if (!("results" in value && Array.isArray(value.results))) return false;
  if (!(value.results.length > 0)) return false;

  const result = value.results[0];
  if (!("extensions" in result && Array.isArray(result.extensions))) return false;
  if (!(result.extensions.length > 0)) return false;

  const extention = result.extensions[0];
  if (!("versions" in extention && Array.isArray(extention.versions))) return false;
  if (!(extention.versions.length > 0)) return false;

  const version = extention.versions[0];
  if (!("version" in version && typeof version.version === "string")) return false;

  return true;
}
