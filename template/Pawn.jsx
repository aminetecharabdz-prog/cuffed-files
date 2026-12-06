import React from 'react';
import {AbsoluteFill,OffthreadVideo,Audio,Sequence,Loop,staticFile,useCurrentFrame,interpolate,Easing} from 'remotion';
import {geoAlbersUsa,geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import usTopo from 'us-atlas/states-10m.json';
import D from './pawn1.json';

/* ===== RAID STYLE v2 (style 9 · Anton) — template for every case video ===== */
const F=30,cl={extrapolateLeft:'clamp',extrapolateRight:'clamp'};
const OR='#FF6A00',YE='#FFD400',RED='#FF2D2D',BLUE='#9AE6FF',GREY='#C9C9C9',GREEN='#3DDC84';
const CG='linear-gradient(180deg,#1f1f1f,#0e0e0e)',SH='0 16px 44px rgba(0,0,0,.7)';
const B='barlow-condensed',A='Anton';
const FIXW={fry:'pry',frameworks:'marks',prime:'pry'};
const W=D.w.map(w=>{const k=w[2].replace(/[.,?!]/g,'').toLowerCase();return FIXW[k]?[w[0],w[1],w[2].replace(new RegExp(k,'i'),FIXW[k]),w[3]]:w;});
const {cuts:CUTS,dur:VD,m:M}=D;
const HOOK=CUTS[3];
export const PAWN_FR=Math.round((VD+5)*F);
const pop=(t,a)=>t<a?0:interpolate(t-a,[0,0.14,0.28],[0,1.12,1],cl);
const vis=(t,a,b,f=0.25)=>t<a||t>b?0:Math.min(interpolate(t,[a,a+f],[0,1],cl),interpolate(t,[b-f,b],[1,0],cl));
const slam=(t,a)=>t<a?0:interpolate(t-a,[0,0.12,0.22],[2.2,0.92,1],cl);

/* ----- case data (per video) ----- */
const CASE={no:'01',title:'THE PAWN SHOP BURGLAR',place:'PALM BEACH, FL',time:'5:32 AM',crime:'BURGLARY',name:'DOMINIC',lonlat:[-80.1,26.7]};
const CLUES=[[M.domestic,'PRIOR ARREST','DOMESTIC ASSAULT','🚔'],[M.pipe,'CRACK PIPE','FOUND BY THE WINDOW','💊'],[M.blood,'BLOOD','ALL OVER HIS SHIRT','🩸'],[M.glass,'WITNESS','SAW HIM BREAK GLASS','👁️'],[M.tools,'PRY TOOL','HIDDEN UNDER THE SEAT','🔧'],[M.particles,'GLASS ON TOOL','SAME YELLOW TINT','🔬']];
// video lifts up → big panel appears under it
const LIFTS=[[M.call+3.2,M.pawn+1.6,'map'],[M.domestic-0.1,M.domestic+4.6,'clue0'],[M.pipe,M.pipe+4.6,'clue1'],[M.blood,M.blood+4.4,'clue2'],[M.tools,M.tools+4.8,'clue4'],[M.particles,M.particles+5,'clue5']];
const STATUS=[[0,'ON SCENE','#444','#fff'],[M.hands,'DETAINED',OR,'#000'],[M.judge+9,'UNDER ARREST',RED,'#fff']];

/* ----- US map ----- */
const states=feature(usTopo,usTopo.objects.states).features.filter(f=>!['02','15','72','78','60','66','69'].includes(f.id));
const usProj=geoAlbersUsa().fitExtent([[40,40],[1000,600]],{type:'FeatureCollection',features:states});const usPath=geoPath(usProj);
const ST=states.map(f=>({id:f.id,d:usPath(f)}));const PIN=usProj(CASE.lonlat);
const flC=usPath.centroid(states.find(f=>f.id==='12'));

/* ----- subtitles ----- */
const SPK={c:['#fff','OFFICER'],s:[OR,'SUSPECT'],w:[BLUE,'WITNESS'],n:[GREY,'NARRATOR']};
const groups=(()=>{const g=[];let cur=[];W.forEach((w,i)=>{cur.push(w);const nx=W[i+1];const gap=nx?nx[0]-w[1]:9;if(cur.length>=3||gap>0.4||!nx||nx[3]!==w[3]||/[.,?!…]$/.test(w[2])){g.push(cur);cur=[]}});return g;})();
const Subs=({t,y})=>{const g=groups.find(g=>t>=g[0][0]-0.05&&t<g[g.length-1][1]+0.3);if(!g)return null;const sp=SPK[g[0][3]];const k=pop(t,g[0][0]-0.05);
 return <div style={{position:'absolute',top:y,left:20,right:20,display:'flex',flexDirection:'column',alignItems:'center',gap:4,transform:`scale(${0.9+0.1*Math.min(k,1)})`}}>
  <div style={{fontFamily:A,fontSize:30,letterSpacing:3,color:'#000',background:sp[0],padding:'0 14px',borderRadius:8}}>{sp[1]}</div>
  <div style={{whiteSpace:'nowrap'}}>{g.map((w,i)=>{const on=t>=w[0]&&t<(g[i+1]?g[i+1][0]:w[1]+0.3);return <span key={i} style={{display:'inline-block',margin:'0 10px',fontFamily:A,fontSize:86,textTransform:'uppercase',color:on?YE:'#fff',WebkitTextStroke:'9px #000',paintOrder:'stroke fill',transform:on?'scale(1.1) rotate(-2deg)':'none'}}>{w[2].replace(/[.,]$/,'')}</span>})}</div></div>;};

/* ----- parts ----- */
const Pill=({children,bg,c='#fff',bd})=><span style={{background:bg||CG,color:c,fontFamily:A,fontSize:46,padding:'6px 26px',borderRadius:40,border:`3px solid ${bd||'rgba(255,255,255,.14)'}`,whiteSpace:'nowrap',boxShadow:SH}}>{children}</span>;
const Slot=({t,a,b,children,top=300})=>{const v=vis(t,a,b);if(!v)return null;return <div style={{position:'absolute',top,left:44,right:44,display:'flex',justifyContent:'center',opacity:v,transform:`translateY(${(1-pop(t,a))*30}px)`}}>{children}</div>;};
const Wave=({t})=><svg width="200" height="60">{[...Array(17)].map((_,i)=>{const v=8+Math.abs(Math.sin(t*14+i*1.3))*48;return <rect key={i} x={i*11.8} y={(60-v)/2} width="7" height={v} rx="3" fill={YE}/>})}</svg>;
const Radio=({t,a,b,who,msg})=><Slot t={t} a={a} b={b}><div style={{display:'flex',alignItems:'center',gap:20,background:CG,border:'2px solid rgba(255,255,255,.12)',borderRadius:30,padding:'14px 22px',width:'100%',boxShadow:SH}}>
 <div style={{width:100,height:100,borderRadius:24,background:OR,display:'flex',alignItems:'center',justifyContent:'center',fontSize:58}}>📻</div><div style={{flex:1,minWidth:0}}><div style={{fontFamily:A,fontSize:34,color:OR,letterSpacing:3,display:'flex',alignItems:'center',gap:10}}><span style={{width:16,height:16,borderRadius:8,background:RED,opacity:Math.sin(t*7)>0?1:.25}}/>{who} · LIVE</div><div style={{fontFamily:A,fontSize:52,color:'#fff',lineHeight:1.08}}>{msg.slice(0,Math.floor(interpolate(t,[a,a+1.1],[0,msg.length],cl)))}</div></div><Wave t={t}/></div></Slot>;
const Stamp=({t,a,txt,col=OR,d=1.3,y})=>{if(t<a||t>a+d)return null;const k=interpolate(t,[a,a+0.16],[2.4,1],{...cl,easing:Easing.out(Easing.cubic)});return <div style={{position:'absolute',top:y+30,right:60,fontFamily:A,fontSize:92,color:col,border:`10px solid ${col}`,padding:'0 24px',transform:`scale(${k}) rotate(8deg)`,transformOrigin:'right top',opacity:interpolate(t,[a,a+0.08,a+d-0.2,a+d],[0,1,1,0],cl),background:'#000a',letterSpacing:3}}>{txt}</div>;};

/* ----- in-video corner FX (top-left, away from faces) ----- */
const Corner=({t,a,d=3,ic,txt,col=YE})=>{if(t<a||t>a+d)return null;const k=pop(t,a);const o=interpolate(t,[a+d-0.25,a+d],[1,0],cl);return <div style={{position:'absolute',top:22,left:22,display:'flex',alignItems:'center',gap:12,background:'#000c',border:`3px solid ${col}`,borderRadius:22,padding:'8px 18px 8px 10px',transform:`scale(${k})`,transformOrigin:'left top',opacity:o}}><span style={{fontSize:64,display:'inline-block'}}>{ic}</span><span style={{fontFamily:A,fontSize:44,color:col}}>{txt}</span></div>;};
const Drips=({t,a,d=2.8})=>{if(t<a||t>a+d)return null;const lt=t-a;return <svg width="1032" height="580" style={{position:'absolute',inset:0}}>{[...Array(9)].map((_,i)=>{const x=60+i*112+(i%2)*30;const h=Math.min(1,lt*1.4-i*0.06)*(60+(i*37)%90);return h>0?<g key={i}><rect x={x-6} y={0} width="12" height={h} fill="#b3001b" opacity=".9"/><circle cx={x} cy={h} r="11" fill="#b3001b"/></g>:null})}</svg>;};
const Crack=({t,a,d=2.6})=>{if(t<a||t>a+d)return null;const k=interpolate(t,[a,a+0.15],[0,1],cl);const o=interpolate(t,[a+d-0.3,a+d],[1,0],cl);const L=[[0,0,180,60],[180,60,260,20],[180,60,240,170],[240,170,330,190],[240,170,200,260],[0,0,90,150],[90,150,40,240],[0,0,120,-10]];
 return <svg width="1032" height="580" style={{position:'absolute',inset:0,opacity:o}}><g transform="translate(1032,580) rotate(180)">{L.map(([x1,y1,x2,y2],i)=><line key={i} x1={x1} y1={y1} x2={x1+(x2-x1)*k} y2={y1+(y2-y1)*k} stroke="#fff" strokeWidth="4" opacity=".85"/>)}</g></svg>;};
const Sweat=({t,a,d=2.6})=>{if(t<a||t>a+d)return null;const lt=t-a;return <>{[...Array(8)].map((_,i)=>{const y=((lt*260+i*70)%520);return <div key={i} style={{position:'absolute',top:y,left:i%2?30:960,fontSize:48,opacity:.9}}>💧</div>})}</>;};

/* ----- big panels shown under a lifted video ----- */
const MapPanel=({t,a})=>{const lt=t-a;const z=interpolate(lt,[0.3,2.2],[1,3.2],{...cl,easing:Easing.inOut(Easing.cubic)});const fx=interpolate(lt,[0.3,2.2],[520,flC[0]],cl),fy=interpolate(lt,[0.3,2.2],[320,flC[1]],cl);
 return <div style={{position:'relative',width:1000,height:640,borderRadius:36,overflow:'hidden',background:'#0c0c0c',border:`4px solid ${OR}`,boxShadow:SH}}>
  <svg width="1000" height="640"><g transform={`translate(${500-fx*z},${320-fy*z}) scale(${z})`}>{ST.map(s=><path key={s.id} d={s.d} fill={s.id==='12'?OR:'#262626'} stroke="#3a3a3a" strokeWidth={1.2/z}/>)}
   {lt>2.2&&<><circle cx={PIN[0]} cy={PIN[1]} r={(14+10*Math.abs(Math.sin(t*5)))/z} fill="none" stroke={YE} strokeWidth={4/z}/><circle cx={PIN[0]} cy={PIN[1]} r={7/z} fill={RED} stroke="#fff" strokeWidth={2/z}/></>}</g></svg>
  <div style={{position:'absolute',left:30,bottom:26,opacity:pop(t,a+2.3)}}><div style={{fontFamily:A,fontSize:34,color:OR,letterSpacing:4}}>📍 CRIME SCENE</div><div style={{fontFamily:A,fontSize:72,color:'#fff',lineHeight:1}}>{CASE.place}</div><div style={{fontFamily:A,fontSize:44,color:YE}}>{CASE.time} · {CASE.crime} IN PROGRESS</div></div></div>;};
const CluePanel=({t,a,i})=>{const [,l,d,ic]=CLUES[i];return <div style={{width:1000,borderRadius:36,background:CG,border:`5px solid ${YE}`,boxShadow:`0 0 60px rgba(255,212,0,.35),${SH}`,padding:'34px 40px',display:'flex',alignItems:'center',gap:36,transform:`scale(${slam(t,a+0.2)})`}}>
  <div style={{width:200,height:200,borderRadius:40,background:'#000',border:`4px solid ${OR}`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:120}}>{ic}</div>
  <div style={{minWidth:0}}><div style={{fontFamily:A,fontSize:44,color:OR,letterSpacing:4}}>🕵️ CLUE #{i+1} FOUND</div><div style={{fontFamily:A,fontSize:100,color:'#fff',lineHeight:1}}>{l}</div><div style={{fontFamily:A,fontSize:46,color:YE,marginTop:6}}>{d}</div>
   <div style={{marginTop:14,display:'flex',gap:10}}>{CLUES.map((c,j)=><div key={j} style={{width:58,height:14,borderRadius:7,background:j<=i?YE:'#333'}}/>)}</div></div></div>;};

/* ----- top zone ----- */
const Top=({t,show})=>{if(t<HOOK){const s1=t<CUTS[2];
  return <div style={{position:'absolute',top:70,left:30,right:30,textAlign:'center'}}>
   <div style={{fontFamily:A,fontSize:84,color:'#fff',lineHeight:1,transform:`scale(${slam(t,s1?0.05:CUTS[2])})`}}>{s1?'THE WITNESS SAW HIM':'BUT HE SAYS HE WAS'}</div>
   <div style={{display:'inline-block',marginTop:18,fontFamily:A,fontSize:150,lineHeight:1,color:'#000',background:s1?YE:OR,padding:'0 34px',transform:`scale(${slam(t,s1?0.9:CUTS[2]+0.5)}) rotate(-3deg) translateX(${Math.sin(t*40)*interpolate(t%3.15,[0,0.3],[8,0],cl)}px)`,boxShadow:'0 12px 0 #000'}}>{s1?'BREAK IN':'PROTECTING IT'}</div></div>;}
 const lift=!show;const o=lift?0:1;
 return <div>
  <div style={{position:'absolute',top:46,left:40,right:40,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
   <div style={{fontFamily:A,fontSize:40,color:'#000',background:YE,padding:'8px 20px',borderRadius:16,transform:'rotate(-4deg)',boxShadow:SH,textAlign:'center',lineHeight:1}}>CASE<br/><span style={{fontSize:64}}>#{CASE.no}</span></div>
   <div style={{textAlign:'center'}}><div style={{fontFamily:A,fontSize:126,color:YE,lineHeight:.95,textShadow:'0 8px 0 #000',transform:`scale(${slam(t,HOOK)*(1+0.03*Math.sin(t*3))})`}}>WANTED</div></div>
   <div style={{fontFamily:A,fontSize:40,color:'#fff',background:CG,border:`3px solid ${OR}`,padding:'8px 18px',borderRadius:16,transform:'rotate(4deg)',boxShadow:SH,textAlign:'center',lineHeight:1}}>⏰<br/><span style={{fontSize:52,color:OR}}>{CASE.time}</span></div></div>
  {!vis(t,M.sense,M.saving+2.6)&&<div style={{opacity:o,position:'absolute',top:200,left:0,right:0,textAlign:'center',fontFamily:A,fontSize:66,color:'#fff',textShadow:'0 4px 14px #000'}}>{CASE.title}</div>}
 </div>;};
const TopInfo=({t,show})=>{if(t<HOOK||!show)return null;const poll=vis(t,M.sense,M.saving+2.6);
 const SL=[[HOOK+0.2,M.call+3.1],[M.hands-0.2,M.hands+6],[M.witness-3.2,M.witness],[M.called,M.called+5.5],[M.customer,M.customer+7],[M.tools+5,M.tools+11],[M.judge-1,M.judge+8]];const busy=SL.some(([a,b])=>t>=a-0.3&&t<=b+0.3);
 return <>
  {!poll&&!busy&&<div style={{position:'absolute',top:296,left:30,right:30,display:'flex',gap:16,justifyContent:'center',opacity:pop(t,HOOK+0.3)}}><Pill bd={OR}>📍 {CASE.place}</Pill><Pill bg={OR} c="#000">🚨 {CASE.crime}</Pill></div>}
  <Radio t={t} a={HOOK+0.2} b={M.call+3.1} who="DISPATCH" msg="911 CALL · PAWN SHOP WINDOW SMASHED"/>
  <Radio t={t} a={M.hands-0.2} b={M.hands+6} who="UNIT 13" msg="SUSPECT DETAINED · CHECKING STORY"/>
  {poll>0&&<div style={{position:'absolute',top:205,left:30,right:30,opacity:poll,display:'flex',flexDirection:'column',alignItems:'center',gap:16,transform:`scale(${pop(t,M.sense)})`}}>
   <div style={{fontFamily:A,fontSize:84,color:'#fff',lineHeight:1,textShadow:'0 6px 0 #000'}}>IS HE <span style={{color:YE}}>LYING?</span> 👇</div>
   <div style={{display:'flex',gap:22,width:'100%'}}>{[['A','YES, HE DID IT',OR],['B','NO, HE\'S HONEST',BLUE]].map(([k,l,c],i)=><div key={k} style={{flex:1,background:CG,border:`5px solid ${c}`,borderRadius:26,padding:'12px 18px',display:'flex',alignItems:'center',gap:16,boxShadow:SH,transform:`scale(${1+0.04*Math.sin(t*6+i*3)})`}}><span style={{fontFamily:A,fontSize:76,color:'#000',background:c,borderRadius:16,padding:'0 22px'}}>{k}</span><span style={{fontFamily:A,fontSize:46,color:'#fff',lineHeight:1}}>{l}</span></div>)}</div>
   <div style={{fontFamily:A,fontSize:40,color:YE}}>COMMENT A OR B 💬</div></div>}
  {t>=M.witness-3.2&&t<M.witness&&(()=>{const lt=t-(M.witness-3.2);return <Slot t={t} a={M.witness-3.2} b={M.witness}><div style={{display:'flex',alignItems:'center',gap:30}}><div style={{fontFamily:A,fontSize:62,color:'#fff',textAlign:'right',lineHeight:1.05}}>THE WITNESS<br/><span style={{color:YE}}>IS ABOUT TO TALK</span></div><div style={{fontFamily:A,fontSize:180,color:OR,WebkitTextStroke:'6px #000',transform:`scale(${interpolate(lt%1.07,[0,0.15],[1.5,1],cl)})`}}>{Math.max(3-Math.floor(lt/1.07),1)}</div></div></Slot>})()}
  <Radio t={t} a={M.called} b={M.called+5.5} who="UNIT 13" msg="WITNESS ON SCENE · HE SAW IT"/>
  <Slot t={t} a={M.customer} b={M.customer+7}><div style={{background:CG,border:`4px solid ${YE}`,borderRadius:30,padding:'16px 28px',width:'100%',boxShadow:SH,display:'flex',gap:24,alignItems:'center'}}><div style={{fontSize:76}}>⚖️</div><div><div style={{fontFamily:A,fontSize:36,color:YE,letterSpacing:3}}>FLORIDA LAW</div><div style={{fontFamily:A,fontSize:50,color:'#fff',lineHeight:1.1}}>BURGLARY OF A BUSINESS = FELONY</div><div style={{fontFamily:A,fontSize:60,color:OR}}>UP TO 5 YEARS</div></div></div></Slot>
  <Radio t={t} a={M.tools+5} b={M.tools+11} who="UNIT 13" msg="TOOLS FOUND IN HIS RENTAL CAR"/>
  <Slot t={t} a={M.judge-1} b={M.judge+8}><div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:10}}><div style={{fontFamily:A,fontSize:74,color:'#fff',lineHeight:1,textShadow:'0 6px 0 #000'}}>HOW MANY <span style={{color:YE}}>YEARS?</span> 👇</div><div style={{display:'flex',gap:16}}>{['0','1','3','5'].map((n,i)=><div key={n} style={{fontFamily:A,fontSize:64,color:'#000',background:i===3?OR:YE,borderRadius:18,padding:'0 30px',transform:`scale(${pop(t,M.judge-0.8+i*0.15)})`}}>{n}</div>)}</div></div></Slot>
 </>;};

/* ----- bottom zone ----- */
const Bottom=({t,show,hook})=>{
 if(hook)return <div style={{position:'absolute',top:1250,left:44,right:44,display:'flex',flexDirection:'column',alignItems:'center',gap:18,opacity:pop(t,1.2)}}>
  <div style={{fontFamily:A,fontSize:74,color:'#fff',textAlign:'center',lineHeight:1.05,textShadow:'0 6px 0 #000'}}>🕵️ CAN YOU SPOT<br/><span style={{color:YE}}>ALL 6 CLUES?</span></div>
  <div style={{display:'flex',gap:14}}>{CLUES.map((c,j)=><div key={j} style={{width:96,height:96,borderRadius:20,background:CG,border:'3px solid #333',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:A,fontSize:52,color:'#555',transform:`scale(${pop(t,1.6+j*0.12)})`}}>?</div>)}</div></div>;
 const o=show?1:0;const found=CLUES.filter(c=>t>=c[0]).length;const st=STATUS.filter(s=>t>=s[0]).pop();
 return <div style={{position:'absolute',top:1238,left:40,right:140,display:'flex',flexDirection:'column',gap:16,opacity:o,transform:`translateY(${(1-o)*60}px)`}}>
  <div style={{background:CG,boxShadow:SH,border:`4px solid ${OR}`,borderRadius:26,padding:'14px 22px',display:'flex',gap:20,alignItems:'center'}}>
   <div style={{width:110,height:110,borderRadius:22,overflow:'hidden',border:`3px solid ${OR}`,flexShrink:0}}><img src={staticFile('th_m.jpg')} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'50% 30%',transform:'scale(2.2)',transformOrigin:'52% 32%'}}/></div>
   <div style={{flex:1,minWidth:0}}><div style={{fontFamily:A,fontSize:30,color:OR,letterSpacing:4}}>SUSPECT</div><div style={{fontFamily:A,fontSize:66,color:'#fff',lineHeight:1}}>{CASE.name}</div></div>
   <div style={{display:'flex',flexDirection:'column',gap:8,alignItems:'flex-end'}}><span style={{fontFamily:A,fontSize:38,background:st[2],color:st[3],padding:'2px 18px',borderRadius:12,transform:`scale(${st[0]?pop(t,st[0]):1})`}}>{st[1]}</span><span style={{fontFamily:A,fontSize:34,color:'#fff',background:'#333',padding:'2px 16px',borderRadius:12}}>{CASE.crime}?</span></div></div>
  <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}><span style={{fontFamily:A,fontSize:46,color:'#fff'}}>🕵️ CLUES FOUND</span><span style={{fontFamily:A,fontSize:60,color:YE,transform:`scale(${found?pop(t,CLUES[found-1][0]):1})`}}>{found}/6</span></div>
  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:14}}>{CLUES.map(([a,l,,ic],i)=>{const on=t>=a;return <div key={i} style={{background:on?CG:'#101010',border:`4px solid ${on?YE:'#2a2a2a'}`,borderRadius:22,padding:'10px 8px',display:'flex',flexDirection:'column',alignItems:'center',gap:2,transform:`scale(${on?pop(t,a):1})`,minWidth:0}}>
    <div style={{fontSize:52,opacity:on?1:.3,lineHeight:1.1}}>{on?ic:'❓'}</div><div style={{fontFamily:A,fontSize:36,color:on?'#fff':'#3a3a3a',whiteSpace:'nowrap'}}>{on?l:'???'}</div></div>})}</div>
 </div>;};


/* ----- generated background: dark ops room with police light ambience ----- */
const GenBG=({t})=>{const orb=(cx,cy,r,c,o,sp,ph)=>{const x=cx+Math.sin(t*sp+ph)*140,y=cy+Math.cos(t*sp*0.8+ph)*120;return <div style={{position:'absolute',left:x-r,top:y-r,width:r*2,height:r*2,borderRadius:'50%',background:`radial-gradient(circle,${c} 0%,transparent 70%)`,opacity:o}}/>};
 const sweep=((t%8)/8)*2600-800;
 return <AbsoluteFill style={{background:'linear-gradient(180deg,#123080 0%,#0b1d52 40%,#081538 70%,#050c24 100%)',overflow:'hidden'}}>
  {orb(200,300,520,'#3d6bff',0.55,0.25,0)}{orb(900,1100,600,'#2a4dd8',0.5,0.2,2)}{orb(300,1600,500,'#5a2bd6',0.35,0.22,4)}{orb(950,250,380,'#ff2a3d',0.16,0.3,1)}{orb(120,1150,360,'#ff2a3d',0.10,0.28,3)}
  <svg width="1080" height="1920" style={{position:'absolute',inset:0,opacity:.10}}><defs><pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="2" fill="#bcd0ff"/></pattern></defs><rect width="1080" height="1920" fill="url(#dots)"/></svg>
  <div style={{position:'absolute',top:-400,left:sweep,width:260,height:2800,transform:'rotate(18deg)',background:'linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent)'}}/>
  {[...Array(22)].map((_,i)=>{const sp=10+((i*37)%18);const x=(i*173)%1080;const y=1920-((t*sp+i*211)%2000);const s=2+(i%3);return <div key={i} style={{position:'absolute',left:x+Math.sin(t*0.6+i)*20,top:y,width:s,height:s,borderRadius:s,background:'#d6e2ff',opacity:.4}}/>})}
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 50%,transparent 50%,rgba(0,0,10,.55) 100%)'}}/>
 </AbsoluteFill>;};

/* ----- main ----- */
const HITS=[0,CUTS[1],CUTS[2],M.hands,M.pipe,M.blood,M.glass,M.match,M.judge];
export const BgOnly=()=>{const f=useCurrentFrame();return <GenBG t={f/F}/>};
export const Pawn=({bg='gen'})=>{const f=useCurrentFrame();const t=f/F;const end=t>=VD;
 const flash=CUTS.slice(1).reduce((m,c)=>Math.max(m,interpolate(t,[c,c+0.14],[0.5,0],cl)),0);
 const hit=HITS.reduce((m,h)=>Math.max(m,interpolate(t,[h,h+0.3],[1,0],cl)),0);
 const L=LIFTS.find(([a,b])=>t>=a-0.5&&t<=b+0.5);const lk=L?Math.min(interpolate(t,[L[0]-0.5,L[0]],[0,1],{...cl,easing:Easing.inOut(Easing.cubic)}),interpolate(t,[L[1],L[1]+0.5],[1,0],{...cl,easing:Easing.inOut(Easing.cubic)})):0;
 const VT=600-300*lk;const show=lk<0.05;
 const sx=0;
 return <AbsoluteFill style={{background:'#06080d'}}>
  <style>{`@font-face{font-family:Anton;src:url(${staticFile('anton.woff2')})}@font-face{font-family:'${B}';src:url(${staticFile('f/'+B+'.woff2')})}`}</style>
  <Loop durationInFrames={1200}><OffthreadVideo src={staticFile('bg_gen2.mp4')} muted style={{width:1080,height:1920}}/></Loop>
  {!end&&<>
   {(()=>{const ang=(t*80)%360;const g=`conic-gradient(from ${ang}deg,#ff2a3d 0%,#ff8090 8%,#ff2a3d 14%,#ff2a3d00 26%,#ff2a3d00 50%,#2f7bff 50%,#8fbaff 58%,#2f7bff 64%,#2f7bff00 76%,#ff2a3d00 100%)`;return <>
    <div style={{position:'absolute',top:VT-16,left:8+sx,width:1064,height:612,borderRadius:40,background:g,filter:'blur(22px)',opacity:0.9}}/>
    <div style={{position:'absolute',top:VT-12,left:12+sx,width:1056,height:604,borderRadius:38,background:'#0b1433'}}/>
    <div style={{position:'absolute',top:VT-12,left:12+sx,width:1056,height:604,borderRadius:38,background:g}}/></>})()}
   <div style={{position:'absolute',top:VT,left:24+sx,width:1032,height:580,overflow:'hidden',borderRadius:28,background:'#000'}}>
    <OffthreadVideo src={staticFile('pawn1_stab.mp4')} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
    <AbsoluteFill style={{background:'#fff',opacity:flash*0.55}}/>
    <AbsoluteFill style={{boxShadow:'inset 0 0 50px rgba(0,0,0,.5)'}}/>
    <div style={{position:'absolute',top:18,right:22,display:'flex',alignItems:'center',gap:10,fontFamily:A,fontSize:28,color:'#fff',background:'#0009',padding:'2px 14px',borderRadius:8}}><span style={{width:16,height:16,borderRadius:8,background:RED,opacity:Math.sin(t*6)>0?1:.2}}/>REC</div>
    <Corner t={t} a={M.call} ic="📞" txt="911 CALL" col={RED}/>
    <Corner t={t} a={M.pocket} ic="🔍" txt="WHAT'S IN THE POCKET?"/>
    <Corner t={t} a={M.pulled} ic="🤔" txt={'"IT WAS ALREADY BROKEN"'} d={3.5}/>
    <Drips t={t} a={M.blood+0.2}/>
    <Sweat t={t} a={M.sweating}/>
    <Corner t={t} a={M.sweating} ic="💦" txt="DRENCHED"/>
    <Crack t={t} a={M.glass}/>
    <Corner t={t} a={M.employee} ic="🏪" txt="SHOP EMPLOYEE" col={BLUE}/>
    <Corner t={t} a={M.match} ic="✅" txt="IT'S A MATCH" col={GREEN}/>
    <Corner t={t} a={M.dumbest-0.4} ic="🤦" txt="DUMBEST CRIMINAL?" d={2.4}/>
    {t<CUTS[2]&&t>=CUTS[1]&&<svg width="1032" height="580" style={{position:'absolute',inset:0}}><ellipse cx="520" cy="300" rx="230" ry="170" fill="none" stroke={RED} strokeWidth="10" strokeDasharray="1300" strokeDashoffset={1300*(1-interpolate(t,[CUTS[1]+0.05,CUTS[1]+0.5],[0,1],cl))}/></svg>}
    <div style={{position:'absolute',bottom:0,left:0,height:8,width:`${t/VD*100}%`,background:`linear-gradient(90deg,${YE},${OR})`}}/>
   </div>
   <Top t={t} show={show}/><TopInfo t={t} show={show}/>
   <Subs t={t} y={VT+440}/>
   <Bottom t={t} show={show} hook={t<HOOK}/>
   {L&&lk>0.05&&<div style={{position:'absolute',top:VT+640,left:40,right:40,display:'flex',justifyContent:'center',opacity:lk}}>{L[2]==='map'?<MapPanel t={t} a={L[0]}/>:<CluePanel t={t} a={L[0]} i={+L[2].slice(4)}/>}</div>}
   <Stamp t={t} a={CUTS[1]} txt="CAUGHT?" col={RED} y={VT}/>
   <Stamp t={t} a={M.hands} txt="DETAINED" y={VT}/>
   <Stamp t={t} a={M.pipe} txt="FOUND IT" col={YE} y={VT}/>
   <Stamp t={t} a={M.blood} txt="BLOOD?!" col={RED} y={VT}/>
   <Stamp t={t} a={M.match} txt="MATCH!" col={GREEN} y={VT}/>
   <Stamp t={t} a={M.judge} txt="GUILTY?" col={RED} y={VT}/>
  </>}
  {end&&<AbsoluteFill style={{alignItems:'center',justifyContent:'center',gap:40,background:'radial-gradient(circle,#0a0f1ccc,#000e 70%)'}}>
   <div style={{fontFamily:A,fontSize:118,color:'#fff',textAlign:'center',lineHeight:1,transform:`scale(${slam(t,VD)})`}}>GUILTY<br/><span style={{color:YE}}>OR SET UP?</span></div>
   <div style={{fontFamily:A,fontSize:62,background:'#fff',color:'#000',padding:'12px 40px',borderRadius:60,transform:`scale(${pop(t,VD+0.6)}) rotate(${Math.sin(t*6)*3}deg)`}}>💬 HOW MANY YEARS SHOULD HE GET?</div>
   <div style={{fontFamily:A,fontSize:66,color:'#000',background:OR,padding:'10px 40px',borderRadius:18,transform:`scale(${pop(t,VD+1.2)})`}}>FOLLOW FOR CASE #02 ➜</div>
  </AbsoluteFill>}
  <Sequence from={0}><Audio src={staticFile('rsfx/dramatic-boomer.wav')} volume={0.16}/></Sequence>
  {CUTS.slice(3).map((c,i)=><Sequence key={'c'+i} from={Math.round(c*F)}><Audio src={staticFile('rsfx/whoosh.wav')} volume={0.06}/></Sequence>)}
  {LIFTS.map(([a],i)=><Sequence key={'l'+i} from={Math.round((a-0.4)*F)}><Audio src={staticFile('rsfx/whoosh.wav')} volume={0.1}/></Sequence>)}
  {CLUES.map(([a],i)=><Sequence key={'k'+i} from={Math.round((a+0.2)*F)}><Audio src={staticFile('rsfx/ding.wav')} volume={0.1}/></Sequence>)}
  {[M.hands,M.blood,M.match,M.judge].map((h,i)=><Sequence key={'h'+i} from={Math.round(h*F)}><Audio src={staticFile('rsfx/vine-boom.wav')} volume={0.1}/></Sequence>)}
  <Sequence from={Math.round((M.witness-3.2)*F)} durationInFrames={Math.round(3.2*F)}><Audio src={staticFile('sfx/tick.wav')} volume={0.13}/></Sequence>
  <Sequence from={Math.round(VD*F)}><Audio src={staticFile('rsfx/dramatic-boomer.wav')} volume={0.18}/></Sequence>
 </AbsoluteFill>;};
