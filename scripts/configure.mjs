import {readFile,writeFile} from "node:fs/promises";
import {createInterface} from "node:readline/promises";
import {validAddress,safeHttps} from "../src/lib/model.mjs";
const path=new URL("../public/config.js",import.meta.url);
const rl=createInterface({input:process.stdin,output:process.stdout});
try{
  const name=await rl.question("Independent token name (optional): ");
  const ticker=await rl.question("Ticker (optional): ");
  const contractAddress=(await rl.question("Solana mint (optional): ")).trim();
  if(contractAddress&&!validAddress(contractAddress))throw Error("Invalid 32-byte Base58 address");
  const twitter=(await rl.question("X HTTPS URL (optional): ")).trim();
  const github=(await rl.question("GitHub HTTPS URL (blank for default): ")).trim()||"https://github.com/coki101/Lattice-Equities";
  const buy=(await rl.question("Buy HTTPS URL (stored, inactive in this preview): ")).trim();
  for(const url of [twitter,github,buy])if(url&&!safeHttps(url))throw Error("Invalid HTTPS URL: "+url);
  const data={token:{name,ticker,contractAddress},links:{twitter,github,launchApp:"https://latticeequities.com/app",buy}};
  await writeFile(path,"// Public configuration; no secrets.\nwindow.LATTICE_CONFIG = "+JSON.stringify(data,null,2)+";\n");
  console.log("Configuration saved. Purchase remains disabled in the independent preview.");
}catch(error){console.error(error.message);process.exitCode=1;}finally{rl.close();}
