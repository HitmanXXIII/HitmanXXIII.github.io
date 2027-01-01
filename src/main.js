import {talents,locations} from './data.js';
import {fresh,stats,threshold,item,equipItem,act,collect,chooseSkill,advance,validSave} from './engine.js';
import {startScene} from './render.js';
const $=id=>document.getElementById(id);
const key='dungeonbound-test-v01';
let state=fresh(),selected=0;
try{const saved=JSON.parse(localStorage.getItem(key));if(validSave(saved))state=saved}catch{}
const animate=startScene($('scene'),()=>state);
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
function bar(id,label,value,max){$(id).style.width=Math.max(0,Math.min(100,value/max*100))+'%';$(label).textContent=({hp:'Health',mana:'Mana',xp:'Experience'})[id]+'  '+value+' / '+max}
function describe(it){
 if(!it)return 'Empty';
 const d=[];
 if(it.type)d.push(it.type+' · '+it.min+'–'+it.max+' damage · '+it.speed);
 if(it.armor)d.push('Armor +'+it.armor);
 if(it.crit)d.push('Critical +'+Math.round(it.crit*100)+'%');
 if(it.mana)d.push('Mana +'+it.mana);
 if(it.twoHand)d.push('Two-handed');
 if(it.leech)d.push('Lifesteal');
 return d.join(' · ');
}
function button(label,fn,disabled=false,cls=''){
 const b=document.createElement('button');b.textContent=label;b.disabled=disabled;b.className=cls;b.onclick=fn;return b;
}
function update(){save();render()}
function render(){
 const s=state,st=stats(s),loc=locations[s.loc%locations.length];
 $('location').textContent=loc.name;
 $('room').textContent='Room '+(s.room+1)+' / '+loc.rooms.length;
 $('turn').textContent='Turn '+s.turn;
 $('level').textContent='Level '+s.level;
 bar('hp','hpLabel',s.hp,st.maxHP);bar('mana','manaLabel',s.mana,st.maxMana);bar('xp','xpLabel',s.xp,threshold(s.level));
 $('classes').innerHTML='<div class="detail">Class experience</div>'+Object.entries(s.classXP).sort((a,b)=>b[1]-a[1]).map(([k,v])=>esc(k)+' '+v).join(' · ');
 if(!s.foes[selected]||s.foes[selected].hp<=0)selected=Math.max(0,s.foes.findIndex(f=>f.hp>0));
 $('targets').replaceChildren();
 s.foes.forEach((f,i)=>{
  const b=button(f.name+'  '+f.hp+'/'+f.maxHP,()=>{selected=i;render()},f.hp<=0,'target'+(i===selected?' selected':''));
  $('targets').append(b);
 });
 $('actions').replaceChildren();
 const perform=(kind,id)=>{if(act(state,kind,selected,id)){animate(selected);update()}};
 if(s.phase==='combat'){
  $('actions').append(button('⚔ Attack',()=>perform('attack')));
  $('actions').append(button('Guard',()=>perform('guard')));
  for(const [id,lv] of Object.entries(s.skills)){
   const t=talents.find(x=>x.id===id);if(!t)continue;
   const cd=s.cd[id]||0;
   $('actions').append(button(t.name+' '+lv+' · '+t.cost+' MP'+(cd?' · '+cd+'t':''),()=>perform('skill',id),s.mana<t.cost||cd>0));
  }
 }
 $('decision').replaceChildren();
 const message=t=>{const p=document.createElement('p');p.textContent=t;$('decision').append(p)};
 if(s.phase==='reward'){
  message('Rewards found: '+s.loot.map(id=>item(id).name).join(', '));
  $('decision').append(button('Collect rewards',()=>{collect(s);update()},false,'primary'));
 }else if(s.phase==='level'){
  message('Choose a talent to learn or upgrade.');
  s.offers.forEach(id=>{const t=talents.find(x=>x.id===id);if(t)$('decision').append(button(t.name+' · '+t.class,()=>{chooseSkill(s,id);update()}))});
 }else if(s.phase==='route'){
  message('Encounter cleared. Continue to the next room.');
  $('decision').append(button('Continue expedition',()=>{advance(s);selected=0;update()},false,'primary'));
 }else if(s.phase==='dead'){
  message('Your expedition has ended.');
  $('decision').append(button('Start a new run',reset,false,'primary'));
 }
 $('equipment').innerHTML=Object.entries(s.equip).map(([slot,id])=>'<div class="slot"><small>'+esc(slot.toUpperCase())+'</small><br><b>'+esc(item(id)?.name||'Empty')+'</b><div class="detail">'+esc(describe(item(id)))+'</div></div>').join('');
 $('inventory').replaceChildren();
 if(!s.pack.length)$('inventory').textContent='Pack is empty.';
 s.pack.forEach((id,i)=>{
  const it=item(id),row=document.createElement('div');row.className='item';
  row.innerHTML='<b>'+esc(it.name)+'</b><div class="detail">'+esc(describe(it))+'</div>';
  row.append(button('Equip',()=>{equipItem(s,i);update()},s.phase==='dead'||(it.slot==='offhand'&&item(s.equip.weapon)?.twoHand)));
  row.append(button('Discard',()=>{s.pack.splice(i,1);update()},s.phase==='dead'));
  $('inventory').append(row);
 });
 $('log').innerHTML=s.log.map(l=>'<div>'+esc(l)+'</div>').join('');
}
function reset(){if(confirm('Start a new run? Your current local run will be replaced.')){state=fresh();selected=0;update()}}
$('reset').onclick=reset;
$('saveOut').onclick=()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='dungeonbound-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
$('saveIn').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{const data=JSON.parse(await file.text());if(!validSave(data))throw Error('Invalid save');
  if(confirm('Replace your current run with this save?')){state=data;selected=0;update()}
 }catch{alert('This file is not a valid version 0.1 save.')}
 e.target.value='';
};
render();save();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
