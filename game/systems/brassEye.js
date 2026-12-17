export const eyeSees=(p,eye)=>Math.hypot(p.x-eye.x,p.y-eye.y)<120;
export const eyeAlarm=s=>{s.alarm=Math.min(100,s.alarm+12);return s};
