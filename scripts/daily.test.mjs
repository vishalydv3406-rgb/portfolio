import test from "node:test";
import assert from "node:assert/strict";
import {daily,windowStart} from "./daily.mjs";
import {readFileSync} from "node:fs";

const schedule=JSON.parse(readFileSync("vercel.json")).crons[0];
const start=Date.parse("2026-12-27T01:00:00Z");
const old={updated:new Date(start-1).toISOString()};
function memory(){
 const values=new Map();
 return {async get(k){return values.get(k)},async set(k,v){values.set(k,v)}};
}
test("schedule and cache window agree",()=>{
 assert.deepEqual(schedule,{path:"/api/stats",schedule:"0 1 * * *"});
 assert.equal(windowStart(start-1),start-86400000);
 assert.equal(windowStart(start),start);
});
test("daily refresh runs once and rolls over without a build",async()=>{
 const cache=memory();
 let calls=0;
 const load=async()=>({updated:new Date(start+86400000*calls++).toISOString()});
 const first=await daily(cache,"lc",old,load,start);
 assert.deepEqual(await daily(cache,"lc",old,load,start+86399999),first);
 assert.equal(calls,1);
 const later=await daily(cache,"lc",old,load,start+86400000);
 assert.notEqual(later.updated,first.updated);
 assert.equal(calls,2);
});
test("failure keeps previous timestamp, isolates providers and retries after one hour",async()=>{
 const cache=memory();
 const fresh={updated:new Date(start).toISOString()};
 const fail=async()=>{throw Error("simulated outage")};
 assert.deepEqual(await daily(cache,"lc",old,fail,start),old);
 assert.deepEqual(await daily(cache,"gh",old,async()=>fresh,start),fresh);
 assert.deepEqual(await daily(cache,"lc",old,async()=>fresh,start+3599999),old);
 assert.deepEqual(await daily(cache,"lc",old,async()=>fresh,start+3600000),fresh);
 assert.deepEqual(await daily(cache,"lc",old,fail,start+86400000),fresh);
});
