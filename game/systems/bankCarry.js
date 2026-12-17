export const BANK={gain:180,bell:15};
export const CARRY={gain:360,loss:'all carried'};
export function bank(s){s.banked+=BANK.gain;s.carried=0;s.wardens.forEach(w=>{if(w.suspicion>0)w.suspicion=Math.min(99,w.suspicion+BANK.bell)});s.bells++;return s}
export function carryOut(s){s.banked+=s.carried?CARRY.gain:0;s.carried=0;return s}
