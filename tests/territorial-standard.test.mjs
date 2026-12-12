import test from 'node:test';import assert from 'node:assert/strict';import {boundaryMeta,normalized,climateRows} from '../docs/territories/territorial-engine.mjs';
test('historical El Salvador levels not renamed as current official',()=>{assert.match(normalized('SLV','ADM2','municipality','2007'),/histórico/);assert.equal(normalized('PAN','ADM3','corregimiento','2023'),'Cantón')});
test('missing weather not zero',()=>{let r=climateRows({properties:{parameter:{PRECTOTCORR:{20261201:0},WS2M:{20261201:-999}}}})[0];assert.equal(r.rain,0);assert.equal(r.wind,null)});
test('metadata prevents cross-country mismatch',()=>assert.throws(()=>boundaryMeta({boundaryISO:'PER'},'SLV','ADM1')));
