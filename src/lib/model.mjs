// Pure helpers shared by the animation and command-line tests.
export const clamp = (x, min=0, max=1) => Math.min(max, Math.max(min,x));
export const smooth = x => { const t=clamp(x); return t*t*(3-2*t); };
export const slices = [
  [54,79,148,130],[75,78,225,164],[85,83,238,156],[98,65,231,136],
  [111,69,219,152],[283,80,229,169],[299,72,235,170],[317,78,229,146],
  [332,84,180,142],[347,80,215,146],[362,62,174,157],[375,54,151,154],[483,54,140,105]
].map(([x,top,bottom,loss])=>({x,top,bottom,loss}));
export const totalLoss=1931;
export function frame(progress) {
  const p=clamp(progress);
  const reveals=slices.map((_,i)=>smooth((p-0.045-i*0.038)/0.045));
  const merge=smooth((p-.64)/.24);
  const settled=smooth((p-.88)/.10);
  return {reveals,merge,settled,comparison:p>=.60,count:reveals.filter(x=>x>=.98).length,loss:Math.round(totalLoss*reveals.reduce((a,v,i)=>a+v*slices[i].loss,0)/slices.reduce((a,v)=>a+v.loss,0))};
}
export function hourClock(date=new Date()){
  const seconds=date.getUTCMinutes()*60+date.getUTCSeconds();
  const remaining=3600-seconds;
  const format=new Intl.DateTimeFormat("en-GB",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});
  const next=new Date(date.getTime()+remaining*1000-date.getMilliseconds());
  return {ny:format.format(date),next:format.format(next).slice(0,5),remaining,progress:seconds/3600};
}
export const countdown=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
export function validAddress(value){
  if(typeof value!=="string"||! /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value))return false;
  const alphabet="123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  let n=0n;for(const c of value)n=n*58n+BigInt(alphabet.indexOf(c));
  let bytes=0;while(n>0n){bytes++;n>>=8n;}
  return bytes+(value.match(/^1*/)?.[0].length??0)===32;
}
export function safeHttps(value){
  try{const u=new URL(value);return u.protocol==="https:"&&!u.username&&!u.password?u.href:"";}catch{return "";}
}

// Prevent a configured link from silently pointing to a different token or host.
export function matchingPumpLink(value,mint){
  if(!validAddress(mint))return "";
  const href=safeHttps(value);
  if(!href)return "";
  const url=new URL(href);
  if(url.origin!=="https://pump.fun"||url.pathname!=="/coin/"+mint)return "";
  return url.href;
}
