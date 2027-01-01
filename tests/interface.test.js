import test from 'node:test';
import assert from 'node:assert/strict';

// Exercise the real UI event handlers with a minimal DOM double.
// This checks bindings and state changes without claiming browser rendering coverage.
class Element {
 constructor(tag='div'){this.tag=tag;this.children=[];this.style={};this.textContent='';this.innerHTML='';this.disabled=false}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 getContext(){return {}}
 click(){if(!this.disabled)this.onclick?.()}
}
test('interface actions update the run and autosave',async()=>{
 const elements=new Map(),storage=new Map();
 globalThis.document={
  getElementById(id){if(!elements.has(id))elements.set(id,new Element());return elements.get(id)},
  createElement(tag){return new Element(tag)}
 };
 globalThis.localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)};
 globalThis.requestAnimationFrame=()=>0;
 globalThis.confirm=()=>true;
 globalThis.location={protocol:'http:'};
 const originalRandom=Math.random;
 Math.random=()=>0.5;
 try{
  await import('../src/main.js');
  const get=id=>document.getElementById(id);
  const saved=()=>JSON.parse(storage.get('dungeonbound-test-v01'));
  const clickText=(id,text)=>{
   const b=get(id).children.find(x=>x.textContent.startsWith(text));
   assert.ok(b,'Missing button '+text);assert.equal(b.disabled,false);b.click();
  };
  assert.equal(get('location').textContent,'Ashen Crypt');
  assert.equal(saved().phase,'combat');
  const equip=get('inventory').children[0].children.find(x=>x.textContent==='Equip');
  assert.ok(equip);equip.click();assert.equal(saved().equip.weapon,'long');
  for(let i=0;i<12&&saved().phase==='combat';i++)clickText('actions','⚔ Attack');
  assert.equal(saved().phase,'reward');clickText('decision','Collect rewards');
  if(saved().phase==='level')get('decision').children.find(x=>x.tag==='button').click();
  assert.equal(saved().phase,'route');clickText('decision','Continue expedition');
  assert.equal(saved().room,1);assert.equal(saved().foes.length,2);
  assert.ok(get('log').innerHTML.includes('defeated'));
 }finally{Math.random=originalRandom}
});
