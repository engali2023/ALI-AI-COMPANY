'use client';
import {useEffect,useRef} from 'react';
const P={wall:'#30334f',edge:'#5c6080',floor:'#41445c',tile:'#50536b',wood:'#805a46',skin:'#e6b98c',hair:'#33243a',green:'#50b17b',blue:'#67b7e7',purple:'#b68aff',gold:'#efc56d'};
function pixelOffice(c:HTMLCanvasElement,phase=0){const ctx=c.getContext('2d');if(!ctx)return;const w=1200,h=690;c.width=w;c.height=h;ctx.imageSmoothingEnabled=false;
const r=(x:number,y:number,a:number,b:number,col:string)=>{ctx.fillStyle=col;ctx.fillRect(x,y,a,b)};const frame=(x:number,y:number,a:number,b:number,col:string)=>{r(x,y,a,b,'#17192e');r(x+3,y+3,a-6,b-6,col)};const tile=(x:number,y:number,a:number,b:number,col:string)=>{r(x,y,a,b,col);for(let xx=x;xx<x+a;xx+=40)r(xx,y,2,b,'#383b52');for(let yy=y;yy<y+b;yy+=40)r(x,yy,a,2,'#383b52')};
const plant=(x:number,y:number)=>{r(x-12,y,24,12,'#9b6345');r(x-8,y-8,16,8,'#c18255');r(x-4,y-22,8,18,'#3b9866');r(x-20,y-35,16,15,'#47a875');r(x+3,y-46,17,14,'#5ab77f');r(x-14,y-50,12,16,'#3c9766')};
const character=(x:number,y:number,color:string,variant:number=0)=>{x+=Math.round(Math.sin(phase/12+variant)*2);y+=Math.round(Math.abs(Math.sin(phase/9+variant))*1);r(x-9,y-30,18,16,P.skin);r(x-9,y-35,18,7,P.hair);r(x-13,y-30,5,10,P.hair);r(x+8,y-30,5,10,P.hair);r(x-4,y-22,3,3,'#30263c');r(x+4,y-22,3,3,'#30263c');r(x-12,y-14,24,16,color);r(x-9,y+2,7,12,'#253047');r(x+3,y+2,7,12,'#253047');r(x-12,y+13,9,4,'#161c30');r(x+3,y+13,9,4,'#161c30');if(variant){r(x-18,y-12,7,10,color);r(x+11,y-12,7,10,color)}};
const desk=(x:number,y:number)=>{r(x,y,120,8,'#c28b58');r(x+6,y+8,8,35,'#684a39');r(x+106,y+8,8,35,'#684a39');frame(x+35,y-30,44,28,'#285d85');r(x+39,y-26,36,20,'#49c3eb');r(x+48,y-18,18,4,'#a5e5ff');r(x+46,y-4,22,4,'#393c52');r(x+83,y-6,16,6,'#a6a8bb')};
r(0,0,w,h,'#252640');
// outer shell, room dividers, tiles
frame(14,14,1172,662,'#2d3150');tile(22,22,1156,646,'#3b3e58');
// upper row of 4 rooms
const rooms=[{x:28,y:28,w:276,h:222,c:'#49335e',title:'EXECUTIVE'},{x:310,y:28,w:284,h:222,c:'#3f365d',title:'MEETING'},{x:600,y:28,w:280,h:222,c:'#24465f',title:'TECH LAB'},{x:886,y:28,w:282,h:222,c:'#34405f',title:'DEVELOPMENT'}];
rooms.forEach(q=>{frame(q.x,q.y,q.w,q.h,q.c);r(q.x+6,q.y+6,q.w-12,28,'#1c2038');ctx.fillStyle='#d9c6f3';ctx.font='bold 14px monospace';ctx.fillText(q.title,q.x+20,q.y+25);tile(q.x+7,q.y+36,q.w-14,q.h-43,'#45475f')});
// office room details
frame(45,76,108,52,'#202947');r(52,83,94,38,'#544078');r(64,92,68,6,'#b49ae4');desk(82,170);character(146,164,'#bd8bfc',1);plant(40,222);plant(270,222);
frame(345,78,214,65,'#352749');r(353,86,198,49,'#64517d');r(392,116,122,13,'#936d4f');character(370,164,'#e1bd79');character(529,164,'#72b5e7');plant(330,222);
frame(635,78,210,56,'#122c50');r(643,86,194,40,'#1574a9');ctx.fillStyle='#7de8ff';ctx.font='bold 18px monospace';ctx.fillText('AI / SYSTEMS',665,112);desk(660,170);character(768,164,'#54a4db');plant(620,222);
frame(920,78,210,60,'#19284c');r(928,86,194,44,'#345f91');ctx.fillStyle='#d6e8ff';ctx.font='bold 24px monospace';ctx.fillText('{ }',990,116);desk(940,170);character(1058,164,'#a78bfa');
// central corridor
r(28,258,1140,90,'#68518b');r(28,258,1140,7,'#c2a1e7');r(28,341,1140,7,'#332747');for(let x=45;x<1150;x+=180)plant(x,340);
frame(395,274,410,58,'#261947');r(403,282,394,42,'#493078');ctx.fillStyle='#f0dcff';ctx.font='bold 26px monospace';ctx.fillText('ALI AI COMPANY',482,312);r(428,291,22,22,'#bb88ff');r(434,296,10,12,'#2b1d50');
// lower row
const bottom=[{x:28,w:276,title:'CREATIVE STUDIO',c:'#45464f'},{x:310,w:284,title:'MARKETING',c:'#4d3947'},{x:600,w:280,title:'TASK OPERATIONS',c:'#2a4355'},{x:886,w:282,title:'TEAM LOUNGE',c:'#514239'}];bottom.forEach(q=>{frame(q.x,356,q.w,310,q.c);r(q.x+6,362,q.w-12,28,'#1c2038');ctx.fillStyle='#d9c6f3';ctx.font='bold 14px monospace';ctx.fillText(q.title,q.x+18,382);tile(q.x+7,393,q.w-14,265,'#45475f')});
frame(50,420,210,70,'#182c50');r(58,428,194,54,'#4874b4');r(75,443,160,20,'#e3a5ff');desk(90,560);character(175,554,'#b579e9');plant(40,642);plant(280,642);
frame(338,420,220,70,'#29224d');r(346,428,204,54,'#4e357a');r(365,465,28,8,'#c68bff');r(402,449,70,7,'#78d2ff');r(484,437,52,10,'#ffc77a');desk(356,560);character(446,554,'#ed85be');plant(330,642);
frame(630,420,214,70,'#152c50');for(let i=0;i<4;i++){r(641,434+i*13,188,7,'#4e91c7');r(641,434+i*13,12,7,'#a0e9bc')}desk(652,560);character(754,554,'#6ba7d8');plant(620,642);
r(928,492,174,42,'#ad7653');r(928,492,174,8,'#d7a47b');r(938,534,8,20,'#694c3b');r(1085,534,8,20,'#694c3b');frame(970,420,112,40,'#203044');r(978,428,96,24,'#74acc8');plant(910,642);plant(1140,642);character(1020,570,'#d79a66');
// scene shadows, pixel highlights, decorative pixel lamps
r(28,248,1140,5,'#1c2038');r(28,350,1140,5,'#1c2038');
for(let x=60;x<1140;x+=140){r(x,20,20,5,'#b3a0d4');r(x+5,25,10,8,'#e9c78a');}
};
export default function Office({agents,filter,setFilter}:{agents:any[],filter:string,setFilter:(s:string)=>void}){const ref=useRef<HTMLCanvasElement>(null);useEffect(()=>{let raf=0,phase=0;const loop=()=>{phase++;if(ref.current)pixelOffice(ref.current,phase);raf=requestAnimationFrame(loop)};loop();return()=>cancelAnimationFrame(raf)},[]);return <section className="pixelHQ"><div className="pixelArtwork"><canvas ref={ref} aria-label="Pixel art virtual office"/></div><div className="hqToolbar"><span className="hqLive"><i/> LIVE OFFICE</span>{['الكل','CEO','CTO','COO','CMO','البحث','الإبداع'].map(x=><button key={x} className={filter===x?'active':''} onClick={()=>setFilter(x)}>{x}</button>)}</div><div className="hqPeople">{agents.filter(a=>filter==='الكل'||a.name.includes(filter)||a.role.includes(filter)).map(a=><div className="hqAgent" key={a.name}><span>{a.emoji}</span><div><b>{a.name}</b><small>{a.role}</small></div><i/></div>)}</div></section>}
