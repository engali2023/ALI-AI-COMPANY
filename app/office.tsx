'use client';
import {useEffect,useRef} from 'react';
const roomColors=['#39234e','#40304c','#153c5a','#263452','#38434a','#43323e','#273d4c','#493b36'];
function drawPixelScene(canvas:HTMLCanvasElement){const ctx=canvas.getContext('2d');if(!ctx)return;const W=960,H=520;canvas.width=W;canvas.height=H;ctx.imageSmoothingEnabled=false;
const rect=(x:number,y:number,w:number,h:number,c:string)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
const line=(x:number,y:number,w:number,h:number,c:string)=>rect(x,y,w,h,c);
const panel=(x:number,y:number,w:number,h:number,c:string)=>{rect(x,y,w,h,c);rect(x,y,w,5,'#c4a4e0');rect(x,y+h-5,w,5,'#17192d');rect(x,y,5,h,'#9b79bc');rect(x+w-5,y,5,h,'#181a2e')};
const plant=(x:number,y:number)=>{rect(x-9,y,18,8,'#7c5035');rect(x-6,y-8,12,8,'#a26a43');rect(x-4,y-22,8,18,'#27684e');rect(x-16,y-32,14,12,'#318b5e');rect(x+3,y-39,15,12,'#41a06b');rect(x-12,y-44,10,12,'#277c52')};
const desk=(x:number,y:number)=>{rect(x,y,82,6,'#a5784b');rect(x+5,y+6,5,30,'#694a39');rect(x+70,y+6,5,30,'#694a39');rect(x+28,y-22,29,18,'#192b49');rect(x+32,y-18,21,10,'#42b9e8');rect(x+36,y-14,13,3,'#9d5bff');rect(x+30,y-4,25,4,'#45495e')};
const person=(x:number,y:number,hair:string,shirt:string)=>{rect(x-6,y-19,12,12,'#efc59d');rect(x-6,y-24,12,5,hair);rect(x-8,y-20,4,8,hair);rect(x+4,y-20,4,8,hair);rect(x-8,y-7,16,12,shirt);rect(x-5,y+5,4,10,'#233047');rect(x+2,y+5,4,10,'#233047');rect(x-9,y+15,6,3,'#151c2d');rect(x+2,y+15,6,3,'#151c2d')};
const floor=(x:number,y:number,w:number,h:number,c:string)=>{rect(x,y,w,h,c);for(let xx=x;xx<x+w;xx+=32)rect(xx,y,2,h,'#22253b');for(let yy=y;yy<y+h;yy+=32)rect(x,yy,w,2,'#24273e')};
rect(0,0,W,H,'#211d37');
// 4 upper rooms
const top=[{x:8,w:224},{x:236,w:238},{x:478,w:230},{x:712,w:240}];
top.forEach((r,i)=>{panel(r.x,8,r.w,200,roomColors[i]);floor(r.x+6,38,r.w-12,160,['#3d2850','#43344f','#23435a','#33405b'][i]);rect(r.x+8,8,r.w-16,30,['#542e72','#5b3b76','#244f77','#3c4e7c'][i]);plant(r.x+24,189);plant(r.x+r.w-28,189);});
ctx.fillStyle='#ffdc8d';ctx.font='bold 30px monospace';ctx.fillText('CEO',70,58);rect(34,83,130,50,'#28273e');rect(45,93,105,24,'#5e4580');desk(46,145);person(96,150,'#d7d9e3','#e5e6f4');
rect(257,45,190,20,'#513a6d');ctx.fillStyle='#f0e2ff';ctx.font='bold 16px sans-serif';ctx.fillText('غرفة الاجتماعات',275,61);rect(285,115,142,24,'#9b6849');rect(295,139,8,30,'#6b4d40');rect(410,139,8,30,'#6b4d40');person(323,104,'#263650','#e5b789');person(385,104,'#b67a46','#5a9ed6');
rect(500,49,188,55,'#092c52');rect(508,57,172,40,'#1266a4');ctx.fillStyle='#52f1ff';ctx.font='bold 20px monospace';ctx.fillText('AI LAB',526,84);desk(523,148);person(590,154,'#41362c','#2b92db');
rect(738,42,188,58,'#122b57');ctx.fillStyle='#c891ff';ctx.font='bold 24px monospace';ctx.fillText('</>',787,79);desk(774,147);person(852,153,'#49302a','#4c8ed1');
// middle corridor
rect(8,212,944,72,'#66508c');rect(8,212,944,7,'#ad83da');rect(8,277,944,7,'#392b55');for(let x=28;x<935;x+=132){plant(x,271)}
panel(315,220,330,48,'#28184c');ctx.fillStyle='#e8ccff';ctx.font='bold 22px monospace';ctx.fillText('ALI AI COMPANY',362,251);
// lower four rooms
const low=[{x:8,w:230},{x:242,w:230},{x:478,w:230},{x:714,w:238}];low.forEach((r,i)=>{panel(r.x,290,r.w,222,roomColors[i+4]);floor(r.x+6,320,r.w-12,184,['#454952','#49383f','#294453','#554137'][i]);rect(r.x+8,290,r.w-16,30,['#647b93','#9d6492','#527f9a','#82634b'][i]);plant(r.x+24,496);plant(r.x+r.w-28,496)});
ctx.fillStyle='#f4d8ff';ctx.font='bold 16px sans-serif';ctx.fillText('التصميم والإبداع',50,313);rect(50,350,145,60,'#192d54');rect(56,356,133,48,'#386eb6');rect(76,370,95,24,'#e78dff');desk(62,455);person(125,460,'#cc4b99','#4b8dd0');
ctx.fillStyle='#f4d8ff';ctx.fillText('التسويق والنمو',293,313);rect(281,350,152,60,'#2c214f');ctx.strokeStyle='#c08aff';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(293,390);ctx.lineTo(326,374);ctx.lineTo(359,385);ctx.lineTo(399,359);ctx.stroke();desk(302,455);person(365,460,'#63442e','#c084fc');
ctx.fillStyle='#f4d8ff';ctx.fillText('إدارة المهام',543,313);rect(515,350,148,60,'#142d50');for(let i=0;i<3;i++){rect(527,362+i*13,120,5,'#62aaff');rect(527,362+i*13,8,5,'#9dffbd')}desk(536,455);person(601,460,'#362d26','#4a99dd');
ctx.fillStyle='#f4d8ff';ctx.fillText('استراحة الموظفين',758,313);rect(756,384,145,45,'#9b5b39');rect(756,384,145,8,'#c78c66');rect(770,430,10,20,'#6c4a36');rect(880,430,10,20,'#6c4a36');plant(735,496);plant(924,496);rect(794,350,70,26,'#1c2740');rect(800,355,58,16,'#74a7c7');
};
export default function Office({agents,filter,setFilter}:{agents:any[],filter:string,setFilter:(s:string)=>void}){const canvas=useRef<HTMLCanvasElement>(null);useEffect(()=>{if(canvas.current)drawPixelScene(canvas.current)},[]);return <section className="pixelHQ"><div className="pixelArtwork"><canvas ref={canvas} aria-label="Pixel-art AI company office floor plan"/></div><div className="hqToolbar"><span className="hqLive"><i/> LIVE OFFICE</span>{['الكل','CEO','CTO','COO','CMO','البحث','الإبداع'].map(x=><button key={x} className={filter===x?'active':''} onClick={()=>setFilter(x)}>{x}</button>)}</div><div className="hqPeople">{agents.filter(a=>filter==='الكل'||a.name.includes(filter)||a.role.includes(filter)).map(a=><div className="hqAgent" key={a.name}><span>{a.emoji}</span><div><b>{a.name}</b><small>{a.role}</small></div><i/></div>)}</div></section>}
