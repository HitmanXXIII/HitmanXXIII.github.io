// Test values are provisional. They are not a transcription of Doomdepths formulas.
export const weapons = [
 {id:'short',name:'Short Sword',type:'sword',tier:1,min:3,max:5,speed:'Normal',source:'PDF p. 1'},
 {id:'long',name:'Long Sword',type:'sword',tier:1,min:4,max:8,speed:'Normal',source:'PDF p. 1'},
 {id:'great',name:'Great sword',type:'sword',tier:2,min:12,max:24,speed:'Slow',twoHand:true,source:'PDF p. 1'},
 {id:'blood',name:'Blood sword',type:'sword',tier:2,min:4,max:8,speed:'Normal',leech:0.12,source:'PDF p. 1; leech rate provisional'},
 {id:'bow',name:'Ash Bow',type:'bow',tier:1,min:4,max:7,speed:'Normal',twoHand:true},
 {id:'staff',name:'Ember Staff',type:'staff',tier:1,min:3,max:6,speed:'Normal',element:'fire'},
 {id:'dagger',name:'Iron Dagger',type:'dagger',tier:1,min:2,max:5,speed:'Fast'}
];
export const gear = [
 {id:'coat',name:'Worn Coat',slot:'armor',armor:2},
 {id:'mail',name:'Iron Mail',slot:'armor',armor:5},
 {id:'shield',name:'Round Shield',slot:'offhand',armor:2},
 {id:'ring',name:'Copper Ring',slot:'ring',crit:0.05},
 {id:'amulet',name:'Ash Pendant',slot:'neck',mana:5}
];
export const talents = [
 {id:'strike',name:'Heavy Strike',class:'Warrior',cost:3,cd:2,kind:'hit',power:1.7},
 {id:'guard',name:'Guard',class:'Warrior',cost:2,cd:2,kind:'guard',power:0.6},
 {id:'shot',name:'Piercing Shot',class:'Archer',cost:3,cd:2,kind:'hit',power:1.8},
 {id:'ember',name:'Ember Bolt',class:'Mage',cost:4,cd:2,kind:'hit',power:1.9,element:'fire'},
 {id:'heal',name:'Mend',class:'Priest',cost:5,cd:3,kind:'heal',power:12},
 {id:'cut',name:'Quick Cut',class:'Rogue',cost:2,cd:1,kind:'hit',power:1.3}
];
export const enemies = {
 rat:{name:'Crypt Rat',hp:13,damage:[2,4],armor:0,xp:7,art:'rat'},
 bones:{name:'Bone Sentinel',hp:22,damage:[3,6],armor:2,xp:11,art:'bones'},
 wisp:{name:'Cinder Wisp',hp:17,damage:[3,5],armor:0,xp:10,art:'wisp'},
 king:{name:'Ossuary Warden',hp:52,damage:[5,8],armor:3,xp:25,art:'king',boss:true}
};
export const locations = [
 {name:'Ashen Crypt',color:0,rooms:[['rat'],['bones','rat'],['king']]},
 {name:'Ember Vault',color:1,rooms:[['wisp','rat'],['bones','wisp'],['king']]}
];
export function classFor(type){return ({sword:'Warrior',bow:'Archer',staff:'Mage',dagger:'Rogue'})[type]||'Warrior'}
