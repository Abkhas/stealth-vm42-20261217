export const rise=(d,lit,sneak)=>Math.max(0,(46-d*0.16))*(lit?1.35:0.7)*(sneak?0.55:1);
export const decay=(s,dt,masked)=>Math.max(0,s-dt*(masked?26:14));
export const stateOf=s=>s>=100?'SEEN':s>=70?'NEAR MISS':s>=35?'SEARCHING':'ON ROUNDS';
