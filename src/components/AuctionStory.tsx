import {useLayoutEffect,useRef,useState,type MouseEvent} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {frame,slices} from "../lib/model.mjs";
gsap.registerPlugin(ScrollTrigger);
// The pinned section may be inside a ScrollTrigger spacer; use its measured start.
export function replayAuction(event:MouseEvent<HTMLAnchorElement>){
  event.preventDefault();
  const section=document.getElementById("problem");
  if(!section)return;
  history.replaceState(null,"","#problem");
  const trigger=ScrollTrigger.getById("auction-replay");
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(trigger&&!reduced){
    ScrollTrigger.refresh();
    window.scrollTo({top:Math.max(0,trigger.start),behavior:"smooth"});
  }else{
    section.dispatchEvent(new Event("auction:restart"));
    section.scrollIntoView({block:"start",behavior:reduced?"instant":"smooth"});
  }
}
const points=Array.from({length:145},(_,i)=>{const x=8+i*3.48;const trend=i<14?40+i*1.6:i<75?58+Math.sin(i*.17)*9:i<100?74-(i-75)*.48:37+Math.sin(i*.27)*6;const y=trend+Math.sin(i*2.7)*5+Math.cos(i*.83)*4;return [x,y];});
const pricePath=points.map(([x,y],i)=>(i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)).join(" ");
export function AuctionStory(){
  const root=useRef<HTMLElement>(null);
  const [progress,setProgress]=useState(0);
  useLayoutEffect(()=>{
    const media=gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      const proxy={p:0};
      const tween=gsap.to(proxy,{p:1,ease:"none",onUpdate:()=>setProgress(proxy.p),scrollTrigger:{id:"auction-replay",trigger:root.current!,start:"top top",end:()=>"+="+Math.round(window.innerHeight*3.4),pin:true,scrub:.35,anticipatePin:1,invalidateOnRefresh:true}});
      return()=>{tween.scrollTrigger?.kill();tween.kill();};
    });
    media.add("(prefers-reduced-motion: reduce)",()=>{setProgress(0);const node=root.current;const reset=()=>setProgress(0);node?.addEventListener("auction:restart",reset);return()=>node?.removeEventListener("auction:restart",reset);});
    return()=>media.revert();
  },[]);
  const f=frame(progress);
  return <section id="problem" ref={root} className="story"><div className="story-meta mono"><span>ILLUSTRATIVE REPLAY · TSLAx / USDC</span><span>REFERENCE: PYTH PRICE CONCEPT</span></div><div className="story-inner"><div className="story-copy"><h2>{f.comparison?<>Same order.<br/><em className="purple">Sealed.</em><br/>Cleared once.</>:<>One seller.<br/>$420K of Tesla.<br/><em className="red">A thin pool.</em></>}</h2><p>{f.comparison?"A sealed auction can match orders at one clearing price within a reference band.":"A large order is split into smaller trades. In this example, each execution falls below the reference price."}</p>{window.matchMedia("(prefers-reduced-motion: reduce)").matches&&<button className="replay-toggle" onClick={()=>setProgress(p=>p===0?1:0)}>{progress===0?"Show comparison":"Restart replay"}</button>}<div className="loss"><span className="mono">{f.comparison?"ILLUSTRATIVE FEE · ONE ORDER":"ILLUSTRATIVE LOSS · "+f.count+" OF 13"}</span><strong className={f.comparison?"purple":"red"}>{f.comparison?"$210":"$"+f.loss.toLocaleString("en-US")}</strong>{f.comparison&&<s>$1,931</s>}</div></div><div className="chart-area"><div className="chart-card"><svg viewBox="0 0 570 310" role="img" aria-label="Illustrative comparison of sliced execution and single-price auction"><g transform="translate(48 18)">{[0,1,2,3].map(i=><g key={i}><line x1="0" x2="510" y1={i*83} y2={i*83} stroke="#ededf3"/><text x="-8" y={i*83+3} textAnchor="end" className="chart-label">${379-i}</text></g>)}<path d={pricePath} fill="none" stroke="#191a3b" strokeWidth="1.1" strokeDasharray="1 2.4"/><g transform="translate(220 8)"><rect width="87" height="17" rx="8.5" fill="#151638"/><text x="43.5" y="11.5" className="chart-tag">Pyth fair price</text></g>{slices.map((s,i)=>{const a=f.reveals[i];const m=f.merge;const y=s.top+(s.bottom-s.top)*a;return <g key={i} opacity={a*(1-f.settled)}><line x1={s.x} y1={s.top} x2={s.x} y2={y} stroke="#e7444b" strokeWidth="3.3" strokeLinecap="round" opacity={.23*(1-m)}/><line x1={s.x} y1={y} x2={s.x+(452-s.x)*m} y2={y+(65-y)*m} stroke="#5546ff" strokeWidth="1.4" opacity={Math.sin(Math.PI*m)*.4}/><circle cx={s.x+(452-s.x)*m} cy={y+(65-y)*m} r="4.6" fill={progress>=.60?"#5546ff":"#e7444b"} stroke="white" strokeWidth="1.4"/></g>;})}<g opacity={f.settled}><circle className="pulse-ring" cx="452" cy="65" r="20" fill="#5546ff" opacity=".12"/><circle cx="452" cy="65" r="8" fill="#5546ff" stroke="white" strokeWidth="2"/><rect x="398" y="91" width="108" height="19" rx="9.5" fill="#5546ff"/><text x="452" y="104" className="chart-tag">$378.40 · one price</text></g><text x="185" y="270" textAnchor="middle" className="chart-label">11pm</text><text x="395" y="270" textAnchor="middle" className="chart-label">midnight</text></g></svg></div><div className="chart-progress mono"><span className="red">RAYDIUM · 13 SLICES</span><div className="track"><i style={{width:(progress*100)+"%"}}/></div><span className="purple">ONE AUCTION</span></div><p className="chart-note mono">Illustrative reconstruction · not verified execution data</p></div></div></section>;
}
