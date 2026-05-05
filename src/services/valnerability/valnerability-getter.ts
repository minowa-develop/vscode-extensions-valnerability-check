import { ExtensionModel } from "../../models/extension-model/extension-model";

export async function fetchValnerabilityInfo(ext: ExtensionModel){
  const auditRes = await fetch("https://registry.npmjs.org/-/npm/v1/security/audits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(makeValnerabilityRequestBody(ext))
  });

  const auditData = await auditRes.json();
}

function makeValnerabilityRequestBody(info: {name: string, version: string}){
  return {
        name: info.name,
        version: info.version,
        requires: {},
        dependencies: {
            [info.name]: { version: info.version }
        }
    }

}