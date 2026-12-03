import test from "node:test";import assert from "node:assert/strict";import {createGame,advance,elo} from "../shared/game.mjs";import {catalog,eligible} from "../shared/catalog.mjs";
test("starter groups contain ten distinct profiles each",()=>{assert.equal(catalog.length,90);assert.equal(new Set(catalog.map(x=>x.id)).size,90);for(const c of new Set(catalog.map(x=>x.category)))assert.equal(eligible(c).length,10);});
test("winner remains on the same side, then tournament ends",()=>{let g=createGame(["a","b","c"],3,()=>0.999);g=advance(g,"b",1);assert.deepEqual(g.pair,["c","b"]);g=advance(g,"b",2);assert.equal(g.champion,"b");assert.equal(g.streak,2);});
test("stale and foreign votes rejected",()=>{const g=createGame(["a","b"],2);assert.throws(()=>advance(g,"z",1));assert.throws(()=>advance(g,"a",2));});
test("equal Elo change is 16",()=>assert.equal(elo(1500,1500),16));
