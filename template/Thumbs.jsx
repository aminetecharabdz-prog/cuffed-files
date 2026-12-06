import React from 'react';
import {AbsoluteFill,Img,staticFile} from 'remotion';
const OR='#FF6A00',YE='#FFD400',RED='#FF2D2D',BL='#2f7bff',A='Anton',B='barlow-condensed';
const FF=`@font-face{font-family:Anton;src:url(${staticFile('anton.woff2')})}@font-face{font-family:'${B}';src:url(${staticFile('f/'+B+'.woff2')})}`;
const P=({src='th_m.jpg',pos='38% 45%',style,f='contrast(1.12) saturate(1.2) brightness(1.06)'})=><Img src={staticFile(src)} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:pos,filter:f,...style}}/>;
const T=({children,size=150,c='#fff',stroke=10,style})=><div style={{fontFamily:A,fontSize:size,color:c,lineHeight:1,WebkitTextStroke:stroke?`${stroke}px #000`:0,paintOrder:'stroke fill',...style}}>{children}</div>;
const Box=({children,bg=OR,c='#000',size=180,rot=-3,style})=><div style={{display:'inline-block',fontFamily:A,fontSize:size,lineHeight:1,color:c,background:bg,padding:'0 36px',transform:`rotate(${rot}deg)`,boxShadow:'0 12px 0 #000',...style}}>{children}</div>;
const Tag=({children,bg=YE,c='#000',style})=><div style={{display:'inline-block',fontFamily:A,fontSize:54,color:c,background:bg,padding:'2px 26px',borderRadius:12,...style}}>{children}</div>;
const Case=()=><Tag style={{position:'absolute',bottom:60,right:50}}>CASE #01</Tag>;
const L=(o)=><div style={{position:'absolute',...o.s}}>{o.c}</div>;

const V=[
/*1 WANTED poster (current)*/()=><AbsoluteFill style={{background:'#0b0b0b'}}>
 <div style={{position:'absolute',top:360,left:0,width:1080,height:1080}}><P/><AbsoluteFill style={{background:'linear-gradient(180deg,#0b0b0b,#0b0b0b00 22%,#0b0b0b00 70%,#0b0b0b)'}}/></div>
 {L({s:{top:60,left:0,right:0,textAlign:'center'},c:<><div style={{display:'inline-block',fontFamily:A,fontSize:150,color:YE,border:`10px solid ${YE}`,padding:'0 34px',transform:'rotate(-3deg)',lineHeight:.95}}>WANTED</div><T size={64} stroke={0} style={{marginTop:22}}>THE PAWN SHOP BURGLAR</T></>})}
 {L({s:{top:1440,left:40,right:40,textAlign:'center'},c:<><T size={130}>COVERED IN</T><Box>BLOOD</Box></>})}<Case/></AbsoluteFill>,
/*2 diagonal split*/()=><AbsoluteFill style={{background:'#000'}}>
 <div style={{position:'absolute',inset:0,clipPath:'polygon(0 0,100% 0,100% 46%,0 60%)'}}><P/></div>
 <div style={{position:'absolute',inset:0,clipPath:'polygon(0 62%,100% 48%,100% 100%,0 100%)'}}><P src="th_h.jpg" pos="45% 60%"/></div>
 <div style={{position:'absolute',left:0,right:0,top:'50%',height:30,background:YE,transform:'translateY(-50%) rotate(-7.5deg)'}}/>
 {L({s:{top:760,left:0,right:0,textAlign:'center'},c:<Box size={230} bg={RED} c="#fff">LIAR?</Box>})}
 {L({s:{top:60,left:50,right:50},c:<T size={92}>HE SAYS HE WAS<br/><span style={{color:YE}}>PROTECTING IT</span></T>})}<Case/></AbsoluteFill>,
/*3 mugshot*/()=><AbsoluteFill style={{background:'#1b1d22'}}>
 <svg width="1080" height="1920" style={{position:'absolute'}}>{[...Array(14)].map((_,i)=><g key={i}><line x1="0" y1={300+i*90} x2="1080" y2={300+i*90} stroke="#555" strokeWidth={i%2?2:5}/><text x="20" y={292+i*90} fill="#888" fontFamily="Anton" fontSize="38">{`${Math.floor(7-i*0.5)}'${i%2?6:0}"`}</text></g>)}</svg>
 <div style={{position:'absolute',top:330,left:140,width:800,height:960,overflow:'hidden',border:'10px solid #fff',boxShadow:'0 30px 60px #000'}}><P pos="48% 35%" f="grayscale(.35) contrast(1.2)"/></div>
 {L({s:{top:1150,left:200,right:200},c:<div style={{background:'#111',border:'6px solid #fff',padding:'14px 24px',textAlign:'center',transform:'rotate(-2deg)'}}><T size={70} stroke={0}>DOMINIC</T><div style={{fontFamily:B,fontSize:40,color:YE,letterSpacing:4}}>PALM BEACH · 5:32 AM</div></div>})}
 {L({s:{top:70,left:0,right:0,textAlign:'center'},c:<T size={120} c={YE}>BOOKED!</T>})}
 {L({s:{top:1480,left:40,right:40,textAlign:'center'},c:<><T size={110}>HE CALLED 911</T><Box size={150} rot={-2}>ON HIMSELF?</Box></>})}<Case/></AbsoluteFill>,
/*4 breaking news*/()=><AbsoluteFill style={{background:'#000'}}>
 <div style={{position:'absolute',top:0,left:0,width:1080,height:1350}}><P/></div>
 <AbsoluteFill style={{background:'linear-gradient(180deg,#0000 50%,#000 72%)'}}/>
 {L({s:{top:1180,left:0,right:0},c:<><div style={{display:'flex'}}><span style={{background:'#E10600',color:'#fff',fontFamily:A,fontSize:80,padding:'4px 34px'}}>BREAKING</span><span style={{background:'#fff',color:'#000',fontFamily:A,fontSize:80,padding:'4px 34px',flex:1}}>FLORIDA</span></div>
  <div style={{background:'#111',padding:'24px 40px'}}><T size={112} stroke={0}>MAN CAUGHT <span style={{color:YE}}>COVERED</span><br/>IN BLOOD AT 5:32 AM</T></div></>})}
 {L({s:{top:60,left:50},c:<Tag bg="#E10600" c="#fff">● LIVE</Tag>})}<Case/></AbsoluteFill>,
/*5 case file folder*/()=><AbsoluteFill style={{background:'#2a2016'}}>
 <div style={{position:'absolute',top:200,left:60,right:60,height:1500,background:'#d9b77c',borderRadius:'0 30px 30px 30px',boxShadow:'0 30px 60px #000'}}/>
 <div style={{position:'absolute',top:150,left:60,width:360,height:80,background:'#d9b77c',borderRadius:'24px 24px 0 0'}}/>
 {L({s:{top:170,left:100},c:<div style={{fontFamily:A,fontSize:50,color:'#5a3d17'}}>CASE #01</div>})}
 <div style={{position:'absolute',top:300,left:130,width:820,height:620,border:'14px solid #fff',transform:'rotate(-3deg)',boxShadow:'0 20px 40px #0008',overflow:'hidden'}}><P/></div>
 <div style={{position:'absolute',top:840,left:620,width:330,height:240,border:'12px solid #fff',transform:'rotate(6deg)',overflow:'hidden',boxShadow:'0 20px 40px #0008'}}><P src="th_h.jpg" pos="45% 60%"/></div>
 {L({s:{top:1000,left:110},c:<div style={{fontFamily:A,fontSize:96,color:'#b3121b',border:'10px solid #b3121b',padding:'0 24px',transform:'rotate(-10deg)',opacity:.9}}>CONFIDENTIAL</div>})}
 {L({s:{top:1250,left:110,right:110},c:<><div style={{fontFamily:A,fontSize:110,color:'#2a1a08',lineHeight:1}}>THE PAWN SHOP</div><div style={{fontFamily:A,fontSize:150,color:'#b3121b',lineHeight:1}}>BURGLAR</div></>})}</AbsoluteFill>,
/*6 big question*/()=><AbsoluteFill style={{background:'#06080d'}}>
 <div style={{position:'absolute',inset:0}}><P pos="62% 45%"/></div><AbsoluteFill style={{background:'radial-gradient(circle at 40% 40%,#0000 20%,#000d 75%)'}}/>
 {L({s:{top:120,right:-40},c:<div style={{fontFamily:A,fontSize:620,color:YE,opacity:.9,lineHeight:1,WebkitTextStroke:'14px #000'}}>?</div>})}
 {L({s:{bottom:200,left:40,right:40,textAlign:'center'},c:<><T size={170}>GUILTY</T><Box size={150} bg={YE}>OR SET UP?</Box></>})}<Case/></AbsoluteFill>,
/*7 evidence board*/()=><AbsoluteFill style={{background:'#3b2a1a'}}>
 <svg width="1080" height="1920" style={{position:'absolute',zIndex:2}}><path d="M300 700 L760 1180 M780 560 L300 1260" stroke="#d11" strokeWidth="6"/>{[[300,700],[760,1180],[780,560],[300,1260]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="18" fill="#d11"/>)}</svg>
 {[[60,380,520,420,'th_m.jpg','40% 40%',-4,'SUSPECT'],[560,360,470,360,'th_h.jpg','45% 60%',5,'CUFFED'],[520,980,500,420,'th_m.jpg','70% 50%',-3,'THE COP'],[80,1060,440,360,'th_h.jpg','40% 50%',4,'EVIDENCE']].map(([x,y,w,h,src,pos,r,l],i)=><div key={i} style={{position:'absolute',left:x,top:y,width:w,background:'#f3f3f3',padding:'14px 14px 60px',transform:`rotate(${r}deg)`,boxShadow:'0 20px 40px #000c'}}><div style={{height:h-74,overflow:'hidden'}}><P src={src} pos={pos}/></div><div style={{position:'absolute',bottom:6,left:0,right:0,textAlign:'center',fontFamily:A,fontSize:44,color:'#111'}}>{l}</div></div>)}
 {L({s:{top:80,left:0,right:0,textAlign:'center'},c:<T size={110} c={YE}>6 CLUES. 1 LIE.</T>})}
 {L({s:{bottom:120,left:40,right:40,textAlign:'center'},c:<Box size={130}>CAN YOU SOLVE IT?</Box>})}</AbsoluteFill>,
/*8 bold vertical word*/()=><AbsoluteFill style={{background:'#000'}}>
 <div style={{position:'absolute',inset:0}}><P pos="40% 45%"/></div><AbsoluteFill style={{background:'linear-gradient(90deg,#000e 0%,#0000 45%)'}}/>
 {L({s:{top:0,left:30,height:1920,display:'flex',alignItems:'center'},c:<div style={{fontFamily:A,fontSize:330,color:RED,writingMode:'vertical-rl',transform:'rotate(180deg)',lineHeight:.9,WebkitTextStroke:'8px #000'}}>BLOOD</div>})}
 {L({s:{top:80,right:50,textAlign:'right'},c:<T size={90}>5:32 AM</T>})}
 {L({s:{bottom:180,right:50,textAlign:'right'},c:<><T size={100}>HIS STORY</T><Box size={120} bg={YE} rot={2}>DOESN'T ADD UP</Box></>})}</AbsoluteFill>,
/*9 police lights*/()=><AbsoluteFill style={{background:'#05070d'}}>
 <div style={{position:'absolute',top:300,left:0,width:1080,height:1100}}><P/></div>
 <AbsoluteFill style={{background:`linear-gradient(90deg,rgba(255,30,50,.55),#0000 35%,#0000 65%,rgba(40,110,255,.55)),linear-gradient(180deg,#05070d 15%,#05070d00 30%,#05070d00 65%,#05070d 76%)`}}/>
 {L({s:{top:70,left:0,right:0,textAlign:'center'},c:<><T size={140}>CAUGHT AT</T><T size={190} c={YE}>5:32 AM</T></>})}
 {L({s:{bottom:200,left:40,right:40,textAlign:'center'},c:<><T size={92} stroke={0}>THE WITNESS SAW EVERYTHING</T><div style={{marginTop:24}}><Box size={120} bg={RED} c="#fff">HE STILL LIED</Box></div></>})}<Case/></AbsoluteFill>,
/*10 story vs evidence*/()=><AbsoluteFill style={{background:'#0b0b0b'}}>
 {L({s:{top:60,left:0,right:0,textAlign:'center'},c:<T size={110} c="#fff">STORY <span style={{color:YE}}>VS</span> EVIDENCE</T>})}
 {[[220,'HIS STORY','"I WAS PROTECTING IT"',BL,'th_m.jpg','35% 40%'],[1000,'THE EVIDENCE','BLOOD · TOOLS · WITNESS',RED,'th_h.jpg','45% 60%']].map(([y,l,d,c,src,pos],i)=><div key={i} style={{position:'absolute',top:y,left:40,right:40,height:700,border:`10px solid ${c}`,borderRadius:30,overflow:'hidden'}}><P src={src} pos={pos}/><div style={{position:'absolute',left:0,right:0,bottom:0,background:'linear-gradient(180deg,#0000,#000e)',padding:'60px 30px 24px'}}><T size={84} c={c} stroke={0}>{l}</T><T size={56} stroke={0}>{d}</T></div></div>)}
 {L({s:{top:900,left:0,right:0,textAlign:'center',zIndex:3},c:<Box size={90} bg={YE}>WHO'S LYING?</Box>})}<Case/></AbsoluteFill>,
/*11 HYBRID mugshot + story vs evidence (chosen house thumbnail)*/()=><AbsoluteFill style={{background:'linear-gradient(180deg,#14161b,#0b0c10)'}}>
 <svg width="1080" height="1920" style={{position:'absolute'}}>{[...Array(10)].map((_,i)=><g key={i}><line x1="0" y1={250+i*90} x2="1080" y2={250+i*90} stroke="#4a4d55" strokeWidth={i%2?2:5}/><text x="22" y={242+i*90} fill="#8a8d96" fontFamily="Anton" fontSize="36">{`${Math.floor(7-i*0.5)}'${i%2?6:0}"`}</text></g>)}</svg>
 {L({s:{top:50,left:0,right:0,textAlign:'center'},c:<T size={150} c={YE}>BOOKED!</T>})}
 <div style={{position:'absolute',top:250,left:150,width:780,height:860,overflow:'hidden',border:'12px solid #fff',boxShadow:'0 30px 70px #000'}}><P pos="48% 35%" f="contrast(1.25) saturate(1.1) brightness(1.08)"/></div>
 {L({s:{top:1000,left:210,right:210},c:<div style={{background:'#111',border:'6px solid #fff',padding:'10px 20px',textAlign:'center',transform:'rotate(-2deg)',boxShadow:'0 14px 30px #000'}}><T size={74} stroke={0}>DOMINIC</T><div style={{fontFamily:B,fontSize:40,color:YE,letterSpacing:4}}>PALM BEACH · 5:32 AM</div></div>})}
 {[[40,'HIS STORY','"I WAS PROTECTING IT"',BL,'th_m.jpg','30% 60%'],[560,'THE EVIDENCE','CUFFED · BLOOD · TOOLS',RED,'th_h.jpg','45% 60%']].map(([x,l,d,c,src,pos],i)=><div key={i} style={{position:'absolute',top:1230,left:x,width:480,height:430,border:`8px solid ${c}`,borderRadius:26,overflow:'hidden',background:'#000'}}><P src={src} pos={pos}/><div style={{position:'absolute',left:0,right:0,bottom:0,background:'linear-gradient(180deg,#0000,#000e 45%)',padding:'50px 18px 16px'}}><T size={60} c={c} stroke={0}>{l}</T><div style={{fontFamily:A,fontSize:34,color:'#fff'}}>{d}</div></div></div>)}
 {L({s:{top:1200,left:0,right:0,textAlign:'center'},c:<Box size={64} bg={YE} rot={-2} style={{boxShadow:'0 8px 0 #000'}}>VS</Box>})}
 {L({s:{top:1700,left:40,right:40,textAlign:'center'},c:<Box size={120} bg={OR}>WHO'S LYING?</Box>})}
 <Tag style={{position:'absolute',top:70,right:40,fontSize:44}}>CASE #01</Tag></AbsoluteFill>,
];
export const Thumbs=({v=0})=>{const C=V[v];return <AbsoluteFill><style>{FF}</style><C/>{v!==10&&<div style={{position:"absolute",top:20,right:24,fontFamily:A,fontSize:40,color:"#fff8"}}>{v+1}</div>}</AbsoluteFill>;};
