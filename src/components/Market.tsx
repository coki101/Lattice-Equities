import {ContractAddress} from "./ContractAddress";
import {useEffect,useState} from "react";
import {hourClock,countdown} from "../lib/model.mjs";
export function useClock(){
  const [clock,setClock]=useState(()=>hourClock());
  useEffect(()=>{const timer=setInterval(()=>setClock(hourClock()),1000);return()=>clearInterval(timer);},[]);
  return clock;
}
export function MarketTicker(){
  const clock=useClock();
  return <div className="ticker mono"><div className="ticker-market"><span>TSLA <b>REFERENCE</b></span><span>NEW YORK <b>{clock.ny}</b></span><span>NEXT HOUR <b>{clock.next}</b> <em>in {countdown(clock.remaining)}</em></span></div><ContractAddress/></div>;
}
export function AuctionClock(){
  const clock=useClock();
  const circumference=2*Math.PI*83;
  const [secondsOffset]=useState(()=>new Date().getSeconds()+new Date().getMilliseconds()/1000);
  return <div className="auction-clock"><svg viewBox="0 0 220 220" role="img" aria-label="Progress toward the next hour"><circle cx="110" cy="110" r="83" fill="none" stroke="currentColor" opacity=".24"/>{Array.from({length:60},(_,i)=>{const a=i*Math.PI/30,r=i%5===0?73:79;return <line key={i} x1={110+r*Math.sin(a)} y1={110-r*Math.cos(a)} x2={110+83*Math.sin(a)} y2={110-83*Math.cos(a)} stroke="currentColor" opacity={i%5===0?.55:.15}/>;})}<circle cx="110" cy="110" r="83" fill="none" stroke="currentColor" opacity=".5" strokeDasharray={circumference} strokeDashoffset={circumference*(1-clock.progress)} transform="rotate(-90 110 110)" className="clock-arc"/><line x1="110" y1="110" x2="110" y2="35" stroke="currentColor" opacity=".4" transform={'rotate('+clock.progress*360+' 110 110)'}/><g className="clock-orbit" style={{animationDelay:-secondsOffset+"s"}}><line x1="110" y1="110" x2="110" y2="30" stroke="currentColor" strokeWidth="1.2" opacity=".8"/><circle cx="110" cy="27" r="3.5" fill="currentColor"/></g><circle className="clock-pulse" cx="110" cy="110" r="24" fill="none" stroke="currentColor" strokeWidth="1"/><circle cx="110" cy="110" r="19" fill="currentColor"/><text x="110" y="156" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">ONE PRICE</text></svg><p className="mono">NEXT HOUR {clock.next} ET · {countdown(clock.remaining)}</p></div>;
}
