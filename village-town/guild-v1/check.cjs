// Fernvale Adventurers Guild V1 · collision, stairs and door regression (run next to Guild-v1.glb, site.json, collision.js)
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),physics=require(path.resolve(__dirname,'collision.js'))
const raw=require('./unpack.cjs')()
const site=JSON.parse(fs.readFileSync(path.join(__dirname,'site.json')))
if(raw){const doc=JSON.parse(raw.subarray(20,20+raw.readUInt32LE(12)));assert.deepEqual(doc.nodes[0].extras.agrenor,site)}
for(const yaw of [0,Math.PI/4,Math.PI/2,2.54])for(const scale of [.7,1,1.5]){
 const {state,move,world,local}=physics(site,{yaw,scale,x:4,y:-3,radius:.29*scale})
 const at=(u,v)=>state(...world(u,v))
 function walk(x,y,dx,dy){
  const [a,b]=world(x,y),[c,d]=world(x+dx,y+dy)
  assert(!state(a,b).blocked,`start blocked ${x},${y}`)
  const p=move({x:a,y:b},c-a,d-b)
  assert(!p.blocked)
  return p
 }
 assert.equal(walk(1.6,-11,0,8).door,'main')
 assert.equal(walk(-7.6,9,0,-7).door,'service')
 assert.equal(walk(-1.95,-8,0,3).hit,'barrel')
 assert.equal(walk(-.85,-8.5,0,3).hit,'pot')
 assert.equal(walk(6,-10,0,3).hit,'board')
 assert.equal(walk(-5,-8,0,5).hit,'wall')
 assert.equal(walk(1.6,-9,0,2.6).hit,'')
 assert.equal(at(-5,-.5).blocked,'wall')
 assert.equal(at(6,-7.7).blocked,'board')
 assert.equal(at(-.12,-6.6).blocked,'rail')
 const steps=[-7.3,-6.9,-6.48,-6.06].map(y=>at(1.6,y).z)
 assert(steps.every((v,i)=>!i||v>steps[i-1]),'stairs rise toward the door')
 assert(Math.abs(local(...world(3,4))[1]-4)<1e-6)
}
console.log('PASS 12 transformed instances',site.blocks.length,'blocks',site.floors.length,'floors',site.doors.length,'doors')
for(const scale of [.7,1.2,1.5,2]){
 const {world,move}=physics(site,{scale,yaw:.646,x:12,y:5})
 for(const d of site.doors){
  const [x,y]=world(d.x+2*d.nx,d.y+2*d.ny),[u,v]=world(d.x-d.nx,d.y-d.ny)
  const q=move({x,y},u-x,v-y)
  assert.equal(q.door,d.role)
  assert.equal(move(q,x-u,y-v).door,'')
 }
}
console.log('PASS fixed-radius triggers')
