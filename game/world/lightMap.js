// lightMap — one clear job in THE CLOCKWORK CUSTOMS.
export const lightAt=(lamps,x,y)=>lamps.some(l=>l.lit&&Math.hypot(l.x-x,l.y-y)<90)?"HALF-LIT":"IN THE HUSH";
