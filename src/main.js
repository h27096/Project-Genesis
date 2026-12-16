import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.181.0/+esm';
const $=id=>document.getElementById(id);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x071823);scene.fog=new THREE.Fog(0x071823,38,115);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.1,220);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;document.body.prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0x8dcee6,0x14202d,1.3));
const ambient=new THREE.AmbientLight(0xadcbe7,.45);scene.add(ambient);
const floorMat=new THREE.MeshStandardMaterial({color:0x263d4b,metalness:.45,roughness:.52});
const wallMat=new THREE.MeshStandardMaterial({color:0xc9dce4,metalness:.18,roughness:.6});
const darkMat=new THREE.MeshStandardMaterial({color:0x102633,metalness:.55,roughness:.4});
const glassMat=new THREE.MeshStandardMaterial({color:0x5dd7e8,transparent:true,opacity:.32,metalness:.2,roughness:.2,side:THREE.DoubleSide});
const blueMat=new THREE.MeshStandardMaterial({color:0x11a9d4,emissive:0x0b6e8b,emissiveIntensity:1.3});
const greenMat=new THREE.MeshStandardMaterial({color:0x52ecbc,emissive:0x18ab75,emissiveIntensity:1.15});
const yellowMat=new THREE.MeshStandardMaterial({color:0xfbc76c,emissive:0x9a6612,emissiveIntensity:.65});
const redMat=new THREE.MeshStandardMaterial({color:0xf06a75,emissive:0x8b2832,emissiveIntensity:.45});
const invisible=new THREE.MeshBasicMaterial({visible:false});
const solids=[], interactables=[], doors=[];
const geom=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
function box(w,h,d,x,y,z,mat,parent=scene,solid=false){const mesh=new THREE.Mesh(geom(w,h,d),mat);mesh.position.set(x,y,z);mesh.castShadow=mat!==glassMat&&mat!==invisible;mesh.receiveShadow=true;parent.add(mesh);if(solid)solids.push({x,z,w,d});return mesh}
function light(x,y,z,color=0x91eaff,intensity=10,range=14){const l=new THREE.PointLight(color,intensity,range,2);l.position.set(x,y,z);scene.add(l)}
function label(text,x,y,z,size=1.1,color='#8de4ff',rotation=0){const c=document.createElement('canvas');c.width=768;c.height=128;let ctx=c.getContext('2d');ctx.fillStyle='#071a24';ctx.fillRect(0,0,768,128);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 52px Arial';ctx.fillText(text,384,66);const texture=new THREE.CanvasTexture(c);const mesh=new THREE.Mesh(new THREE.PlaneGeometry(size*4.8,size*.8),new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.DoubleSide}));mesh.position.set(x,y,z);mesh.rotation.y=rotation;scene.add(mesh)}
// Four connected areas: atrium, reactor, robotics, director's office.
function room(x,z,w,d,title,ceiling=true){box(w,.45,d,x,-.25,z,floorMat);if(ceiling)box(w,.35,d,x,7.3,z,darkMat);for(let i=-w/2+3;i<w/2;i+=6){box(2,.1,1,x+i,7.03,z,blueMat);light(x+i,6.6,z,0x76d5fa,2.7,9)}label(title,x,4.75,z-d/2+.15,.75)}
room(0,0,29,29,'CENTRAL ATRIUM');
room(0,-39,19,20,'ROBOTICS LABORATORY');
room(38,0,20,20,'REACTOR CORE');
room(-38,0,20,20,'DIRECTORATE');
function wallsWithDoor(x,z,w,d,openSides=['south']){let wall=0.45,h=7;
for(const side of ['north','south']){let zz=z+(side==='north'?-d/2:d/2);if(openSides.includes(side)){box((w-5)/2,h,wall,x-(w+5)/4,h/2,zz,wallMat,scene,true);box((w-5)/2,h,wall,x+(w+5)/4,h/2,zz,wallMat,scene,true);box(5,2,wall,x,6,zz,wallMat)}else box(w,h,wall,x,h/2,zz,wallMat,scene,true)}
for(const side of ['east','west']){let xx=x+(side==='east'?w/2:-w/2);if(openSides.includes(side)){box(wall,h,(d-5)/2,xx,h/2,z-(d+5)/4,wallMat,scene,true);box(wall,h,(d-5)/2,xx,h/2,z+(d+5)/4,wallMat,scene,true);box(wall,2,5,xx,6,z,wallMat)}else box(wall,h,d,xx,h/2,z,wallMat,scene,true)}}
wallsWithDoor(0,0,29,29,['north','east','west']);wallsWithDoor(0,-39,19,20,['south']);wallsWithDoor(38,0,20,20,['west']);wallsWithDoor(-38,0,20,20,['east']);
// Connect rooms with corridors aligned through five-meter openings.
function corridorX(x,z,length){box(length,.25,7,x,-.13,z,floorMat);box(length,.28,7,x,6.95,z,darkMat);for(const zz of [-3.5,3.5])box(length,7,.35,x,3.5,z+zz,wallMat,scene,true);for(let xx=x-length/2+3;xx<x+length/2;xx+=6){box(2,.12,.5,xx,6.7,z,blueMat);light(xx,6.4,z,0x67cff4,2,7)}}
function corridorZ(x,z,length){box(7,.25,length,x,-.13,z,floorMat);box(7,.28,length,x,6.95,z,darkMat);for(const xx of [-3.5,3.5])box(.35,7,length,x+xx,3.5,z,wallMat,scene,true);for(let zz=z-length/2+3;zz<z+length/2;zz+=6){box(.5,.12,2,x,6.7,zz,blueMat);light(x,6.4,zz,0x67cff4,2,7)}}
corridorZ(0,-21.75,14.5);corridorX(21.25,0,13.5);corridorX(-21.25,0,13.5);
// The doors automatically open when approached.
function door(x,z,axis){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const a=box(axis==='x'?2.35:.22,4.2,axis==='x'?.22:2.35,axis==='x'?-1.19:0,2.1,axis==='x'?0:-1.19,glassMat,g);const b=box(axis==='x'?2.35:.22,4.2,axis==='x'?.22:2.35,axis==='x'?1.19:0,2.1,axis==='x'?0:1.19,glassMat,g);doors.push({g,a,b,axis,open:0,baseA:a.position.clone(),baseB:b.position.clone()})}
door(0,-14.5,'x');door(0,-29,'x');door(14.5,0,'z');door(28,0,'z');door(-14.5,0,'z');door(-28,0,'z');
// Atrium architecture, reception and central hologram.
const rings=[];for(const r of [3.2,4.15]){let ring=new THREE.Mesh(new THREE.TorusGeometry(r,.095,8,80),blueMat);ring.rotation.x=Math.PI/2;ring.position.set(0,4.1,0);scene.add(ring);rings.push(ring)}
box(6,.45,6,0,.2,0,darkMat);box(3,1,3,0,1,0,blueMat);const holo=new THREE.Mesh(new THREE.IcosahedronGeometry(1.5,1),new THREE.MeshBasicMaterial({color:0x62e2f2,wireframe:true,transparent:true,opacity:.8}));holo.position.set(0,3.2,0);scene.add(holo);
for(const [x,z] of [[-10,-10],[10,-10],[-10,10],[10,10]]){box(1,6,1,x,3,z,wallMat,scene,true);box(1.18,.2,1.18,x,6,z,blueMat)}
box(5,1.1,1.7,8,.55,7,darkMat,scene,true);box(2.2,.9,.12,8,1.6,6.1,blueMat);
label('GENESIS / FACILITY 01',0,6.1,13.95,.7,'#baf5ff',Math.PI);
// Reactor
const reactor=new THREE.Group();reactor.position.set(38,0,0);scene.add(reactor);
box(7,.8,7,38,.25,0,darkMat);const core=new THREE.Mesh(new THREE.CylinderGeometry(1.65,1.65,5,20),new THREE.MeshStandardMaterial({color:0x1db7d0,emissive:0x057cba,emissiveIntensity:2,transparent:true,opacity:.77}));core.position.set(0,3.3,0);reactor.add(core);for(const y of [1,3,5.5]){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.25,.18,10,32),wallMat);ring.rotation.x=Math.PI/2;ring.position.y=y;reactor.add(ring)}light(38,4,0,0x26d5fa,15,17);
box(3,1.2,1.2,33,.6,6,darkMat);box(2,.8,.08,33,1.6,5.35,greenMat);
interactables.push({x:33,z:6,title:'REACTOR CONTROL',type:'reactor'});
// Director office
box(6,1.1,2.5,-38,.55,-2,darkMat,scene,true);box(2.2,1.5,.16,-38,2,-3.2,blueMat);box(5,.4,1.2,-38,.6,7,wallMat);
box(1.6,.7,.12,-35,1.1,-2.9,greenMat);
interactables.push({x:-35,z:-2.5,title:'DIRECTOR TERMINAL',type:'director'});
// Laboratory: robot fabrication bench and standing robot.
box(7,1.3,2,0,.65,-42,darkMat,scene,true);
box(4,.13,.2,0,1.6,-43.1,blueMat);
interactables.push({x:0,z:-40.3,title:'FABRICATOR CONTROL',type:'fabricator'});
const robot=new THREE.Group();scene.add(robot);
const metal=new THREE.MeshStandardMaterial({color:0xaabcc6,metalness:.75,roughness:.3});
box(1.1,1.3,.7,0,2.25,-35,metal,robot);box(.85,.65,.65,0,3.35,-35,metal,robot);box(.35,.15,.08,0,3.4,-35.37,blueMat,robot);
for(const dx of [-.78,.78]){box(.28,1.2,.35,dx,2.2,-35,metal,robot);box(.37,1.2,.45,dx*.35,.8,-35,metal,robot)}
const robotState={active:false};
interactables.push({x:0,z:-35,title:'ROBOT UNIT G-01',type:'robot'});
// Player and camera.
const player=new THREE.Group();scene.add(player);
const suit=new THREE.MeshStandardMaterial({color:0x1c566e,roughness:.76});
const skin=new THREE.MeshStandardMaterial({color:0xcaa17d});
box(.85,1.1,.43,0,1.65,0,suit,player);box(.6,.65,.55,0,2.6,0,skin,player);
const limbs=[];for(const sx of [-1,1]){const arm=box(.3,.95,.35,sx*.63,1.63,0,suit,player);const leg=box(.34,1,.39,sx*.23,.54,0,darkMat,player);limbs.push(arm,leg)}
player.position.set(0,0,9);
const keys={};let playing=false,firstPerson=false,yaw=0,pitch=.18,walk=0,activeTerminal=null;
const saved=(()=>{try{return JSON.parse(localStorage.getItem('genesis-v01')||'null')}catch{return null}})();
const state={reactorOn:saved?.reactorOn??true,robotsBuilt:saved?.robotsBuilt??0};
function save(){try{localStorage.setItem('genesis-v01',JSON.stringify(state))}catch{}}
robotState.active=state.robotsBuilt>0;robot.visible=robotState.active;
const terminalText={director:()=>`GENESIS DIRECTORATE / FACILITY 01
STATUS: ONLINE
FACILITY POPULATION: 1
REACTOR: ${state.reactorOn?'ACTIVE':'STANDBY'}
ROBOTICS: ${state.robotsBuilt} UNITS ONLINE
RESEARCH PROGRAM: INITIALIZATION

WELCOME, DIRECTOR.
THE FUTURE BEGINS BENEATH THE SURFACE.`,reactor:()=>`GENESIS ENERGY SYSTEMS
REACTOR CORE STATUS: ${state.reactorOn?'STABLE / ACTIVE':'STANDBY'}
OUTPUT: ${state.reactorOn?'100':'0'}%
SAFETY PROTOCOLS: NOMINAL

Control the simulated core power state below.`,fabricator:()=>`GENESIS ROBOTICS / FABRICATOR
MODEL: G-01 RESEARCH ASSISTANT
PROTOTYPE CAPACITY: 1 UNIT
CURRENT UNITS: ${state.robotsBuilt}

Fabricate your first autonomous laboratory assistant.`,robot:()=>`GENESIS AUTOMATION
UNIT G-01: ${robotState.active?'ACTIVE':'NOT FABRICATED'}
ASSIGNMENT: LABORATORY PATROL
SYSTEM STATUS: ${state.reactorOn?'READY':'LOW POWER'}`};
function closeTerminal(){activeTerminal=null;$('terminal').hidden=true;if(playing&&document.pointerLockElement!==renderer.domElement)renderer.domElement.requestPointerLock?.()}
function openTerminal(item){activeTerminal=item;$('terminal').hidden=false;document.exitPointerLock?.();$('terminal-title').textContent=item.title;$('terminal-text').textContent=terminalText[item.type]();const actions=$('terminal-actions');actions.replaceChildren();const action=(label,fn)=>{let b=document.createElement('button');b.textContent=label;b.onclick=()=>{fn();save();$('terminal-text').textContent=terminalText[item.type]();renderActions()};actions.append(b)};function renderActions(){actions.replaceChildren();if(item.type==='reactor')action(state.reactorOn?'PUT REACTOR IN STANDBY':'ACTIVATE REACTOR',()=>state.reactorOn=!state.reactorOn);if(item.type==='fabricator')action(state.robotsBuilt?'ROBOT ALREADY FABRICATED':'FABRICATE G-01',()=>{state.robotsBuilt=1;robotState.active=true;robot.visible=true});if(item.type==='director')action('SAVE FACILITY STATUS',save)}renderActions()}
function nearInteraction(){let best=null,dist=3.5;for(const p of interactables){const d=Math.hypot(player.position.x-p.x,player.position.z-p.z);if(d<dist){dist=d;best=p}}return best}
function collision(x,z){if(Math.abs(x)>48||Math.abs(z)>50)return true;for(const s of solids){if(Math.abs(x-s.x)<s.w/2+.35&&Math.abs(z-s.z)<s.d/2+.35)return true}return false}
$('start').addEventListener('click',()=>{playing=true;$('menu').hidden=true;$('hud').hidden=false;$('crosshair').hidden=false;$('help').hidden=false;renderer.domElement.requestPointerLock?.()});
$('terminal-close').onclick=closeTerminal;
document.addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyV'&&!e.repeat)firstPerson=!firstPerson;if(e.code==='KeyE'&&!e.repeat&&playing){if(activeTerminal){closeTerminal();return}const item=nearInteraction();if(item)openTerminal(item)}});
document.addEventListener('keyup',e=>keys[e.code]=false);
document.addEventListener('mousemove',e=>{if(document.pointerLockElement!==renderer.domElement)return;yaw-=e.movementX*.0024;pitch=THREE.MathUtils.clamp(pitch+e.movementY*.0018,-.6,.75)});
renderer.domElement.addEventListener('click',()=>{if(playing&&!activeTerminal)renderer.domElement.requestPointerLock?.()});
const clock=new THREE.Clock();const direction=new THREE.Vector3();const target=new THREE.Vector3();let tick=0;
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);tick+=dt;
if(playing&&!activeTerminal){const forward=Number(!!keys.KeyW)-Number(!!keys.KeyS),side=Number(!!keys.KeyD)-Number(!!keys.KeyA);direction.set(-Math.sin(yaw)*forward+Math.cos(yaw)*side,0,-Math.cos(yaw)*forward-Math.sin(yaw)*side);
if(direction.lengthSq()>0){direction.normalize().multiplyScalar((keys.ShiftLeft||keys.ShiftRight?8.5:4.8)*dt);const nx=player.position.x+direction.x,nz=player.position.z+direction.z;if(!collision(nx,player.position.z))player.position.x=nx;if(!collision(player.position.x,nz))player.position.z=nz;player.rotation.y=Math.atan2(-direction.x,-direction.z);walk+=dt*9;for(let i=0;i<limbs.length;i++)limbs[i].rotation.x=Math.sin(walk+(i%2?Math.PI:0))*.3}else for(const l of limbs)l.rotation.x*=.8}
for(const d of doors){const dist=player.position.distanceTo(d.g.position);d.open=THREE.MathUtils.lerp(d.open,dist<5?1:0,Math.min(1,dt*5));if(d.axis==='x'){d.a.position.x=d.baseA.x-d.open*2.15;d.b.position.x=d.baseB.x+d.open*2.15}else{d.a.position.z=d.baseA.z-d.open*2.15;d.b.position.z=d.baseB.z+d.open*2.15}}
holo.rotation.y+=dt*.35;holo.position.y=3.2+Math.sin(tick)*.16;rings[0].rotation.z+=dt*.08;rings[1].rotation.z-=dt*.07;
core.material.emissiveIntensity=state.reactorOn?1.4+Math.sin(tick*3)*.6:.06;core.material.opacity=state.reactorOn?.78:.2;
if(robotState.active){robot.position.x=Math.sin(tick*.45)*2.4;robot.position.z=Math.cos(tick*.45)*1.8;robot.rotation.y=tick*.45}
player.visible=!firstPerson;const y=firstPerson?2.25:3.3;const dist=firstPerson?0:6;target.set(player.position.x+Math.sin(yaw)*dist,player.position.y+y+pitch*5,player.position.z+Math.cos(yaw)*dist);camera.position.lerp(target,Math.min(1,dt*12));camera.lookAt(player.position.x-Math.sin(yaw)*12,player.position.y+(firstPerson?2.25:1.5)-pitch*12,player.position.z-Math.cos(yaw)*12);
$('status').textContent=`REACTOR: ${state.reactorOn?'ONLINE':'STANDBY'}\nROBOTS: ${state.robotsBuilt} / 1\nCAMERA: ${firstPerson?'FIRST PERSON':'THIRD PERSON'}`;
const item=nearInteraction();$('prompt').textContent=item?'[E] '+item.title:'EXPLORE FACILITY 01';
renderer.render(scene,camera)}animate();
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
$('loading').remove();