export const pinch=(lamp)=>{lamp.lit=false;lamp.relight=18;return lamp};
export const tickLamp=(lamp,dt)=>{if(!lamp.lit){lamp.relight-=dt;if(lamp.relight<=0)lamp.lit=true}return lamp};
