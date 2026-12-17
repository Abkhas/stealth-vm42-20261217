export function plate(c,x,y,w,h,fill='#14100c',stroke='#7a6238'){c.fillStyle=fill;c.strokeStyle=stroke;c.lineWidth=1;c.beginPath();c.roundRect(x,y,w,h,4);c.fill();c.stroke()}
export function text(c,s,x,y,size=12,color='#e6ddc8',align='left',font='Georgia'){c.fillStyle=color;c.font=`${size}px ${font},serif`;c.textAlign=align;c.fillText(s,x,y)}
