export function conePolygon(w,len=205,half=0.42){const pts=[[w.x,w.y]];for(let i=0;i<=14;i++){const a=w.angle-half+2*half*i/14;let d=len;pts.push([w.x+Math.cos(a)*d,w.y+Math.sin(a)*d])}return pts}
export const inCone=(p,w)=>{const d=Math.hypot(p.x-w.x,p.y-w.y);let a=Math.atan2(p.y-w.y,p.x-w.x)-w.angle;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return d<205&&Math.abs(a)<0.42};
