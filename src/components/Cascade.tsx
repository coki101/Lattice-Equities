import {useEffect,useRef,useState} from "react";
type Row={id:number;time:string;hash:string};
function makeRow(id:number):Row{
  const bytes=crypto.getRandomValues(new Uint8Array(12));
  const hex=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
  return {id,time:new Date().toLocaleTimeString("en-GB",{timeZone:"America/New_York"}),hash:hex.slice(0,8)+" "+hex.slice(8,16)+" "+hex.slice(16,20)+"…"};
}
export function Cascade(){
  const next=useRef(438);
  const [rows,setRows]=useState(()=>Array.from({length:15},(_,i)=>makeRow(437-i)));
  const [paused,setPaused]=useState(false);
  useEffect(()=>{const media=window.matchMedia("(prefers-reduced-motion: reduce)");if(paused||media.matches)return;const id=setInterval(()=>{if(!document.hidden){const row=makeRow(next.current++);setRows(old=>[row,...old].slice(0,15));}},1000);return()=>clearInterval(id);},[paused]);
  return <div className="cascade mono"><div className="cascade-head"><span>WHAT SOLANA WOULD SEE</span><button onClick={()=>setPaused(v=>!v)} aria-pressed={paused}>{paused?"▶ RESUME":"● PAUSE"} · LOCAL DEMO</button></div><div className="cascade-window" aria-hidden="true">{rows.map((r,i)=><div className="cascade-row" key={r.id} style={{opacity:Math.max(.15,1-i*.045)}}><span>{r.time}</span><span>#{String(r.id).padStart(4,"0")}</span><strong>{r.hash}</strong><span className="seal">▣ SEALED</span></div>)}</div><span className="sr-only">Randomly generated ciphertext-style rows, not real orders.</span></div>;
}
