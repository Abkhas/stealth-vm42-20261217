export const cartX=(t)=>300+((t*28)%360);
export const inCartLee=(p,t)=>Math.abs(p.x-cartX(t))<58&&Math.abs(p.y-330)<46;
