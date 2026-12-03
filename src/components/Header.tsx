import {useState} from "react";
import {config} from "../config";
export function Header(){
  const [copied,setCopied]=useState(false);
  const [failed,setFailed]=useState(false);
  async function copy(){try{await navigator.clipboard.writeText(config.address);setCopied(true);setFailed(false);}catch{setFailed(true);}}
  return <header className="header"><a className="brand" href="#top"><img src="/favicon.svg" alt="" width="26" height="26"/>Batch Auction Study</a><div className="contract"><span className="mono">INDEPENDENT PROJECT · CA</span>{config.address?<><button className="ca mono" onClick={copy} title={config.address}>{config.address.slice(0,7)}…{config.address.slice(-7)} <span aria-hidden="true">▢</span></button><span className="sr-only" role="status">{copied?"Address copied":failed?"Copy failed; select the full address below":""}</span><details><summary>Full address</summary><code>{config.address}</code></details></>:<span className="mono">Not configured</span>}</div><nav aria-label="Main navigation"><a href="#problem">The problem</a><a href="#proof">Proof</a><a href={config.github}>GitHub</a>{config.twitter&&<a href={config.twitter}>X</a>}<button className="pill buy" disabled title="Purchasing is unavailable in this independent educational preview">Buy {config.ticker?'$'+config.ticker:'token'}</button><a className="pill light" href={config.launchApp} target="_blank" rel="noopener noreferrer">Launch app ↗</a></nav></header>;
}
