import {config} from "../config";
import {replayAuction} from "./AuctionStory";
export function Header(){
  return <header className="header">
    <a className="brand" href="#top"><img src="/logo.svg" alt="" width="24" height="24"/><span>Lattice Equities<small className="brand-note">Unofficial reference</small></span></a>
    <nav aria-label="Main navigation"><a href="#problem" onClick={replayAuction}>The problem</a><a href="#proof">Proof</a><a href={config.github}>GitHub</a>{config.twitter&&<a href={config.twitter}>X</a>}<a className="pill light" href={config.launchApp} target="_blank" rel="noopener noreferrer">Launch app ↗</a></nav>
  </header>;
}
