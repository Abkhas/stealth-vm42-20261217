import {plate,text} from './plates.js';import {TOOLS} from '../systems/tools.js';import {ROUNDS} from '../data/rounds.js';
export function drawHud(c,s){
 plate(c,4,4,252,38);c.strokeStyle='#d8b878';c.beginPath();c.arc(22,23,12,0,7);c.stroke();text(c,String(s.round),22,28,14,'#e8d9ae','center');
 text(c,s.title,42,22,15,'#e6ddc8');text(c,s.objective,42,37,11,'#a99a7d');
 text(c,'CLOCKWORK CUSTOMS',330,28,11,'#d8b878','center','Arial');
 plate(c,408,4,206,38);text(c,'ALARM',418,28,11,'#d8b878','left','Arial');
 for(let i=0;i<10;i++){c.fillStyle=i<s.alarmSeg?'#7ee787':'#33291c';c.fillRect(466+i*11,15,8,14)}
 text(c,s.alarmPct+'%',606,22,13,'#e6ddc8','right','Arial');text(c,s.alarmWord,606,37,10,'#a99a7d','right');
 plate(c,620,4,210,38);text(c,s.timer,632,32,24,'#e6ddc8','left','Arial');text(c,'$'+s.loot,820,31,18,'#ffcf7a','right','Arial');
 // rail
 const x=836;plate(c,x,4,184,78,s.state==='SEEN'?'#2a1116':'#14100c',s.state==='SEEN'?'#ff5a6a':'#7a6238');
 text(c,s.eyebrow,x+10,22,10,'#d8b878','left','Arial');text(c,s.state,x+10,46,21,s.stateColor,'left','Arial');text(c,s.cause,x+10,66,11,'#e6ddc8');
 plate(c,x,88,184,92);text(c,'LAMPLIGHT',x+10,108,11,'#d8b878','left','Arial');text(c,s.lamp,x+174,108,11,s.lamp==='IN THE HUSH'?'#7ee787':'#ffcf7a','right','Arial');
 text(c,'FOOTFALL',x+10,132,11,'#d8b878','left','Arial');text(c,s.foot,x+174,132,11,s.foot==='CLATTER'?'#ff4d8d':'#7ee787','right','Arial');
 c.fillStyle=s.foot==='CLATTER'?'#ff4d8d':'#7ee787';c.fillRect(x+10,140,s.foot==='CLATTER'?164:70,6);
 text(c,'LEDGERS '+s.ledgers,x+10,166,12,'#e6ddc8','left','Arial');text(c,'BELLS '+s.bells,x+174,166,12,s.bells?'#ff4d8d':'#7ee787','right','Arial');
 plate(c,x,186,184,104);text(c,'WARDENS',x+10,206,11,'#d8b878','left','Arial');
 s.roster.forEach((r,i)=>{text(c,r[0],x+10,228+i*18,12,'#e6ddc8','left','Arial');text(c,r[1],x+174,228+i*18,11,r[1].includes('SEARCH')||r[1].includes('WARY')?'#ffcf7a':'#a99a7d','right','Arial')});
 plate(c,x,296,184,118);text(c,'ON THE CUSTOMS FLOOR',x+10,316,11,'#d8b878','left','Arial');
 ['warden + lantern cone','crates: hide here','lamplight: you show','how far a step carries','cork: toss to lure','ledgers: BANK or CARRY'].forEach((r,i)=>text(c,'• '+r,x+10,336+i*14,11,'#e6ddc8'));
 plate(c,x,420,184,92);text(c,'ON SITE',x+10,440,11,'#d8b878','left','Arial');s.onsite.forEach((r,i)=>text(c,r,x+10,460+i*17,11,'#e6ddc8'));
 plate(c,x,518,184,118);text(c,'ROUNDS '+s.round+'/12',x+10,538,11,'#d8b878','left','Arial');
 ROUNDS.slice(Math.max(0,s.round-2),s.round+2).forEach((r,i)=>text(c,(r.n===s.round?'▶ ':'✓ ')+r.n+'. '+r.name,x+10,560+i*18,11,r.n===s.round?'#ffcf7a':'#a99a7d'));
 // footer
 TOOLS.forEach((t,i)=>{plate(c,4+i*90,590,86,46,'#14100c',i===0?'#d8b878':'#7a6238');text(c,(i+1)+' '+t.name+' ×'+t.count,12+i*90,612,12,'#e6ddc8','left','Arial');text(c,'-$'+t.price,12+i*90,630,11,'#a99a7d','left','Arial')});
 plate(c,278,590,214,46);text(c,'HANDS WASD · Shift tiptoe',286,610,11,'#e6ddc8','left','Arial');text(c,'E take/bank · 1-3 tools · click toss',286,628,11,'#a99a7d','left','Arial');text(c,s.mode,484,610,11,'#7ee787','right','Arial');
 plate(c,498,590,332,46);text(c,'CORK ×2',508,610,12,'#d8b878','left','Arial');text(c,'Toss it: the clatter draws a warden.',508,628,12,'#e6ddc8');
}
export function nextMove(c){plate(c,150,462,530,112,'rgba(16,11,8,.96)','#d8b878');text(c,'NEXT MOVE — BANK vs CARRY',415,488,17,'#ffcf7a','center','Arial');
 plate(c,168,498,238,62,'#1d3a24','#7ee787');text(c,'1  BANK  $180 SAFE',287,524,17,'#7ee787','center','Arial');text(c,'desk bell: searchers +15%',287,546,12,'#e6ddc8','center');
 plate(c,424,498,238,62,'#3a2410','#ffcf7a');text(c,'2  CARRY  $360',543,524,17,'#ffcf7a','center','Arial');text(c,'caught = lose ALL carried',543,546,12,'#ffb0b8','center')}
export function badge(c,s,x,y,color){plate(c,x-58,y-11,116,20,'rgba(10,7,5,.94)',color);text(c,s,x,y+4,11,color,'center','Arial')}
