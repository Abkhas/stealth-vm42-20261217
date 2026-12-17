import {ROOMS,EXIT} from '../world/rooms.js';import {propsFor} from '../world/props.js';import {plate,text} from './plates.js';import {conePolygon} from '../world/raycast.js';
export function drawMaze(c,wardens,player,shot){
 c.fillStyle='#0d0908';c.fillRect(4,46,826,540);
 for(let i=0;i<ROOMS.length;i++){const r=ROOMS[i];
  c.fillStyle=i%2?'#1a130e':'#171009';c.fillRect(r.x,r.y,r.w,r.h);
  c.strokeStyle='rgba(216,184,120,.08)';for(let x=r.x;x<r.x+r.w;x+=26){c.beginPath();c.moveTo(x,r.y);c.lineTo(x,r.y+r.h);c.stroke()}for(let y=r.y;y<r.y+r.h;y+=26){c.beginPath();c.moveTo(r.x,y);c.lineTo(r.x+r.w,y);c.stroke()}
  if(i%2===0){c.fillStyle='rgba(74,48,96,.55)';c.fillRect(r.x+42,r.y+58,r.w-84,r.h-96);c.strokeStyle='#7a5a9a';c.strokeRect(r.x+42,r.y+58,r.w-84,r.h-96)}
  for(const p of propsFor(r,700+i*91)){drawProp(c,p)}
  c.strokeStyle='#8a6d3d';c.lineWidth=5;c.strokeRect(r.x,r.y,r.w,r.h);c.lineWidth=1;
  // door gaps
  c.fillStyle='#0d0908';c.fillRect(r.x+r.w/2-16,r.y-3,32,7);c.fillRect(r.x+r.w/2-16,r.y+r.h-4,32,7);
  plate(c,r.x+r.w/2-62,r.y+8,124,18,'rgba(10,7,5,.9)');text(c,r.name,r.x+r.w/2,r.y+21,11,'#e8d9ae','center');
  // lanterns
  for(const [lx,ly] of [[r.x+28,r.y+42],[r.x+r.w-28,r.y+r.h-30]]){const g=c.createRadialGradient(lx,ly,2,lx,ly,52);g.addColorStop(0,'rgba(255,205,110,.55)');g.addColorStop(1,'rgba(255,205,110,0)');c.fillStyle=g;c.beginPath();c.arc(lx,ly,52,0,7);c.fill();c.fillStyle='#ffcf7a';c.beginPath();c.arc(lx,ly,4,0,7);c.fill()}
 }
 // patrol dotted routes
 c.strokeStyle='rgba(216,184,120,.75)';c.setLineDash([3,5]);
 for(const [x,y,w,h] of [[310,96,176,128],[60,352,154,128],[580,96,192,128]]){c.strokeRect(x,y,w,h);[[x,y],[x+w,y],[x+w,y+h],[x,y+h]].forEach((p,i)=>{c.setLineDash([]);c.fillStyle='#14100c';c.beginPath();c.arc(p[0],p[1],8,0,7);c.fill();c.stroke();text(c,String(i+1),p[0],p[1]+4,10,'#e8d9ae','center');c.setLineDash([3,5])})}
 c.setLineDash([]);
 // cones
 for(const w of wardens){const pts=conePolygon(w);c.beginPath();c.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fillStyle=w.seen?'rgba(255,55,70,.34)':'rgba(255,190,90,.20)';c.fill();c.strokeStyle=w.seen?'rgba(255,90,106,.8)':'rgba(255,205,110,.45)';c.stroke()}
 // exit
 c.fillStyle='#39d5e8';c.fillRect(EXIT.x,EXIT.y-34,8,68);text(c,EXIT.label,EXIT.x-6,EXIT.y-44,13,'#39d5e8','right','Arial');
 // cart shot3
 if(shot===3){c.strokeStyle='#d8b878';c.beginPath();c.moveTo(272,330);c.lineTo(812,330);c.stroke();plate(c,430,306,128,48,'#241a10','#d8b878');text(c,'INSPECTION CART',494,326,11,'#e8d9ae','center','Arial');text(c,'cover that moves',494,343,11,'#a99a7d','center');plate(c,452,286,84,18,'#14100c','#d8b878');text(c,'CART ROLLS',494,299,11,'#ffcf7a','center','Arial')}
 for(const w of wardens)drawWarden(c,w);
 drawPlayer(c,player);
}
function drawProp(c,p){const cols={crate:'#6b4a2a',shelf:'#4a3420',barrel:'#5d4026',chart:'#cbb98d',bench:'#54402c',gear:'#8a6d3d',sack:'#8fa3b8',desk:'#3d2c1c'};c.fillStyle=cols[p.kind];c.globalAlpha=p.kind==='chart'?.6:.72;c.fillRect(p.x,p.y,p.w,p.h);c.globalAlpha=1;c.strokeStyle='rgba(232,217,174,.35)';c.strokeRect(p.x,p.y,p.w,p.h);if(p.kind==='gear'){c.beginPath();c.arc(p.x+p.w/2,p.y+p.h/2,Math.min(p.w,p.h)/2,0,7);c.stroke()}if(p.kind==='shelf'){c.beginPath();c.moveTo(p.x,p.y+p.h/2);c.lineTo(p.x+p.w,p.y+p.h/2);c.stroke()}}
export function drawPlayer(c,p){c.strokeStyle='#7ee787';c.lineWidth=3;c.beginPath();c.arc(p.x,p.y,19,0,7);c.stroke();c.lineWidth=1;c.fillStyle='#2e7d5b';c.beginPath();c.arc(p.x,p.y+4,13,0,7);c.fill();c.fillStyle='#f0d7b0';c.beginPath();c.arc(p.x,p.y-8,8,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();c.lineWidth=1;c.fillStyle='#e8d9ae';c.fillRect(p.x-11,p.y-18,22,5);c.fillRect(p.x-6,p.y-25,12,8)}
export function drawWarden(c,w){c.fillStyle='#5a2d2d';c.beginPath();c.arc(w.x,w.y+3,13,0,7);c.fill();c.fillStyle='#e8c9a0';c.beginPath();c.arc(w.x,w.y-8,7,0,7);c.fill();c.fillStyle='#2b1c12';c.fillRect(w.x-9,w.y-17,18,5);c.fillStyle='#ffcf7a';c.beginPath();c.arc(w.x+Math.cos(w.angle)*16,w.y+Math.sin(w.angle)*16,5,0,7);c.fill();plate(c,w.x-42,w.y+20,84,17,'rgba(10,7,5,.92)',w.seen?'#ff5a6a':'#7a6238');text(c,`${w.name} ${w.state} ${w.pct}%`,w.x,w.y+32,10,w.seen?'#ff8a96':'#ffcf7a','center','Arial');if(w.speech){plate(c,w.x-78,w.y-58,156,22,'#f3ead2','#7a6238');text(c,w.speech,w.x,w.y-43,11,'#241a10','center')}}
