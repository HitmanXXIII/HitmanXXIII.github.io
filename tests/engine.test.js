import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,stats,threshold,item,equipItem,act,collect,chooseSkill,advance,validSave} from '../src/engine.js';
import {damage,playerHit,enemyHit} from '../src/combat.js';
test('new run and save round trip',()=>{
 const s=fresh();assert.equal(s.hp,40);assert.equal(s.foes.length,1);
 assert.ok(validSave(JSON.parse(JSON.stringify(s))));assert.ok(!validSave({version:1}));
});
test('damage, critical and guard',()=>{
 assert.equal(damage(5,2),3);assert.equal(damage(6,2,true),7);assert.equal(damage(0,20),1);
 assert.equal(playerHit({min:4,max:4}, {armor:1},0,1,()=>0).amount,5);
 assert.ok(enemyHit({damage:[5,5]},0,true,()=>0)<enemyHit({damage:[5,5]},0,false,()=>0));
});
test('two-handed weapon returns shield to pack',()=>{
 const s=fresh();equipItem(s,s.pack.indexOf('shield'));s.pack.push('great');
 assert.ok(equipItem(s,s.pack.indexOf('great')));assert.equal(s.equip.offhand,null);
 assert.ok(s.pack.includes('shield'));assert.equal(stats(s).armor,2);
 assert.equal(equipItem(s,s.pack.indexOf('shield')),false);
});
test('combat, rewards, level and route',()=>{
 const s=fresh();s.foes[0].hp=1;s.xp=threshold(1)-1;
 assert.ok(act(s,'attack',0));assert.equal(s.phase,'reward');
 collect(s);assert.equal(s.phase,'level');assert.equal(s.level,2);
 chooseSkill(s,s.offers[0]);assert.equal(s.phase,'route');
 advance(s);assert.equal(s.room,1);assert.equal(s.foes.length,2);assert.equal(s.phase,'combat');
});
test('skill resource checks and death',()=>{
 const s=fresh();s.mana=0;assert.equal(act(s,'skill',0,'strike'),false);
 s.hp=1;act(s,'guard',0);assert.equal(s.phase,'dead');assert.equal(s.hp,0);
});
test('boss and next location',()=>{
 const s=fresh();s.room=2;s.foes=[{id:'king',name:'Ossuary Warden',hp:1,maxHP:52,armor:3,damage:[5,8],xp:25}];
 act(s,'attack',0);collect(s);
 while(s.phase==='level')chooseSkill(s,s.offers[0]);
 advance(s);assert.equal(s.loc,1);assert.equal(s.room,0);assert.ok(validSave(s));
});
