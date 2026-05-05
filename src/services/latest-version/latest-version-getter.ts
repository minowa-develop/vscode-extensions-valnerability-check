import { MarketplaceQueryResponse } from "./marketplace-query-result";

export function getLatestVersion(data: MarketplaceQueryResponse): string {
  return data.results[0].extensions[0].versions[0].version;
}

