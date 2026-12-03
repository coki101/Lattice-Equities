import {useEffect,useRef,useState} from "react";
import {config} from "../config";
import {replayAuction} from "./AuctionStory";
export function Header(){
  const [status,setStatus]=useState("");
  const timeout=useRef<ReturnType<typeof setTimeout>|null>(null);
  useEffect(()=>()=>{if(timeout.current)clearTimeout(timeout.current);},[]);
  async function copy(){
    try{await navigator.clipboard.writeText(config.address);setStatus("Copied!");}
    catch{setStatus("Select the full address");}
    if(timeout.current)clearTimeout(timeout.current);
    timeout.current=setTimeout(()=>setStatus(""),2500);
  }
  return <header className="header">
    <a className="brand" href="#top"><img src="/logo.svg" alt="" width="24" height="24"/><span>Lattice Equities<small className="brand-note">Unofficial reference</small></span></a>
    <div className="contract-panel">
      <div className="contract-main">
        <div className="contract-label mono"><span className="contract-dot"/> CA <span className="contract-network">SOLANA · INDEPENDENT TOKEN</span></div>
        {config.address?<div className="contract-value mono" title={config.address}>{config.address}</div>:<div className="contract-value mono">Awaiting mint address</div>}
      </div>
      <button className="contract-copy" onClick={copy} disabled={!config.address} aria-label="Copy contract address" title="Copy contract address">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg><span>{status==="Copied!"?"Copied!":"Copy"}</span>
      </button>
      {status&&<span className="contract-toast mono" role="status">{status}</span>}
    </div>
    <nav aria-label="Main navigation"><a href="#problem" onClick={replayAuction}>The problem</a><a href="#proof">Proof</a><a href={config.github}>GitHub</a>{config.twitter&&<a href={config.twitter}>X</a>}<a className="pill light" href={config.launchApp} target="_blank" rel="noopener noreferrer">Launch app ↗</a></nav>
  </header>;
}
