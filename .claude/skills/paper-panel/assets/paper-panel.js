/* Paper Panel kit: canvas drawing for controls, lifted from Lull. Inline this in the app's single HTML file.
   Every colour is read from the CSS variables in paper-panel.css, so a new tone needs no changes here. */
const PP=(()=>{
const css=(n)=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const sh=a=>`rgba(${css('--sh')},${Math.min(1,a*(+css('--sh-k')||1))})`;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// Size from the element's CSS box, never from cv.width, or the canvas grows on every redraw.
function fit(cv){const d=Math.min(3,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return null;const w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w)cv.width=w;if(cv.height!==h)cv.height=h;const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);return{x,W,H,d}}
function slit(x,x1,y1,x2,y2,w,fill){x.lineCap='butt';x.lineWidth=w;x.strokeStyle=css('--lip');x.beginPath();x.moveTo(x1+.9,y1+.9);x.lineTo(x2+.9,y2+.9);x.stroke();x.strokeStyle=fill;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();x.lineWidth=w*.45;x.strokeStyle='rgba(20,15,8,.35)';x.beginPath();x.moveTo(x1-w*.22,y1-w*.22);x.lineTo(x2-w*.22,y2-w*.22);x.stroke()}

// Tall knurled knob, seen straight down. v and mod are 0..1; mod draws the modulated range as accent slits.
function knob(cv,v,mod=0){const f0=fit(cv);if(!f0)return;const{x,W,d}=f0;x.setTransform(W*d/104,0,0,W*d/104,0,0);
 const c=52,A=e=>(-225+e*270)*Math.PI/180,on=css('--slit'),off=css('--slit-off'),acc=css('--acc');
 x.save();x.translate(c,c);x.scale(.9,.9);x.translate(-c,-c);
 for(let i=0;i<=30;i++){const f=i/30,a=A(f),maj=i%5===0,r0=maj?40:43,r1=maj?51:49,ca=Math.cos(a),sa=Math.sin(a);slit(x,c+ca*r0,c+sa*r0,c+ca*r1,c+sa*r1,maj?2.6:2,mod&&f>v&&f<=mod?acc:f<=v+.001?on:off)}
 const a=A(v),ca=Math.cos(a),sa=Math.sin(a),LA=-Math.PI*.75,RO=31,RI=23.5,P=new Path2D();P.arc(c,c,RO,0,6.2832);
 x.save();x.fillStyle=css('--card');[[.30,15,8.5,12],[.22,5,3,4.2],[.32,1.6,.7,1]].forEach(([o,b,dx,dy])=>{const s=W*d/104;x.shadowColor=sh(o);x.shadowBlur=b*s*.9;x.shadowOffsetX=dx*s*.9;x.shadowOffsetY=dy*s*.9;x.fill(P)});x.restore();
 const lo=hex(css('--ridge-lo')),hi=hex(css('--ridge-hi'));
 for(let k=0;k<64;k++){const f=a+k/64*6.2832,t=(Math.cos(f+.02-LA)+1)/2;x.strokeStyle=`rgb(${lo.map((n,i)=>Math.round(n+(hi[i]-n)*t))})`;x.lineWidth=1.5;x.beginPath();x.moveTo(c+Math.cos(f)*RI,c+Math.sin(f)*RI);x.lineTo(c+Math.cos(f)*RO,c+Math.sin(f)*RO);x.stroke()}
 x.fillStyle=css('--cap');x.beginPath();x.arc(c,c,RI,0,6.2832);x.fill();x.lineWidth=1;x.strokeStyle=css('--cap-lip');x.beginPath();x.arc(c,c,RI-.5,Math.PI*.9,Math.PI*1.85);x.stroke();x.strokeStyle=sh(.2);x.beginPath();x.arc(c,c,RI-.4,-Math.PI*.15,Math.PI*.8);x.stroke();
 x.save();x.lineCap='butt';x.lineWidth=3;x.strokeStyle=css('--cap-lip');x.beginPath();x.moveTo(c+ca*6+.9,c+sa*6+.9);x.lineTo(c+ca*(RI-2)+.9,c+sa*(RI-2)+.9);x.stroke();x.strokeStyle=css('--pointer');x.beginPath();x.moveTo(c+ca*6,c+sa*6);x.lineTo(c+ca*(RI-2),c+sa*(RI-2));x.stroke();x.restore();x.restore()}

// 28 slits, open up to the value.
function slider(cv,v){const f=fit(cv);if(!f)return;const{x,W,H}=f,on=css('--slit'),off=css('--slit-off'),lip=css('--lip'),h=H-12;
 for(let i=0;i<28;i++){const xx=Math.round(4+i*((W-8)/27));x.fillStyle=lip;x.fillRect(xx-1.2,7,3.6,h);x.fillStyle=i/27<=v+.001?on:off;x.fillRect(xx-2.2,6,3.6,h);x.fillStyle='rgba(20,15,8,.38)';x.fillRect(xx-2.2,6,3.6,1.3);x.fillRect(xx-2.2,6,.9,h)}}

const DMF={'0':['01110','10001','10011','10101','11001','10001','01110'],'1':['00100','01100','00100','00100','00100','00100','01110'],'2':['01110','10001','00001','00010','00100','01000','11111'],'3':['11110','00001','00001','01110','00001','00001','11110'],'4':['00010','00110','01010','10010','11111','00010','00010'],'5':['11111','10000','11110','00001','00001','10001','01110'],'6':['00110','01000','10000','11110','10001','10001','01110'],'7':['11111','00001','00010','00100','01000','01000','01000'],'8':['01110','10001','10001','01110','10001','10001','01110'],'9':['01110','10001','10001','01111','00001','00010','01100'],
':':['0','0','1','0','1','0','0'],'-':['000','000','000','111','000','000','000'],'#':['01010','01010','11111','01010','11111','01010','01010'],'b':['10000','10000','10110','11001','10001','10001','11110'],
'A':['01110','10001','10001','11111','10001','10001','10001'],'B':['11110','10001','10001','11110','10001','10001','11110'],'C':['01110','10001','10000','10000','10000','10001','01110'],'D':['11100','10010','10001','10001','10001','10010','11100'],'E':['11111','10000','10000','11110','10000','10000','11111'],'F':['11111','10000','10000','11110','10000','10000','10000'],'G':['01110','10001','10000','10111','10001','10001','01111'],' ':['000','000','000','000','000','000','000']};
const G=c=>DMF[c]||DMF[c.toUpperCase()]||DMF[' '];
const dotsWidth=(s,p)=>[...s].reduce((w,c)=>w+(G(c)[0].length+1)*p,0)-p;
// Raised dot-matrix type for anything that changes. p is the dot pitch in px: keep one pitch per readout size, do not halve it for "detail".
function dots(cv,str,p=7){const f=fit(cv);if(!f)return;const{x,H,d}=f,r=p*.38,y0=(H-7*p)/2,ink=css('--ink');
 const pts=(want,rr)=>{const P=new Path2D();let x0=1;for(const ch of str){const g=G(ch);g.forEach((row,j)=>{for(let i=0;i<row.length;i++)if((row[i]==='1')===want){const px=x0+i*p+r,py=y0+j*p+r;P.moveTo(px+rr,py);P.arc(px,py,rr,0,6.2832)}});x0+=(g[0].length+1)*p}return P};
 const off=pts(false,r*.42);x.save();x.translate(r*.14,r*.14);x.fillStyle=css('--lip');x.fill(off);x.restore();x.fillStyle=css('--pin');x.fill(off);
 const on=pts(true,r);x.save();x.shadowColor=sh(.5);x.shadowBlur=r*.7*d;x.shadowOffsetX=r*.32*d;x.shadowOffsetY=r*.45*d;x.fillStyle=ink;x.fill(on);x.restore();
 x.save();x.translate(-r*.3,-r*.3);x.fillStyle='rgba(255,255,255,.28)';x.fill(pts(true,r*.36));x.restore()}

// Hand-tightened screws: a random angle per corner.
const screws=(root=document)=>root.querySelectorAll('.pnl').forEach(el=>{for(let k=1;k<=4;k++)el.style.setProperty('--s'+k,Math.round(Math.random()*180)+'deg')});

// Drag plus arrow keys. draw(v) repaints, set(v) is your engine. axis 'y' for knobs, 'x' for sliders.
function control(el,{value=0,label,axis='y',draw,set=()=>{}}){let v=value,p0,v0;const put=(n,tell=true)=>{v=Math.max(0,Math.min(1,n));draw(v);el.setAttribute('aria-valuenow',Math.round(v*99));if(tell)set(v)};
 el.tabIndex=0;el.setAttribute('role','slider');el.setAttribute('aria-label',label);el.setAttribute('aria-valuemin',0);el.setAttribute('aria-valuemax',99);el.style.touchAction='none';
 const at=e=>{const r=el.getBoundingClientRect();return(e.clientX-r.left)/r.width};
 el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);if(axis==='x')put(at(e));else{p0=e.clientY;v0=v}});
 el.addEventListener('pointermove',e=>{if(!el.hasPointerCapture(e.pointerId))return;axis==='x'?put(at(e)):put(v0+(p0-e.clientY)/160)});
 el.addEventListener('keydown',e=>{const s={ArrowUp:.02,ArrowRight:.02,ArrowDown:-.02,ArrowLeft:-.02}[e.key];if(s){e.preventDefault();put(v+s)}});
 put(v,false);return{get value(){return v},set value(n){put(n,false)},redraw(){draw(v)}}}

// One accent in, the whole lit palette out. Light through tinted plastic is most saturated at the walls
// and shifts toward yellow (or cyan, for cool accents) where the bulb is strongest, so the hot spot is never just "paler".
function backlight(acc){const[r,g,b]=hex(acc).map(n=>n/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),D=mx-mn,L=(mx+mn)/2;
 let H=0;if(D){H=mx===r?((g-b)/D)%6:mx===g?(b-r)/D+2:(r-g)/D+4;H=(H*60+360)%360}
 const S=D?D/(1-Math.abs(2*L-1)):0,near=t=>((t-H+540)%360)-180,k=Math.abs(near(60))<=Math.abs(near(180))?near(60):near(180),turn=Math.sign(k)*Math.min(Math.abs(k),18);
 const hsl=(h,s,l,a)=>`hsl(${((h%360)+360)%360} ${Math.min(100,s*100)}% ${Math.min(100,l*100)}%${a!=null?' / '+a:''})`,V=Math.min(1,S*1.08);
 const M=L*Math.max(.92-.14*S,L<.5?.92:0),up=f=>M+(1-M)*f;
 const P={acc,'acc-hot':hsl(H+turn*1.15,V*1.15,up(.22)),'acc-hi':hsl(H+turn*.55,V*1.1,up(.09)),'acc-mid':hsl(H+turn*.08,V,M),'acc-edge':hsl(H-turn*.3,V,M*.95),'acc-deep':hsl(H-turn*.55,V*.95,M*.72),'acc-glint':hsl(H+turn,V,.9),'acc-clear':hsl(H+turn,V,.75,0),'acc-shade':hsl(H-turn*.7,V*.9,M*.38,.62)};
 for(const n in P)document.documentElement.style.setProperty('--'+n,P[n]);return P}

// A backlit window: tinted acrylic seated in a hole, one bulb behind its centre. Draws the panel only.
// Draw graphics after it, as their own layer, with line(). Pass a Path2D for a shape that isn't a rectangle.
function lit(x,X,Y,W,H,shape){const P=shape||new Path2D();if(!shape)P.rect(X,Y,W,H);const c=n=>css('--acc-'+n);
 x.save();x.translate(.9,.9);x.strokeStyle=css('--lip');x.lineWidth=1;x.stroke(P);x.restore();
 x.save();x.clip(P);
 x.save();x.translate(X+W/2,Y+H/2);x.scale(W*.62,H*.78);const g=x.createRadialGradient(0,0,0,0,0,1);[[0,'hot'],[.42,'hi'],[.7,'mid'],[1,'edge']].forEach(([o,n])=>g.addColorStop(o,c(n)));x.fillStyle=g;x.fillRect(-2,-2,4,4);x.restore();
 // the walls of the hole: shade falls in from every side, deepest at the top left. Stacked strokes, not shadowBlur, which is
 // too slow to redraw every frame on a phone.
 x.lineJoin='miter';[[0,0,'deep',.11,[11,8.5,6,4,2.2]],[.7,1,'shade',.15,[5,3.4,2,1]]].forEach(([dx,dy,n,al,ws])=>{x.save();x.translate(dx,dy);x.strokeStyle=c(n);x.globalAlpha*=al;ws.forEach(w=>{x.lineWidth=w;x.stroke(P)});x.restore()});
 if(!shape){ // the moulded lip of the acrylic, and the room's light catching it twice
  const i=3;x.lineWidth=.6;x.globalAlpha=.45;x.strokeStyle=c('hi');x.strokeRect(X+i,Y+i,W-i*2,H-i*2);x.globalAlpha=1;
  [[.27,Y+i+2,.17],[.86,Y+H-i-1.6,.1]].forEach(([f,gy,w])=>{x.save();x.translate(X+W*f,gy);x.scale(W*w,1.9);const q=x.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,c('glint'));q.addColorStop(.3,c('glint').replace(')',' / .5)'));q.addColorStop(1,c('clear'));x.fillStyle=q;x.beginPath();x.arc(0,0,1,0,6.2832);x.fill();x.restore()})}
 x.restore();return P}

// A line laid on top of everything, like a wire on the glass: one colour end to end (the panel's ink), with a small
// contact shadow. It never changes what's under it. Draw it last.
function line(x,path,w=1.8){x.save();x.lineCap='butt';x.lineJoin='round';x.strokeStyle=css('--acc-shade');x.translate(.4,1.1);for(const[k,a]of[[2.2,.16],[1.1,.24],[.2,.3]]){x.globalAlpha=a;x.lineWidth=w+k;x.stroke(path)}x.translate(-.4,-1.1);x.globalAlpha=1;x.lineWidth=w;x.strokeStyle=css('--ink');x.stroke(path);x.restore()}
return{fit,knob,slider,dots,dotsWidth,screws,control,backlight,lit,line}})();
