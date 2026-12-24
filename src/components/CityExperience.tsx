'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sky, Stars, Text, RoundedBox, Float, ContactShadows } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowUpRight, Compass, MapPin, Menu, Volume2, VolumeX, X, Keyboard, Info, ChevronRight, Sparkles } from 'lucide-react';

type Place={name:string;type:string;x:number;z:number;color:string;description:string};
const PLACES:Place[]=[
{name:'HITEC CITY HUB',type:'Tech & innovation · HITEC City',x:18,z:18,color:'#8296aa',description:'Explore a Hyderabad-inspired technology and innovation district.'},
{name:'MADHAPUR STUDIOS',type:'Design & creative · Madhapur',x:-18,z:18,color:'#8ca7b6',description:'A creative district for designers, makers and product builders.'},
{name:'GACHIBOWLI COMMONS',type:'Community · Gachibowli',x:18,z:-18,color:'#d8a17b',description:'A gathering space for engineers, students and founders.'},
{name:'CYBER CAFE',type:'Coffee & conversation · HITEC City',x:-18,z:-18,color:'#c4a38c',description:'A friendly cafe-inspired place to discover the community.'},
{name:'KNOWLEDGE PARK',type:'Open space · Hyderabad',x:0,z:-48,color:'#84b68e',description:'Take a walk, unwind and discover upcoming events.'},
{name:'STARTUP GALLERY',type:'Founders & projects · Hyderabad',x:54,z:18,color:'#c7a2a6',description:'A showcase space for local projects and startup ideas.'}
];
const DISTRICTS=[
 {name:'HITEC City',tag:'TECH & INNOVATION',description:'Inspired by Hyderabad’s technology corridor, with offices, startup showcases and community spaces.',x:18,z:18},
 {name:'Madhapur',tag:'CREATIVE & PRODUCT',description:'A district for designers, developers, makers and coffee-fueled conversations.',x:-18,z:18},
 {name:'Gachibowli',tag:'CAMPUS & COMMUNITY',description:'A social district for students, researchers, engineers and founders.',x:18,z:-18}
] as const;
const roads=[-36,0,36];

// Keep navigation geometry in sync with the procedural building layout.
// A small radius around the avatar prevents walking through walls or corners.
const AVATAR_RADIUS = 0.55;
function isWalkable(x:number,z:number):boolean {
 if(Math.abs(x)>103-AVATAR_RADIUS || Math.abs(z)>103-AVATAR_RADIUS) return false;
 if(Math.hypot(x,z)<3.65) return false;
 for(let ix=-2;ix<=2;ix++)for(let iz=-2;iz<=2;iz++){
  if(ix===0&&iz===0)continue;
  const bx=ix*36+18,bz=iz*36+18;
  if(Math.abs(bx)>82||Math.abs(bz)>82)continue;
  const seed=Math.abs(ix*17+iz*29);
  const w=12+(seed%3)*2,d=12+(seed%4);
  if(Math.abs(x-bx)<w/2+AVATAR_RADIUS && Math.abs(z-bz)<d/2+AVATAR_RADIUS)return false;
 }
 return true;
}


// Keep navigation geometry in sync with the procedural building layout.
// A small radius around the avatar prevents walking through walls or corners.
const AVATAR_RADIUS = 0.55;
function isWalkable(x:number,z:number):boolean {
 if(Math.abs(x)>103-AVATAR_RADIUS || Math.abs(z)>103-AVATAR_RADIUS) return false;
 if(Math.hypot(x,z)<3.65) return false;
 for(let ix=-2;ix<=2;ix++)for(let iz=-2;iz<=2;iz++){
  if(ix===0&&iz===0)continue;
  const bx=ix*36+18,bz=iz*36+18;
  if(Math.abs(bx)>82||Math.abs(bz)>82)continue;
  const seed=Math.abs(ix*17+iz*29);
  const w=12+(seed%3)*2,d=12+(seed%4);
  if(Math.abs(x-bx)<w/2+AVATAR_RADIUS && Math.abs(z-bz)<d/2+AVATAR_RADIUS)return false;
 }
 return true;
}
function Building({x,z,w,d,h,color,name}:{x:number;z:number;w:number;d:number;h:number;color:string;name?:string}){
 const floors=Math.max(2,Math.floor(h/3.4));
 const columns=Math.max(2,Math.floor(w/2.6));
 const rows=Array.from({length:floors-1},(_,i)=>i);
 const cols=Array.from({length:columns},(_,i)=>i);
 const commercial=Boolean(name);
 const glass= color==='#8296aa'||color==='#8ca7b6'||color==='#9babb9';
 return <group position={[x,0,z]}>
  <mesh position={[0,h/2,0]} castShadow receiveShadow><boxGeometry args={[w,h,d]}/><meshStandardMaterial color={color} roughness={glass?.36:.88} metalness={glass?.25:.04}/></mesh>
  {/* Architectural corner trims, floor slabs and a deep roof cornice */}
  {[-1,1].map(side=><group key={side}>
    <mesh position={[side*(w/2-.24),h/2,d/2+.08]} castShadow><boxGeometry args={[.48,h,.26]}/><meshStandardMaterial color="#eee6d8" roughness={.85}/></mesh>
    <mesh position={[side*(w/2+.06),h/2,0]}><boxGeometry args={[.16,h,d+.25]}/><meshStandardMaterial color="#4e5c67"/></mesh>
  </group>)}
  {rows.map(i=><group key={i}>
    <mesh position={[0,(i+1)*3.4,d/2+.10]}><boxGeometry args={[w+.3,.16,.35]}/><meshStandardMaterial color="#e7dfd1"/></mesh>
    <mesh position={[0,(i+1)*3.4,-d/2-.10]}><boxGeometry args={[w+.3,.16,.35]}/><meshStandardMaterial color="#e7dfd1"/></mesh>
    {cols.map(k=>{const px=(k-(columns-1)/2)*(w-.9)/columns;const lit=(i*7+k*3)%5===0;return <group key={k}>
      {[-1,1].map(side=><group key={side} position={[px,(i+1)*3.4-1.45,side*(d/2+.09)]}>
        <mesh><boxGeometry args={[(w-.9)/columns*.7,1.85,.10]}/><meshStandardMaterial color={lit?'#ffdf9e':'#547c8e'} metalness={.35} roughness={.18} emissive={lit?'#dca85c':'#152b38'} emissiveIntensity={lit?.38:.12}/></mesh>
        <mesh position={[0,0,side*.08]}><boxGeometry args={[.08,1.9,.08]}/><meshStandardMaterial color="#d5dce0" metalness={.65}/></mesh>
        <mesh position={[0,-1,side*.12]}><boxGeometry args={[(w-.9)/columns*.75,.12,.22]}/><meshStandardMaterial color="#e5e1d7"/></mesh>
      </group>)}
    </group>})}
  </group>)}
  <mesh position={[0,h+.3,0]} castShadow><boxGeometry args={[w+.9,.6,d+.9]}/><meshStandardMaterial color="#354653" roughness={.65}/></mesh>
  <mesh position={[w*.25,h+.85,-d*.15]}><boxGeometry args={[w*.2,.55,d*.25]}/><meshStandardMaterial color="#596873" metalness={.4}/></mesh>
  <mesh position={[0,1.65,d/2+.19]}><boxGeometry args={[commercial?w*.76:3.1,3.05,.25]}/><meshStandardMaterial color={commercial?'#294e5a':'#304954'} metalness={.35} roughness={.3}/></mesh>
  <mesh position={[0,1.65,d/2+.34]}><boxGeometry args={[.12,2.9,.08]}/><meshStandardMaterial color="#c6d9dc"/></mesh>
  <mesh position={[0,.20,d/2+1.25]} receiveShadow><boxGeometry args={[commercial?w*.9:4,.35,2.2]}/><meshStandardMaterial color="#b9b3a8"/></mesh>
  {commercial&&<group>
    <mesh position={[0,3.9,d/2+.45]} castShadow><boxGeometry args={[Math.min(w-.8,15),1.25,1.1]}/><meshStandardMaterial color="#1a3945"/></mesh>
    <Text position={[0,3.9,d/2+1.03]} fontSize={.58} color="#fff0d4" anchorX="center" anchorY="middle" maxWidth={w-2}>{name}</Text>
    <mesh position={[0,3.2,d/2+1.05]}><boxGeometry args={[Math.min(w-.9,14),.10,.15]}/><meshStandardMaterial color="#e9b87a" emissive="#d09b57" emissiveIntensity={.35}/></mesh>
  </group>}
 </group>
}
function Tree({x,z,s=1}:{x:number;z:number;s?:number}){return <group position={[x,0,z]} scale={s}><mesh castShadow position={[0,1.55,0]}><cylinderGeometry args={[.23,.34,3,7]}/><meshStandardMaterial color="#80634e"/></mesh><mesh castShadow position={[0,4.1,0]}><icosahedronGeometry args={[2.1,1]}/><meshStandardMaterial color="#4e876e" roughness={1}/></mesh><mesh castShadow position={[.7,3.7,.3]}><icosahedronGeometry args={[1.4,1]}/><meshStandardMaterial color="#649e7d" roughness={1}/></mesh></group>}
function StreetLamp({x,z}:{x:number;z:number}){return <group position={[x,0,z]}><mesh position={[0,3.4,0]}><cylinderGeometry args={[.07,.12,6.8,8]}/><meshStandardMaterial color="#343b44" metalness={.65}/></mesh><mesh position={[.7,6.75,0]}><boxGeometry args={[1.5,.12,.12]}/><meshStandardMaterial color="#343b44"/></mesh><mesh position={[1.35,6.56,0]}><boxGeometry args={[.55,.15,.55]}/><meshStandardMaterial color="#ffe6b0" emissive="#f7bc71" emissiveIntensity={1.7}/></mesh><pointLight position={[1.35,6.3,0]} intensity={.65} distance={12} color="#ffd7a3"/></group>}
function City(){const blocks=useMemo(()=>{const arr:{x:number;z:number;w:number;d:number;h:number;color:string;name?:string}[]=[];for(let ix=-2;ix<=2;ix++)for(let iz=-2;iz<=2;iz++){if(ix===0&&iz===0)continue;const x=ix*36+18,z=iz*36+18;if(Math.abs(x)>82||Math.abs(z)>82)continue;const special=PLACES.find(p=>Math.abs(p.x-x)<9&&Math.abs(p.z-z)<9);const seed=Math.abs(ix*17+iz*29);arr.push({x,z,w:12+(seed%3)*2,d:12+(seed%4),h:special?13:12+(seed*7)%25,color:special?.color||['#a9b5b7','#d2b9a5','#9babb9','#b5b0a7','#b9a2a0'][seed%5],name:special?.name})}return arr},[]);
return <group><mesh rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[500,500]}/><meshStandardMaterial color="#a9b5a5"/></mesh>
{roads.map((v,i)=><group key={i}><mesh position={[v,.018,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[12,220]}/><meshStandardMaterial color="#454e55"/></mesh><mesh position={[0,.02,v]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[220,12]}/><meshStandardMaterial color="#454e55"/></mesh>{Array.from({length:35},(_,k)=><group key={k}><mesh position={[v,.035,-105+k*6]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[.15,2.4]}/><meshBasicMaterial color="#f0dfbd"/></mesh><mesh position={[-105+k*6,.035,v]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[2.4,.15]}/><meshBasicMaterial color="#f0dfbd"/></mesh></group>)}</group>)}
{blocks.map((b,i)=><Building key={i} {...b}/>)}
{Array.from({length:32},(_,i)=>{const angle=i*2.399,rad=12+Math.sqrt(i)*12;return <Tree key={i} x={Math.cos(angle)*rad} z={Math.sin(angle)*rad} s={.65+(i%4)*.13}/>})}
{Array.from({length:12},(_,i)=><StreetLamp key={i} x={i%2?5:-5} z={-75+i*13}/>)}
<mesh position={[0,.08,0]} rotation={[-Math.PI/2,0,0]} receiveShadow><circleGeometry args={[12,48]}/><meshStandardMaterial color="#b6b5a6"/></mesh><mesh position={[0,.23,0]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[8.8,9.2,48]}/><meshStandardMaterial color="#e3d5b7"/></mesh>
<mesh position={[0,1.1,0]} castShadow><cylinderGeometry args={[2.4,3.1,2.2,12]}/><meshStandardMaterial color="#d9c5a4"/></mesh><mesh position={[0,2.5,0]}><sphereGeometry args={[1.15,16,16]}/><meshStandardMaterial color="#87c7d5" metalness={.2} roughness={.15}/></mesh><pointLight position={[0,4,0]} intensity={2} distance={15} color="#99d9ff"/>
{PLACES.map((p,i)=><Float key={i} speed={1.1} floatIntensity={.3}><group position={[p.x,19,p.z]}><mesh><sphereGeometry args={[.55,12,12]}/><meshBasicMaterial color="#f7c789"/></mesh><Text position={[0,1.5,0]} fontSize={1.2} color="#ffffff" outlineColor="#344054" outlineWidth={.08} anchorX="center">{p.name}</Text></group></Float>)}
</group>}
function Avatar({position,heading}:{position:React.MutableRefObject<THREE.Vector3>;heading:React.MutableRefObject<number>}){
 const root=useRef<THREE.Group>(null);
 const leftArm=useRef<THREE.Group>(null),rightArm=useRef<THREE.Group>(null);
 const leftLeg=useRef<THREE.Group>(null),rightLeg=useRef<THREE.Group>(null);
 const phase=useRef(0);
 useFrame((_,dt)=>{
  if(!root.current)return;
  root.current.position.copy(position.current);
  root.current.rotation.y=heading.current;
  const moving=Boolean((window as any).__techihubMoving);
  phase.current+=Math.min(dt,.05)*(moving?11:2);
  const swing=moving?Math.sin(phase.current)*.56:0;
  if(leftArm.current)leftArm.current.rotation.x=THREE.MathUtils.lerp(leftArm.current.rotation.x,swing,Math.min(1,dt*13));
  if(rightArm.current)rightArm.current.rotation.x=THREE.MathUtils.lerp(rightArm.current.rotation.x,-swing,Math.min(1,dt*13));
  if(leftLeg.current)leftLeg.current.rotation.x=THREE.MathUtils.lerp(leftLeg.current.rotation.x,-swing*.8,Math.min(1,dt*13));
  if(rightLeg.current)rightLeg.current.rotation.x=THREE.MathUtils.lerp(rightLeg.current.rotation.x,swing*.8,Math.min(1,dt*13));
 });
 const skin='#e9b58d',jacket='#eea85d',trousers='#263e59';
 return <group ref={root}>
  <mesh position={[0,.035,0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[.78,24]}/><meshBasicMaterial color="#10212c" transparent opacity={.22} depthWrite={false}/></mesh>
  {/* Character faces forward along local -Z, matching the existing movement controller. */}
  <mesh position={[0,1.56,0]} castShadow><boxGeometry args={[1.08,1.12,.58]}/><meshStandardMaterial color={jacket} roughness={.85}/></mesh>
  <mesh position={[0,1.61,-.305]}><boxGeometry args={[.25,.65,.035]}/><meshStandardMaterial color="#f5e5c9"/></mesh>
  <mesh position={[0,2.55,0]} castShadow><boxGeometry args={[.79,.79,.73]}/><meshStandardMaterial color={skin} roughness={.9}/></mesh>
  <mesh position={[0,2.97,.025]} castShadow><boxGeometry args={[.86,.19,.82]}/><meshStandardMaterial color="#2b2527" roughness={.95}/></mesh>
  <mesh position={[0,2.82,.35]}><boxGeometry args={[.86,.32,.19]}/><meshStandardMaterial color="#2b2527"/></mesh>
  {[-.19,.19].map(x=><group key={x}>
   <mesh position={[x,2.61,-.376]}><boxGeometry args={[.095,.095,.035]}/><meshStandardMaterial color="#302b2c"/></mesh>
   <mesh position={[x,2.67,-.402]}><boxGeometry args={[.13,.035,.03]}/><meshStandardMaterial color="#46312b"/></mesh>
  </group>)}
  <mesh position={[0,2.38,-.38]}><boxGeometry args={[.25,.045,.03]}/><meshStandardMaterial color="#9b5b51"/></mesh>
  {[-1,1].map(side=><group key={side}>
   <group ref={side===-1?leftArm:rightArm} position={[side*.72,2.02,0]}>
    <mesh position={[0,-.35,0]} castShadow><boxGeometry args={[.36,.74,.48]}/><meshStandardMaterial color={jacket}/></mesh>
    <mesh position={[0,-.78,0]} castShadow><boxGeometry args={[.34,.28,.43]}/><meshStandardMaterial color={skin}/></mesh>
   </group>
   <group ref={side===-1?leftLeg:rightLeg} position={[side*.28,1.01,0]}>
    <mesh position={[0,-.36,0]} castShadow><boxGeometry args={[.45,.76,.51]}/><meshStandardMaterial color={trousers}/></mesh>
    <mesh position={[0,-.81,-.09]} castShadow><boxGeometry args={[.47,.21,.71]}/><meshStandardMaterial color="#f3f1eb" roughness={.8}/></mesh>
   </group>
  </group>)}
 </group>;
}
function PlayerController({onPosition}:{onPosition:(x:number,z:number)=>void}){
 const pos=useRef(new THREE.Vector3(0,0,6));
 const heading=useRef(0);
 const keys=useRef(new Set<string>());
 const orbit=useRef({yaw:0,pitch:.34,distance:11});
 const dragging=useRef(false);
 const {camera,gl}=useThree();
 const lastReport=useRef(0);
 useEffect(()=>{
  const canvas=gl.domElement;
  const down=(e:KeyboardEvent)=>{
   if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key)&&!['INPUT','TEXTAREA'].includes((e.target as HTMLElement)?.tagName))e.preventDefault();
   keys.current.add(e.key.toLowerCase());
  };
  const up=(e:KeyboardEvent)=>keys.current.delete(e.key.toLowerCase());
  const blur=()=>{keys.current.clear();dragging.current=false};
  const pointerDown=(e:PointerEvent)=>{if(e.button===0||e.button===2){dragging.current=true;canvas.setPointerCapture(e.pointerId)}};
  const pointerMove=(e:PointerEvent)=>{if(!dragging.current)return;orbit.current.yaw-=e.movementX*.005;orbit.current.pitch=THREE.MathUtils.clamp(orbit.current.pitch+e.movementY*.004,-.15,1.15)};
  const pointerUp=(e:PointerEvent)=>{dragging.current=false;if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId)};
  const wheel=(e:WheelEvent)=>{e.preventDefault();orbit.current.distance=THREE.MathUtils.clamp(orbit.current.distance+e.deltaY*.012,4,22)};
  const context=(e:MouseEvent)=>e.preventDefault();
  window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',blur);
  canvas.addEventListener('pointerdown',pointerDown);canvas.addEventListener('pointermove',pointerMove);
  canvas.addEventListener('pointerup',pointerUp);canvas.addEventListener('pointercancel',pointerUp);
  canvas.addEventListener('wheel',wheel,{passive:false});canvas.addEventListener('contextmenu',context);
  return()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur);
   canvas.removeEventListener('pointerdown',pointerDown);canvas.removeEventListener('pointermove',pointerMove);
   canvas.removeEventListener('pointerup',pointerUp);canvas.removeEventListener('pointercancel',pointerUp);
   canvas.removeEventListener('wheel',wheel);canvas.removeEventListener('contextmenu',context)};
 },[gl]);
 useFrame((_,delta)=>{
  const dt=Math.min(delta,.04);
  let f=0,side=0;
  if(keys.current.has('w')||keys.current.has('arrowup'))f++;
  if(keys.current.has('s')||keys.current.has('arrowdown'))f--;
  if(keys.current.has('a')||keys.current.has('arrowleft'))side--;
  if(keys.current.has('d')||keys.current.has('arrowright'))side++;
  const moving=Boolean(f||side);
  (window as any).__techihubMoving=moving;
  if(moving){
   const desired=orbit.current.yaw+Math.atan2(side,f);
   let diff=((desired-heading.current+Math.PI*3)%(Math.PI*2))-Math.PI;
   heading.current+=diff*Math.min(1,dt*11);
   const speed=keys.current.has('shift')?11:6.5;
   const norm=Math.hypot(f,side);
   const dx=Math.sin(desired)*speed*dt/norm,dz=-Math.cos(desired)*speed*dt/norm;
   const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.16));
   for(let i=0;i<steps;i++){
    const nx=pos.current.x+dx/steps,nz=pos.current.z+dz/steps;
    if(isWalkable(nx,pos.current.z))pos.current.x=nx;
    if(isWalkable(pos.current.x,nz))pos.current.z=nz;
   }
  }
  const {yaw,pitch,distance}=orbit.current;
  const horizontal=Math.cos(pitch)*distance;
  const target=new THREE.Vector3(pos.current.x+Math.sin(yaw)*horizontal,2.1+Math.sin(pitch)*distance,pos.current.z+Math.cos(yaw)*horizontal);
  camera.position.lerp(target,1-Math.exp(-dt*8));
  camera.lookAt(pos.current.x,1.75,pos.current.z);
  if(performance.now()-lastReport.current>220){onPosition(pos.current.x,pos.current.z);lastReport.current=performance.now()}
 });
 return <Avatar position={pos} heading={heading}/>;
}
function World({onPosition,night}:{onPosition:(x:number,z:number)=>void;night:boolean}){return <Canvas shadows dpr={[1,1.7]} camera={{position:[0,10,20],fov:57,near:.1,far:450}} gl={{antialias:true}}><color attach="background" args={[night?'#182437':'#c3d7dc']}/><fog attach="fog" args={[night?'#182437':'#c3d7dc',90,240]}/><ambientLight intensity={night?.45:1.35}/><hemisphereLight args={['#dceaf3','#6e756e',night?.5:1.6]}/><directionalLight castShadow position={[40,75,30]} intensity={night?1.1:2.5} shadow-mapSize={[2048,2048]} shadow-camera-left={-110} shadow-camera-right={110} shadow-camera-top={110} shadow-camera-bottom={-110}/><Sky sunPosition={night?[-15,-5,-15]:[70,30,10]} turbidity={6}/>{night&&<Stars radius={150} depth={40} count={1000} factor={3}/>}<City/><PlayerController onPosition={onPosition}/></Canvas>}
export default function CityExperience(){const [entered,setEntered]=useState(false);const [night,setNight]=useState(false);const [help,setHelp]=useState(false);const [places,setPlaces]=useState(false);const [position,setPosition]=useState({x:0,z:6});const [muted,setMuted]=useState(true);const [discover,setDiscover]=useState(false);const [query,setQuery]=useState('');const nearest=useMemo(()=>PLACES.map(p=>({...p,distance:Math.hypot(position.x-p.x,position.z-p.z)})).sort((a,b)=>a.distance-b.distance)[0],[position]);return <main className="experience"><div className="world"><World onPosition={(x,z)=>setPosition({x,z})} night={night}/></div><div className="world-shade"/><header className="topbar"><a className="logo" href="/"><span className="logo-mark">t<span>.</span></span><span>techi<span className="logo-accent">hub</span><small>THE CITY IS YOURS</small></span></a><nav className="desktop-nav"><span className="nav-current">Explore city</span><button onClick={()=>setPlaces(true)}>Districts</button><button onClick={()=>setDiscover(true)}>Find people</button><button onClick={()=>setHelp(true)}>How to play</button></nav><div className="top-actions"><span className="live-pill"><i/> HYDERABAD PREVIEW <b>V 0.2</b></span><button className="icon-btn" aria-label="Toggle day and night" onClick={()=>setNight(v=>!v)}>{night?'☀':'☾'}</button><button className="icon-btn" aria-label="Open help" onClick={()=>setHelp(true)}><Menu size={19}/></button></div></header><aside className="left-rail"><div className="vertical-label">WELCOME TO TECHIHUB HYDERABAD</div><span className="rail-line"/><div className="rail-index">01 / 04</div></aside><div className="right-rail"><button onClick={()=>setPlaces(true)}><Compass size={19}/><span>EXPLORE</span></button><button onClick={()=>setDiscover(true)}><Info size={19}/><span>PEOPLE</span></button><button onClick={()=>setHelp(true)}><Keyboard size={19}/><span>CONTROLS</span></button><button onClick={()=>setMuted(v=>!v)} title="Audio is not yet implemented">{muted?<VolumeX size={19}/>:<Volume2 size={19}/>}<span>AUDIO</span></button></div>{!entered?<section className="hero"><div className="hero-eyebrow"><span/> HYDERABAD · PROFESSIONAL VIRTUAL CITY</div><h1>MEET YOUR<br/><em>NEXT IDEA.</em></h1><p>Walk through a Hyderabad-inspired virtual city. Explore HITEC City, Madhapur and Gachibowli — built for people who create, design and innovate.</p><div className="hero-buttons"><button className="enter-btn" onClick={()=>setEntered(true)}>ENTER THE CITY <ArrowUpRight size={19}/></button><button className="ghost-btn" onClick={()=>setHelp(true)}>DISCOVER MORE <ChevronRight size={17}/></button></div><div className="hero-bottom"><span><span className="diamond">✦</span> A WORLD BEYOND THE SCREEN</span><span>HYDERABAD INSPIRED · BUILT TO CONNECT</span></div></section>:<><div className="play-banner"><span className="pulse"/> YOU'RE EXPLORING <strong>HYDERABAD CITY</strong></div><div className="location-card"><div className="location-icon"><MapPin size={19}/></div><div><small>NEARBY DESTINATION</small><strong>{nearest.name}</strong><span>{Math.round(nearest.distance)} METERS AWAY</span></div><button onClick={()=>setPlaces(true)}><ArrowUpRight size={18}/></button></div><div className="control-hint"><span>W</span><div><span>A</span><span>S</span><span>D</span></div><p>MOVE · SHIFT TO RUN<br/>DRAG TO LOOK · SCROLL TO ZOOM</p></div><button className="exit-preview" onClick={()=>setEntered(false)}>EXIT PREVIEW</button></>}
<div className="bottom-strip"><div className="bottom-left"><span className="tiny-square"/> WORLD 001 <span className="divider-dot">/</span> HYDERABAD TECH CORRIDOR</div><div className="bottom-right">IMAGINE MORE. EXPLORE FURTHER. <ArrowUpRight size={15}/></div></div>
{(help||places||discover)&&<div className="modal-backdrop" onClick={()=>{setHelp(false);setPlaces(false);setDiscover(false)}}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>{setHelp(false);setPlaces(false);setDiscover(false)}}><X size={22}/></button>{discover?<><span className="modal-eyebrow">PROFESSIONAL DISCOVERY</span><h2>Find your<br/><em>people.</em></h2><p>Techihub is being built for engineers, founders, designers and students across Hyderabad. Searchable member profiles will appear here once secure signup and profile publishing are available.</p><label htmlFor="people-search" className="modal-eyebrow">EXPLORE INTERESTS</label><input id="people-search" className="people-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try engineering, design, startups..." /><div className="discovery-empty"><strong>No public member profiles yet</strong><span>{query ? `No published profiles for “${query}”.` : "This is a preview. We won’t invent users or show private profiles."}</span></div><div className="district-list">{DISTRICTS.map(d=><div className="district-card" key={d.name}><strong>{d.name}</strong><small>{d.tag}</small><p>{d.description}</p></div>)}</div></>:help?<><span className="modal-eyebrow">YOUR JOURNEY STARTS HERE</span><h2>Make the city<br/><em>your own.</em></h2><p>Explore Techihub using your keyboard. Walk the streets, discover unique districts, and experience the first chapter of our virtual world.</p><div className="instruction"><span>W A S D</span><div><strong>Move around</strong><small>Walk in any direction</small></div></div><div className="instruction"><span>MOUSE</span><div><strong>Orbit and zoom camera</strong><small>Drag to look around; scroll to zoom</small></div></div><div className="instruction"><span>SHIFT</span><div><strong>Run faster</strong><small>Hold Shift while moving</small></div></div><div className="instruction"><span>☾ / ☀</span><div><strong>Change atmosphere</strong><small>Switch between day and night</small></div></div><button className="modal-cta" onClick={()=>{setHelp(false);setEntered(true)}}>LET'S EXPLORE <ArrowUpRight size={17}/></button></>:<><span className="modal-eyebrow">YOUR CITY GUIDE</span><h2>Places worth<br/><em>discovering.</em></h2><p>Explore six Hyderabad-inspired destinations. These are stylized spaces, not exact street-level reconstructions.</p><div className="place-list">{PLACES.map((p,i)=><div className="place-row" key={p.name}><span>{String(i+1).padStart(2,'0')}</span><div><strong>{p.name}</strong><small>{p.type} · {p.description}</small></div><MapPin size={17}/></div>)}</div></>}</div></div>}</main>}
