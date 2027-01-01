export const roll=(a,b,rng=Math.random)=>Math.floor(rng()*(b-a+1))+a;
export function damage(raw,armor,critical=false){return Math.max(1,Math.round(raw*(critical?1.5:1))-Math.max(0,armor))}
export function playerHit(weapon,target,bonusCrit=0,mult=1,rng=Math.random){
 const critical=rng()<0.1+bonusCrit;
 const raw=Math.round(roll(weapon.min,weapon.max,rng)*mult);
 return {amount:damage(raw,target.armor,critical),critical};
}
export function enemyHit(enemy,armor,guard=false,rng=Math.random){
 return Math.max(1,Math.floor(damage(roll(...enemy.damage,rng),armor)*(guard?0.4:1)));
}
