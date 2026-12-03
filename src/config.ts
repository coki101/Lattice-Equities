import { safeHttps, validAddress, matchingPumpLink } from "./lib/model.mjs";
type PublicConfig={token?:{name?:string;ticker?:string;contractAddress?:string};links?:{twitter?:string;github?:string;launchApp?:string;buy?:string}};
declare global { interface Window { LATTICE_CONFIG?:PublicConfig } }
const raw=window.LATTICE_CONFIG??{};
const address=raw.token?.contractAddress??"";
export const config={
  name:raw.token?.name?.trim()??"",
  ticker:(raw.token?.ticker??"").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,12).toUpperCase(),
  address:validAddress(address)?address:"",
  twitter:safeHttps(raw.links?.twitter??""),
  github:safeHttps(raw.links?.github??"")||"https://github.com/coki101/Lattice-Equities",
  launchApp:"https://latticeequities.com/app",
  // Only link to the independently configured mint on the exact Pump.fun domain.
  buy:matchingPumpLink(raw.links?.buy??"",address)
};
