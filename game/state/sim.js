import {ROUNDS} from '../data/rounds.js';
import {rise,decay,stateOf} from '../systems/suspicion.js';
import {bank,carryOut} from '../systems/bankCarry.js';
import {tossDecoy} from '../systems/decoy.js';
import {pinch,tickLamp} from '../systems/lamps.js';
export function newRound(i){const r=ROUNDS[i];return{round:i+1,data:r,player:{x:70,y:470},carried:0,banked:0,bells:0,alarm:0,lastSeenRoom:'STAMP HALL',lamp:{lit:true,relight:0},wardens:r.wardens.map((name,j)=>({name,x:180+j*170,y:j%2?430:150,angle:j%2?-2.4:0.7,suspicion:0,speech:''}))}}
export function step(s,dt=0.1){s.wardens.forEach(w=>{const d=Math.hypot(s.player.x-w.x,s.player.y-w.y);let a=Math.atan2(s.player.y-w.y,s.player.x-w.x)-w.angle;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;if(d<205&&Math.abs(a)<0.42)w.suspicion=Math.min(100,w.suspicion+rise(d,s.lamp.lit,true)*dt);else w.suspicion=decay(w.suspicion,dt,false);w.state=stateOf(w.suspicion)});tickLamp(s.lamp,dt);return s}
export function botRound(i){const s=newRound(i);const path=[[70,470],[180,470],[180,360],[400,360],[400,180],[650,180],[760,180],[760,300]];let seen=false;for(const [x,y] of path){s.player={x,y};for(let k=0;k<8;k++){step(s,0.1);if(s.wardens.some(w=>w.suspicion>=100))seen=true}}s.carried=1;const bankedBefore=s.banked;bank(s);const bankOk=s.banked===bankedBefore+180&&s.bells===1;s.carried=1;carryOut(s);const carryOk=s.banked===bankedBefore+540;pinch(s.lamp);const lampOk=!s.lamp.lit;tossDecoy(s,300,300);return{round:i+1,seen,bankOk,carryOk,lampOk,decoy:!!s.decoy,wardens:s.wardens.length}}
export const botAll=()=>ROUNDS.map((_,i)=>botRound(i));
