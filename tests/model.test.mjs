import test from "node:test";
import assert from "node:assert/strict";
import {frame,hourClock,countdown,validAddress,safeHttps,matchingPumpLink} from "../src/lib/model.mjs";
test("replay endpoints and reverse determinism",()=>{assert.equal(frame(0).loss,0);assert.equal(frame(0).count,0);assert.equal(frame(.6).count,13);assert.equal(frame(1).loss,1931);assert.equal(frame(1).merge,1);assert.equal(frame(1).settled,1);const prior=frame(.3);frame(.9);assert.deepEqual(frame(.3),prior);});
test("monotonic loss and merge",()=>{for(let i=1;i<=100;i++){assert.ok(frame(i/100).loss>=frame((i-1)/100).loss);assert.ok(frame(i/100).merge>=frame((i-1)/100).merge);}});
test("hour clock and daylight savings",()=>{const f=hourClock(new Date("2026-12-03T19:59:59Z"));assert.equal(f.ny,"14:59:59");assert.equal(f.next,"15:00");assert.equal(f.remaining,1);assert.equal(countdown(f.remaining),"00:01");assert.equal(hourClock(new Date("2026-07-01T19:00:00Z")).ny,"15:00:00");});
test("address checks exact decoded length",()=>{assert.ok(validAddress("11111111111111111111111111111111"));assert.ok(validAddress("So11111111111111111111111111111111111111112"));assert.ok(!validAddress("0".repeat(32)));assert.ok(!validAddress("1".repeat(44)));});
test("only HTTPS links without credentials",()=>{assert.equal(safeHttps("javascript:alert(1)"),"");assert.equal(safeHttps("http://example.org"),"");assert.equal(safeHttps("https://a:b@example.org"),"");assert.equal(safeHttps("https://example.org"),"https://example.org/");});

test("buy destination must match configured mint and trusted host",()=>{
  const mint="EkpPUGNNC3Z9YVDHYBsm19X1WVZxXo9QTpVdPYmapump";
  const link="https://pump.fun/coin/"+mint+"?highlight_callout=example";
  assert.ok(validAddress(mint));
  assert.equal(matchingPumpLink(link,mint),link);
  assert.equal(matchingPumpLink("",mint),"");
  assert.equal(matchingPumpLink(link,""),"");
  assert.equal(matchingPumpLink("https://pump.fun/coin/So11111111111111111111111111111111111111112",mint),"");
  assert.equal(matchingPumpLink("https://pump.fun.example.com/coin/"+mint,mint),"");
  assert.equal(matchingPumpLink("http://pump.fun/coin/"+mint,mint),"");
});
