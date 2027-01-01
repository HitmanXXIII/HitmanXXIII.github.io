const W=480,H=220;
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)}
function noise(n){return ((Math.sin(n*127.1+311.7)*43758.5453)%1+1)%1}
function backdrop(c,theme){
 const wall=theme?'#33212b':'#272334';
 rect(c,0,0,W,H,'#161421');
 for(let row=0;row<8;row++)for(let col=-1;col<11;col++){
  const x=col*48+(row%2)*24,y=row*23,n=row*17+col+90;
  rect(c,x+1,y+1,46,21,wall);
  rect(c,x+2,y+2,43,2,theme?'#4a3036':'#383247');
  for(let j=0;j<5;j++)rect(c,x+3+noise(n+j)*39,y+5+noise(n+j+12)*14,2+Math.floor(noise(n+j+4)*5),1,'#211d2b');
 }
 // Recessed arch and masonry pillars
 for(let x of [75,292]){
  rect(c,x-6,14,62,143,'#171521');rect(c,x,20,50,135,'#201c2b');
  rect(c,x+7,12,36,12,'#171521');rect(c,x+13,6,24,10,'#171521');
  for(let y=33;y<145;y+=14)rect(c,x+2,y,46,2,'#2e2739');
 }
 for(let x of [8,145,252,419]){
  rect(c,x,0,18,158,'#1b1825');
  for(let y=0;y<155;y+=13){rect(c,x+2,y+1,14,11,'#383044');rect(c,x+3,y+2,3,9,'#494054')}
  rect(c,x-3,143,24,7,'#44374b');rect(c,x-5,151,28,7,'#2c2536');
 }
 rect(c,0,157,W,63,'#262132');
 for(let row=0;row<5;row++)for(let col=-1;col<14;col++){
  const x=col*40+(row%2)*20,y=158+row*13;
  rect(c,x+1,y,38,11,['#30283a','#352c3e','#2c2637'][Math.floor(noise(row*20+col+45)*3)]);
  rect(c,x+2,y,34,1,'#49394b');
 }
}
function torch(c,x,t){
 rect(c,x-2,65,5,14,'#17131e');rect(c,x-5,61,11,4,'#6c4a37');
 const f=Math.floor(t/130)%3;
 rect(c,x-4,51-f,8,10+f,'#aa492b');rect(c,x-2,47+f,5,13-f,'#ed913e');
 rect(c,x-1,53,3,7,'#ffe1８c'.replace('８','8'));
}
function hero(c,x,y,t,pose){
 const step=Math.floor(t/220)%2, lunge=pose==='attack'?9:0;
 x+=lunge; const bob=pose==='idle'?step:0;y+=bob;
 rect(c,x-13,y+1,29,3,'#16131d');
 // cloak, boots and plated body
 rect(c,x-13,y-28,10,25,'#502b41');rect(c,x-16,y-18,6,15,'#6b3349');
 rect(c,x-7,y-11,6,11,'#665568');rect(c,x+2,y-11,6,11,'#4c4054');
 rect(c,x-8,y-3,8,4,'#9b7a68');rect(c,x+2,y-3,9,4,'#7b5c51');
 rect(c,x-9,y-30,17,19,'#546077');rect(c,x-7,y-29,12,13,'#788398');
 rect(c,x-9,y-15,17,4,'#986744');rect(c,x-1,y-15,4,4,'#d4a467');
 rect(c,x-7,y-41,14,12,'#657186');rect(c,x-9,y-39,18,6,'#9299a5');
 rect(c,x+2,y-34,8,4,'#252333');rect(c,x-5,y-44,8,4,'#9ca3af');
 rect(c,x-12,y-29,8,6,'#8994a5');rect(c,x+5,y-27,6,12,'#657185');
 if(pose==='attack'){
  rect(c,x+8,y-25,17,4,'#9b7159');rect(c,x+23,y-31,3,15,'#d1a35e');
  rect(c,x+26,y-26,20,4,'#c4ced7');rect(c,x+28,y-26,15,1,'#f5e8d6');
 }else{
  rect(c,x+10,y-21,4,11,'#98725b');rect(c,x+7,y-23,12,3,'#c69b60');
  rect(c,x+12,y-39,4,16,'#b6c1cb');rect(c,x+13,y-42,2,4,'#d9dfe4');
 }
}
function monster(c,x,y,f,t){
 const step=Math.floor(t/240)%2,dy=step;
 if(f.art==='rat'){
  rect(c,x-19,y-5,36,3,'#17131d');rect(c,x-27,y-9,11,2,'#a26568');
  rect(c,x-15,y-17+dy,25,12,'#675366');rect(c,x+7,y-15+dy,10,9,'#866372');
  rect(c,x+6,y-20+dy,4,5,'#b57878');rect(c,x+13,y-13+dy,2,2,'#f1a25b');
  rect(c,x-12,y-5,5,4,'#9a6870');rect(c,x+5,y-5,5,4,'#9a6870');
 }else if(f.art==='wisp'){
  rect(c,x-13,y-3,26,2,'#17131d');rect(c,x-9,y-29+dy*2,18,18,'#984439');
  rect(c,x-6,y-34+dy*2,12,24,'#e58138');rect(c,x-3,y-25+dy*2,6,13,'#ffcf72');
 }else{
  const boss=f.art==='king',k=boss?1.25:1;
  c.save();c.translate(x,y);c.scale(k,k);
  rect(c,-14,0,29,3,'#17131d');rect(c,-9,-12,6,12,'#807386');rect(c,3,-12,6,12,'#695a70');
  rect(c,-10,-29+dy,20,18,'#514156');rect(c,-6,-27+dy,12,3,'#aa9294');
  rect(c,-6,-22+dy,12,3,'#aa9294');rect(c,-5,-17+dy,10,3,'#aa9294');
  rect(c,-8,-40+dy,16,12,'#b4a29a');rect(c,-6,-34+dy,4,3,'#3b2935');rect(c,2,-34+dy,4,3,'#3b2935');
  rect(c,-15,-27+dy,5,13,'#87778a');rect(c,10,-27+dy,5,13,'#87778a');
  rect(c,16,-32,3,26,'#79574e');rect(c,12,-35,11,6,'#a5a0a8');
  if(boss){rect(c,-9,-44+dy,18,5,'#bd8e4f');for(let i=0;i<3;i++)rect(c,-8+i*6,-48+dy,4,5,'#e1b969')}
  c.restore();
 }
}
export function startScene(canvas,getState){
 const c=canvas.getContext('2d');let effect=null;
 function frame(t){
  const s=getState();c.imageSmoothingEnabled=false;backdrop(c,s.loc%2);
  torch(c,32,t);torch(c,436,t+300);
  hero(c,72,170,t,effect&&t-effect.time<360?'attack':'idle');
  const alive=s.foes.filter(f=>f.hp>0);
  alive.forEach((f,i)=>{
   const x=alive.length===1?321:254+i*98;
   monster(c,x,171,f,t);
   rect(c,x-22,104,44,5,'#14111b');rect(c,x-21,105,Math.round(42*f.hp/f.maxHP),3,'#bd5962');
  });
  if(effect&&t-effect.time<420){
   const a=(t-effect.time)/420,x=alive.length===1?321:254+effect.index*98;
   for(let i=0;i<7;i++)rect(c,x+(noise(i+4)-.5)*26*a,145-25*a+noise(i)*12,3,3,'#f3c477');
  }
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
 return index=>{effect={time:performance.now(),index}};
}
