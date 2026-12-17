export const footfall=(speed,surface,carrying)=>speed*(surface==='grate'?1.7:1)*(carrying?1.35:1);
export const heard=(noise,dist,masked)=>!masked&&noise*9>dist;
