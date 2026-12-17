/* Local, deterministic artificial-life prototype. No external services. */
(function(root){
const W=256,H=128,VERSION=1,SEED=18721;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function hash(x,y,s=SEED){let n=Math.imul(x+1,374761393)^Math.imul(y+1,668265263)^s; n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296}
function noise(x,y,s,scale){let a=x/scale,b=y/scale,i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const l=(a,b,t)=>a+(b-a)*t;return l(l(hash(i,j,s),hash(i+1,j,s),u),l(hash(i,j+1,s),hash(i+1,j+1,s),u),v)}
function terrain(x,y,s=SEED){
 const e=noise(x,y,s,34)*.65+noise(x,y,s+14,12)*.35, wet=noise(x,y,s+64,24),river=118+14*Math.sin(y*.053)+8*Math.sin(y*.13);
 const lake=((x-205)/28)**2+((y-89)/19)**2+noise(x,y,s+8,9)*.28<1;
 if(Math.abs(x-river)<2.1+noise(x,y,s+7,14)*2||lake)return 'water';
 if(Math.abs(x-river)<5||((x-205)/30)**2+((y-89)/21)**2<1.04)return 'sand';
 if(e>.72)return 'rock';
 if(wet>.56&&e>.26)return 'forest';
 if(wet<.22)return 'dry';
 return 'grass';
}
const species=[
 {name:'Amber grazer',role:'prey',color:'#d5ad68',speed:1.05,limbs:4,size:1,food:'plants',habitat:'grass'},
 {name:'Mossback',role:'prey',color:'#78965c',speed:.7,limbs:6,size:1.2,food:'plants',habitat:'forest'},
 {name:'Silver runner',role:'prey',color:'#d6d4bd',speed:1.5,limbs:4,size:.72,food:'plants',habitat:'grass'},
 {name:'Ember stalker',role:'predator',color:'#b86d4c',speed:1.25,limbs:4,size:1.2,food:'animals',habitat:'forest'},
 {name:'Slate hound',role:'predator',color:'#7c899e',speed:1.15,limbs:4,size:1,food:'animals',habitat:'rock'},
 {name:'Reed swimmer',role:'prey',color:'#80c0bd',speed:.8,limbs:2,size:.8,food:'aquatic vegetation',habitat:'water'}
];
const recipes=[
 {name:'Balanced cutting edge',inputs:{stone:2,wood:1},target:.78,benefit:'Improves stone and wood gathering.'},
 {name:'Tension-bound frame',inputs:{wood:3,fiber:2},target:.62,benefit:'Improves shelter construction.'},
 {name:'Porous mineral filter',inputs:{stone:2,fiber:2},target:.52,benefit:'Improves water storage efficiency.'}
];
class World{
 constructor(saved){if(saved){Object.assign(this,saved);return}this.version=VERSION;this.seed=SEED;this.rng=SEED;this.hour=8;this.nextId=3;this.events=[];this.discoveries=[];this.structures=[];this.resources={};this.births=0;this.deaths=0;this.weather='Clear';this.peak=2;this.humans=[this.person(1,'First man','man',108,64),this.person(2,'First woman','woman',110,66)];this.animals=[];this.trends=[];this.extinct=false;
 for(let i=0;i<species.length;i++)for(let n=0;n<(species[i].role==='predator'?9:36);n++){let p=this.spawn(species[i].habitat);this.animals.push(this.animal(i,p.x,p.y))}
 this.log('world','The beginning','Two familiar companions awaken in an established wilderness.','system');
 }
 random(){this.rng=(Math.imul(1664525,this.rng)+1013904223)>>>0;return this.rng/4294967296}
 tile(x,y){return terrain(Math.floor(x),Math.floor(y),this.seed)}
 spawn(type){for(let i=0;i<2500;i++){let x=2+Math.floor(this.random()*(W-4)),y=2+Math.floor(this.random()*(H-4));if(this.tile(x,y)===type)return{x,y}}return{x:80,y:64}}
 person(id,name,sex,x,y){return {id,name,sex,x,y,age:22,life:780+this.random()*120,energy:90,hunger:10,thirst:10,health:100,curiosity:.65+this.random()*.3,empathy:.55+this.random()*.4,prudence:.45+this.random()*.4,knowledge:85,relation:55,goal:'Survey the surroundings',action:'Observing',inventory:{food:0,wood:0,stone:0,fiber:0},memories:[],attempts:{},skill:0,alive:true,lastBirth:-100000,offspring:0}}
 animal(i,x,y,parent){const s=species[i];return{id:this.nextId++,species:i,x,y,energy:65+this.random()*30,age:parent?0:Math.floor(this.random()*100),generation:parent?parent.generation+1:1,traits:{speed:clamp((parent?parent.traits.speed:s.speed)+(this.random()-.5)*.16,.35,2.4),size:clamp((parent?parent.traits.size:s.size)+(this.random()-.5)*.12,.5,2),limbs:parent&&this.random()<.025?clamp(parent.traits.limbs+(this.random()<.5?-2:2),2,10):parent?parent.traits.limbs:s.limbs},cooldown:0}}
 log(category,title,detail,source='world'){this.events.unshift({hour:this.hour,category,title,detail,source});if(this.events.length>1800)this.events.length=1800}
 memory(p,detail){p.memories.unshift({hour:this.hour,detail});p.memories=p.memories.slice(0,60)}
 near(p,test,r=14){let best=null,score=Infinity;for(let dy=-r;dy<=r;dy+=2)for(let dx=-r;dx<=r;dx+=2){let x=clamp(Math.round(p.x+dx),1,W-2),y=clamp(Math.round(p.y+dy),1,H-2),d=Math.hypot(dx,dy);if(d<score&&test(x,y,this.tile(x,y))){score=d;best={x,y}}}return best}
 move(p,target,speed=2,water=false){if(!target)return false;let dx=target.x-p.x,dy=target.y-p.y,d=Math.hypot(dx,dy);if(d<.75)return true;let step=Math.min(d,speed);for(let a of [0,-.8,.8,-1.6,1.6,3.14]){let ang=Math.atan2(dy,dx)+a,x=clamp(p.x+Math.cos(ang)*step,1,W-2),y=clamp(p.y+Math.sin(ang)*step,1,H-2);if((this.tile(x,y)==='water')===water){p.x=x;p.y=y;break}}return dist(p,target)<2}
 amount(x,y,k){const key=Math.floor(x)+','+Math.floor(y)+','+k;let q=this.resources[key];return q?Math.min(8,q.n+(this.hour-q.h)/80):8}
 take(x,y,k,n){let key=Math.floor(x)+','+Math.floor(y)+','+k;let v=Math.min(n,this.amount(x,y,k));this.resources[key]={n:this.amount(x,y,k)-v,h:this.hour};return v}
 gather(p,k){const test=(x,y,t)=>({food:t==='grass'||t==='forest',wood:t==='forest',stone:t==='rock'||t==='sand',fiber:t==='grass'||t==='dry'})[k]&&this.amount(x,y,k)>1;let target=this.near(p,test,24);p.action='Seeking '+k;if(target&&this.move(p,target,2.3)){p.inventory[k]+=this.take(target.x,target.y,k,1.5+(this.discoveries.some(d=>d.name==='Balanced cutting edge')&&['wood','stone'].includes(k)?.65:0));p.action='Gathering '+k;return true}if(!target)this.move(p,{x:p.x+(this.random()-.5)*20,y:p.y+(this.random()-.5)*20});return false}
 stepHuman(p){if(!p.alive)return; p.age+=1/(24*365);p.hunger+=.68;p.thirst+=1.05;p.energy-=.7;const nearby=this.animals.find(a=>species[a.species].role==='predator'&&dist(a,p)<3);
 if(nearby&&p.prudence>.5){p.action='Avoiding predator';this.move(p,{x:p.x+(p.x-nearby.x)*4,y:p.y+(p.y-nearby.y)*4},3);p.energy-=2}
 else if(p.thirst>42){p.goal='Find water';let t=this.near(p,(x,y,t)=>t!=='water'&&[[-2,0],[2,0],[0,-2],[0,2]].some(([dx,dy])=>this.tile(x+dx,y+dy)==='water'),30);p.action='Seeking freshwater';if(t&&this.move(p,t,2.5)){p.thirst=this.discoveries.some(d=>d.name==='Porous mineral filter')?0:5;p.action='Drinking freshwater'}}
 else if(p.hunger>32){p.goal='Find nourishment'; if(p.inventory.food>=1){p.inventory.food--;p.hunger=Math.max(0,p.hunger-28);p.action='Eating stored food'}else this.gather(p,'food')}
 else if(p.energy<28||(this.hour%24>=22&&p.energy<75)){p.goal='Recover energy';p.action='Resting';p.energy=Math.min(100,p.energy+10)}
 else {
 let partner=this.humans.find(a=>a.id!==p.id&&a.alive);
 let untested=recipes.find(r=>!this.discoveries.some(d=>d.name===r.name));let shelter=this.structures.find(s=>dist(s,p)<28);
 let options=[{name:'Explore the environment',score:10+p.curiosity*24,run:()=>{p.action='Surveying terrain';this.move(p,{x:p.x+(this.random()-.5)*30,y:p.y+(this.random()-.5)*30},2);if(this.random()<.12)this.memory(p,'Observed '+this.tile(p.x,p.y)+' habitat and recorded its properties.')}}];
 if(partner)options.push({name:'Connect with companion',score:16+p.empathy*20+(100-p.relation)*.15,run:()=>{p.action='Seeking companionship';if(this.move(p,partner,2)&&dist(p,partner)<3){p.relation=clamp(p.relation+1.2+this.random(),0,100);partner.relation=clamp(partner.relation+.5,0,100);p.action='Exchanging observations';if(this.random()<.08){this.memory(p,'Shared observations with '+partner.name+'.');this.log('people','Shared observations',p.name+' exchanged knowledge with '+partner.name+'.',p.name)}}}});
 if(!shelter)options.push({name:'Establish shelter',score:38+p.prudence*17,run:()=>{let woodNeeded=this.discoveries.some(d=>d.name==='Tension-bound frame')?4:5;if(p.inventory.wood<woodNeeded)this.gather(p,'wood');else if(p.inventory.fiber<2)this.gather(p,'fiber');else if(p.inventory.stone<2)this.gather(p,'stone');else {p.inventory.wood-=woodNeeded;p.inventory.fiber-=2;p.inventory.stone-=2;this.structures.push({id:this.nextId++,x:p.x,y:p.y,builder:p.name,hour:this.hour});p.action='Constructing shelter';this.log('culture','First shelter constructed',p.name+' assembled a weather-resistant frame from local materials.',p.name);this.memory(p,'Built a shelter from gathered materials.')}}});
 if(untested)options.push({name:'Investigate material properties',score:24+p.curiosity*31+(shelter?7:0),run:()=>{let missing=Object.entries(untested.inputs).find(([k,n])=>p.inventory[k]<n);if(missing){this.gather(p,missing[0]);return}for(let[k,n]of Object.entries(untested.inputs))p.inventory[k]-=n;let n=(p.attempts[untested.name]||0)+1;p.attempts[untested.name]=n;let ratio=clamp(.15+n*.14+(this.random()-.5)*.45,0,1),error=Math.abs(ratio-untested.target);p.action='Testing a material prototype';if(error<.19){p.skill++;this.discoveries.unshift({name:untested.name,author:p.name,hour:this.hour,attempts:n,ratio,description:untested.benefit});this.memory(p,'Verified '+untested.name+' in a material experiment.');this.log('science',untested.name,p.name+' verified a functional prototype after '+n+' tests. '+untested.benefit,p.name)}else{this.memory(p,'Prototype failed: measured ratio '+ratio.toFixed(2)+'. Revised hypothesis.');if(n===1||n%3===0)this.log('science','Prototype test failed',p.name+' revised a design after a failed experimental test.',p.name)}}});
 options.forEach(o=>o.score+=(this.random()-.5)*21);options.sort((a,b)=>b.score-a.score);p.goal=options[0].name;options[0].run();
 }
 if(this.weather==='Thunderstorm'&&!this.structures.some(s=>dist(s,p)<5))p.energy-=.35;
 p.hunger=clamp(p.hunger,0,120);p.thirst=clamp(p.thirst,0,120);p.energy=clamp(p.energy,0,100);
 if(p.hunger>90||p.thirst>90)p.health-=1.25;else p.health=Math.min(100,p.health+.06);
 if(p.health<=0||p.age>=p.life){p.alive=false;this.deaths++;this.log('people',p.name+' has died',p.age>=p.life?'Natural lifespan ended.':'Overcome by environmental conditions.',p.name)}
 }
 stepAnimal(a){const s=species[a.species],aquatic=s.habitat==='water',mobility=a.traits.speed*(1-.055*Math.abs(a.traits.limbs-s.limbs));a.age++;a.cooldown=Math.max(0,a.cooldown-1);a.energy-=.30+a.traits.size*.10+a.traits.speed*.025;
 if(s.role==='predator'){let prey=null,d=9;for(let b of this.animals){if(b.energy<=0||species[b.species].role!=='prey'||species[b.species].habitat==='water')continue;let v=dist(a,b);if(v<d){d=v;prey=b}}if(prey){this.move(a,prey,mobility,false);if(dist(a,prey)<.85&&this.random()<.10+a.traits.speed*.12){prey.energy-=95;a.energy=Math.min(100,a.energy+48)}}else this.move(a,{x:a.x+(this.random()-.5)*7,y:a.y+(this.random()-.5)*7},mobility,false)}
 else{const pred=this.animals.find(b=>b.energy>0&&species[b.species].role==='predator'&&dist(a,b)<5);if(pred&&!aquatic)this.move(a,{x:a.x+(a.x-pred.x)*5,y:a.y+(a.y-pred.y)*5},mobility*1.5);else{this.move(a,{x:a.x+(this.random()-.5)*8,y:a.y+(this.random()-.5)*8},mobility,aquatic);if(this.random()<.55&&this.amount(a.x,a.y,'vegetation')>.5){this.take(a.x,a.y,'vegetation',.2);a.energy=Math.min(100,a.energy+1.2)}}}
 if(a.energy>78&&a.cooldown===0&&a.age>40&&this.animals.length+this.pending.length<420&&this.random()<(s.role==='predator'?.025:.012)){a.energy-=25;a.cooldown=130;let child=this.animal(a.species,a.x,a.y,a);this.pending.push(child);if(child.traits.limbs!==a.traits.limbs)this.log('ecology','Inherited anatomical variation',s.name+' offspring developed '+child.traits.limbs+' limbs instead of '+a.traits.limbs+'.','ecosystem')}
 }
 step(){this.hour++;if(this.hour%24===0){const old=this.weather;this.weather=['Clear','Clear','Overcast','Rain','Windy','Thunderstorm'][Math.floor(this.random()*6)];if(this.weather==='Thunderstorm'&&old!==this.weather)this.log('environment','Thunderstorm','Heavy rain and lightning passed through the region.','environment')}
 this.humans.forEach(p=>this.stepHuman(p));this.pending=[];for(const a of this.animals)if(a.energy>0)this.stepAnimal(a);this.animals=this.animals.filter(a=>a.energy>0&&a.age<3200).concat(this.pending);delete this.pending;
 if(!this.extinct&&!this.humans.some(p=>p.alive)){this.extinct=true;this.log('world','Humanity is extinct','The wilderness continues without human inhabitants.','system')}
 if(this.hour%24===0){this.trends.push({hour:this.hour,humans:this.humans.filter(p=>p.alive).length,animals:this.animals.length});this.trends=this.trends.slice(-365)}
 }
 export(){return JSON.stringify(this)}
}
const api={World,W,H,terrain,species,hash,noise,VERSION,SEED};if(typeof module!=='undefined')module.exports=api;else root.Universe=api;
})(typeof globalThis!=='undefined'?globalThis:this);
