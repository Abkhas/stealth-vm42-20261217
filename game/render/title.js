import {plate,text} from './plates.js';import {ROUNDS} from '../data/rounds.js';
export function drawTitle(c){c.fillStyle='#060403';c.fillRect(0,0,1024,640);
 c.strokeStyle='rgba(122,98,56,.35)';for(const [x,y,w,h] of [[30,40,220,150],[760,60,220,170],[40,430,240,150],[780,420,210,160]]){c.strokeRect(x,y,w,h)}
 text(c,'A NIGHT IN THE CUSTOMS HOUSE',512,72,14,'#d8b878','center','Arial');
 const g=c.createLinearGradient(0,90,0,190);g.addColorStop(0,'#f3e2ae');g.addColorStop(1,'#a87f35');c.fillStyle=g;c.font='76px Georgia,serif';c.textAlign='center';c.fillText('THE CLOCKWORK',512,150);c.fillText('CUSTOMS',512,222);
 text(c,'Bank the ledger. Or carry it past the bell.',512,258,18,'#e6ddc8','center');
 plate(c,92,286,400,252);text(c,"THE NIGHT'S ROUNDS",112,312,12,'#d8b878','left','Arial');
 ROUNDS.forEach((r,i)=>{const y=334+i*17;text(c,String(r.n),118,y,11,'#ffcf7a','center','Arial');text(c,r.name,140,y,12,'#e6ddc8');text(c,(r.kind==='HEIST'?'HEIST ':'stealth ')+r.par,472,y,11,r.kind==='HEIST'?'#ff8a96':'#a99a7d','right','Arial')});
 plate(c,532,286,400,252);text(c,'THE HANDS',552,312,12,'#d8b878','left','Arial');
 [['WASD / arrows','move'],['Shift','tiptoe: slow, quiet steps'],['E','take · bank at a desk'],['1 2 3','cork · soot · pick'],['Mouse + click','aim and toss'],['B / C','BANK $180 / CARRY $360'],['P/Esc · R','pause · restart']].forEach((r,i)=>{plate(c,552,326+i*28,118,21);text(c,r[0],611,341+i*28,11,'#e8d9ae','center','Arial');text(c,r[1],686,341+i*28,13,'#e6ddc8')});
 text(c,'ENTER start    L rounds',512,572,17,'#7ee787','center','Arial');
 text(c,'12 rounds · 48 wardens · 8 customs systems · one way out, by the clock gate',512,606,14,'#a99a7d','center')}
