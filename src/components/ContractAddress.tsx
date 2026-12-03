import {useEffect,useRef,useState} from "react";
import {config} from "../config";

// Compact CA control for the top market strip; retains the full selectable address.
export function ContractAddress(){
  const [status,setStatus]=useState("");
  const timeout=useRef<ReturnType<typeof setTimeout>|null>(null);
  useEffect(()=>()=>{if(timeout.current)clearTimeout(timeout.current);},[]);
  async function copy(){
    try{await navigator.clipboard.writeText(config.address);setStatus("Copied!");}
    catch{setStatus("Select the full address");}
    if(timeout.current)clearTimeout(timeout.current);
    timeout.current=setTimeout(()=>setStatus(""),2500);
  }
  return (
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
  );
}
