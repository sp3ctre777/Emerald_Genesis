const assert=require('node:assert/strict');const {World,W,H,terrain}=require('./engine.js');
let a=new World(),b=new World();
assert.equal(a.humans.length,2);assert.equal(a.structures.length,0);assert.equal(a.discoveries.length,0);
for(let i=0;i<500;i++){a.step();b.step()}
assert.deepEqual(a,b,'same seed and tick history must be deterministic');
assert(a.structures.length>0,'at least one built shelter in reference run');assert(a.discoveries.length>0,'at least one verified experiment');assert(a.animals.some(x=>x.generation>1),'animal reproduction');
assert(a.animals.length<=420,'population cap');
let c=new World(JSON.parse(a.export()));for(let i=0;i<100;i++){a.step();c.step()}assert.deepEqual(a,c,'save roundtrip preserves deterministic timeline');
for(const x of [...a.humans,...a.animals]){assert(x.x>=0&&x.x<W&&x.y>=0&&x.y<H);assert(Number.isFinite(x.x)&&Number.isFinite(x.y))}
console.log('PASS: initial conditions, deterministic ticks, shelter, inventions, animal inheritance, cap, save/restore, valid positions.');
console.log({hour:a.hour,animals:a.animals.length,structures:a.structures.length,discoveries:a.discoveries.length,humanHealth:a.humans.map(x=>x.health)});
