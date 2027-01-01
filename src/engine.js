import {weapons,gear,talents,enemies,locations,classFor} from './data.js';
import {playerHit,enemyHit} from './combat.js';
const all=[...weapons,...gear];
export const item=id=>all.find(x=>x.id===id);
export const threshold=level=>18+level*8;
export function fresh(){
 const s={version:1,loc:0,room:0,level:1,xp:0,hp:40,mana:14,turn:1,phase:'combat',
  equip:{weapon:'short',armor:'coat',offhand:null,ring:null,neck:null},pack:['long','shield','bow'],
  classXP:{Warrior:0,Archer:0,Mage:0,Priest:0,Rogue:0},skills:{strike:1},cd:{},guard:false,
  log:['Entered the Ashen Crypt.'],foes:[],offers:[],loot:[],pending:0};
 spawn(s);return s;
}
export function stats(s){return {maxHP:40+(s.level-1)*5,maxMana:14+(item(s.equip.neck)?.mana||0),
 armor:(item(s.equip.armor)?.armor||0)+(item(s.equip.offhand)?.armor||0),
 crit:item(s.equip.ring)?.crit||0};}
export function note(s,t){s.log.unshift(t);s.log=s.log.slice(0,80)}
function spawn(s){
 const loc=locations[s.loc%locations.length], room=loc.rooms[s.room];
 s.foes=room.map(id=>({...enemies[id],id,maxHP:enemies[id].hp}));
 s.phase='combat';s.turn=1;s.guard=false;s.cd={};
}
export function equipItem(s,index){
 if(s.phase==='dead'||!Number.isInteger(index))return false;
 const id=s.pack[index],it=item(id);if(!it)return false;
 const slot=it.slot||'weapon';
 if(slot==='offhand'&&item(s.equip.weapon)?.twoHand)return false;
 const old=s.equip[slot];s.pack.splice(index,1);
 if(old)s.pack.push(old);
 if(slot==='weapon'&&it.twoHand&&s.equip.offhand){s.pack.push(s.equip.offhand);s.equip.offhand=null}
 s.equip[slot]=id;s.hp=Math.min(s.hp,stats(s).maxHP);s.mana=Math.min(s.mana,stats(s).maxMana);
 note(s,'Equipped '+it.name+'.');return true;
}
function gain(s,xp){
 s.xp+=xp;
 while(s.xp>=threshold(s.level)){s.xp-=threshold(s.level);s.level++;s.pending++;s.hp=stats(s).maxHP;s.mana=stats(s).maxMana;note(s,'Level '+s.level+' reached.')}
}
export function act(s,kind,targetIndex,skillId){
 if(s.phase!=='combat')return false;
 const target=s.foes[targetIndex];if(!target||target.hp<=0)return false;
 const w=item(s.equip.weapon), skill=talents.find(t=>t.id===skillId);
 if(kind==='skill'&&(!skill||!s.skills[skill.id]||s.mana<skill.cost||s.cd[skill.id]>0))return false;
 let usedClass=classFor(w.type);
 if(kind==='skill'){
  s.mana-=skill.cost;s.cd[skill.id]=skill.cd;usedClass=skill.class;
  if(skill.kind==='heal'){const heal=skill.power*s.skills[skill.id];s.hp=Math.min(stats(s).maxHP,s.hp+heal);note(s,'Mend restores health.')}
  else if(skill.kind==='guard'){s.guard=true;note(s,'You raise your guard.')}
 } else if(kind==='guard'){s.guard=true;note(s,'You brace for the next attack.')}
 else if(kind!=='attack')return false;
 if(kind==='attack'||(kind==='skill'&&skill.kind==='hit')){
  const mult=kind==='skill'?skill.power*(1+0.2*(s.skills[skill.id]-1)):1;
  const hit=playerHit(w,target,stats(s).crit,mult);
  target.hp=Math.max(0,target.hp-hit.amount);
  note(s,(hit.critical?'Critical hit! ':'')+target.name+' takes '+hit.amount+' damage.');
  if(w.leech){const h=Math.floor(hit.amount*w.leech);s.hp=Math.min(stats(s).maxHP,s.hp+h)}
  if(!target.hp){gain(s,target.xp);note(s,target.name+' defeated.')}
 }
 s.classXP[usedClass]=(s.classXP[usedClass]||0)+2;
 if(s.foes.every(f=>f.hp<=0)){
  s.loot=[weapons[(s.room+s.loc+1)%weapons.length].id,gear[(s.room+s.loc)%gear.length].id];
  s.phase='reward';note(s,'Encounter cleared. Collect your rewards.');return true;
 }
 for(const f of s.foes.filter(f=>f.hp>0)){
  const d=enemyHit(f,stats(s).armor,s.guard);s.hp=Math.max(0,s.hp-d);note(s,f.name+' strikes for '+d+'.');
  if(!s.hp){s.phase='dead';note(s,'Your expedition ends.');break}
 }
 s.guard=false;s.turn++;s.mana=Math.min(stats(s).maxMana,s.mana+1);
 for(const id of Object.keys(s.cd))s.cd[id]=Math.max(0,s.cd[id]-1);
 if(s.pending&&s.phase==='combat')offer(s);
 return true;
}
function offer(s){
 const ranked=Object.entries(s.classXP).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 s.offers=[...talents].sort((a,b)=>ranked.indexOf(a.class)-ranked.indexOf(b.class)).slice(0,3).map(t=>t.id);
 s.phase='level';
}
export function collect(s){
 if(s.phase!=='reward')return;
 s.pack.push(...s.loot);s.loot=[];
 if(s.pending)offer(s);else s.phase='route';
}
export function chooseSkill(s,id){
 if(s.phase!=='level'||!s.offers.includes(id))return;
 s.skills[id]=(s.skills[id]||0)+1;s.pending--;s.offers=[];
 note(s,'Learned or upgraded '+talents.find(t=>t.id===id).name+'.');
 if(s.pending)offer(s);else s.phase=s.foes.every(f=>f.hp<=0)?'route':'combat';
}
export function advance(s){
 if(s.phase!=='route')return;
 if(s.room+1<locations[s.loc%locations.length].rooms.length)s.room++;
 else{s.loc++;s.room=0;note(s,'Entered '+locations[s.loc%locations.length].name+'.')}
 spawn(s);
}
export function validSave(s){
 return !!s&&s.version===1&&Number.isInteger(s.loc)&&s.loc>=0&&Number.isInteger(s.room)&&
  s.room>=0&&s.room<locations[s.loc%locations.length].rooms.length&&
  ['combat','reward','route','level','dead'].includes(s.phase)&&Array.isArray(s.foes)&&
  s.foes.length>0&&s.foes.every(f=>enemies[f.id]&&Number.isFinite(f.hp)&&f.hp>=0)&&
  Array.isArray(s.pack)&&s.pack.every(id=>item(id))&&s.equip&&item(s.equip.weapon)&&
  Object.values(s.equip).every(id=>id===null||item(id))&&s.classXP&&s.skills&&s.cd&&
  Array.isArray(s.log)&&Array.isArray(s.offers)&&Array.isArray(s.loot)&&s.loot.every(id=>item(id))&&
  Number.isFinite(s.hp)&&Number.isFinite(s.mana)&&Number.isInteger(s.level)&&s.level>=1&&Number.isFinite(s.xp);
}
