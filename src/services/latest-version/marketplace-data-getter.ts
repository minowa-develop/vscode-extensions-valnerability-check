import { isMarketplaceQueryResponse, MarketplaceQueryResponse } from "./marketplace-query-result";

type queryData = {publisher: string, name: string}

export async function fetchMarketplaceData(ext: queryData): Promise<MarketplaceQueryResponse | undefined> {
  const res = await fetch(
    "https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json;api-version=3.0-preview.1"
      },
      body: JSON.stringify(makeRequestBody(ext))
    }
  );

  const data = await res.json();
  console.debug(JSON.stringify(data))
  if(isMarketplaceQueryResponse(data)){
    return data;
  }
  return undefined;
}

function makeRequestBody(ext: queryData){
  return {
    filters: [
      {
        criteria: [
          { filterType: 7, value: `${ext.publisher}.${ext.name}` }
        ]
      }
    ],
    flags: 914
  };
}
