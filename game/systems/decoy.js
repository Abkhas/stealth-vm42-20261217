export function tossDecoy(s,x,y){s.decoy={x,y,ring:0};const w=s.wardens.reduce((a,b)=>Math.hypot(b.x-x,b.y-y)<Math.hypot(a.x-x,a.y-y)?b:a);w.target={x,y};w.speech='Who threw that cork?';return w}
