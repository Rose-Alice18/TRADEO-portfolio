/* The Story page film, drawn on a canvas. Everything is a function of one number, T, which follows the scroll:
   0 to 45 (END).
   Words live in StoryFilm.tsx; timing is in CH and in each scene below. */
import { scrollToY } from "./smoothScroll";

export function createStoryFilm({ section: sec, stage, canvas: cv, captions: caps, links, playButton: btn, hint, cardLink, timeline, finale, speed }) {
const g=cv.getContext('2d');
const END=45,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// chapter link (blank = no link of its own), caption in, caption out, resting point
const CH=[['Keta',-1,1.3,0],['Convent',3.5,4.95,4.86],['',5.4,6.95,6.6],["St. Rose's",9.8,11.2,10.9],['Ashesi',12.7,14.1,13.4],['Service',14.9,16.3,15.9],['',17.1,18.2,17.8],['',19.1,20.2,19.8],['',21.1,22.2,21.8],['',23.1,24.2,23.8],['Ventures',25.1,26.2,25.8],['',27,28.1,27.6],['',28.9,29.9,29.4],['',30.7,31.7,31.2],['',32.5,33.5,33],['',34.3,35.3,34.8],['Now',36.1,37.1,36.6],['',38.2,39.3,38.8],['Library',40.3,41.4,41],['Home',43.6,99,45]];
// The book leaving the shelf gets twice the scrolling distance: U is scroll position, T is film time
const SLOW=[41.1,42.8],EXTRA=SLOW[1]-SLOW[0],UEND=END+EXTRA;
const toU=t=>t<=SLOW[0]?t:t>=SLOW[1]?t+EXTRA:t+(t-SLOW[0]),toT=u=>u<=SLOW[0]?u:u>=SLOW[1]+EXTRA?u-EXTRA:SLOW[0]+(u-SLOW[0])/2;
const {PI,sin,cos,min,max,abs,hypot,round}=Math,TAU=PI*2;
const cl=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,ez=k=>k*k*(3-2*k);
const seg=(a,b)=>ez(cl((T-a)/(b-a))),lin=(a,b)=>cl((T-a)/(b-a));
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,k)=>{const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>round(lerp(v,q[i],cl(k))).toString(16).padStart(2,'0')).join('')};
const rnd=n=>{const x=sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let W,H,S,AX,AY,tall,T=0,now=0,grain;

// upright screens: the biggest drawing that fits between each scene's words and the buttons
const room=()=>max(.1,min(W/800,H/1420,...caps.slice(1,-1).map((e,i)=>(H-98-e.offsetTop-e.offsetHeight)/(410+(i==2?515:345)))));
// On small phones the words give way first: a little smaller, then only each scene's first sentence
function fitWords(){
  const want=min(.29,W/800);
  for(const[k,short]of[[1,0],[.93,0],[.87,0],[.93,1],[.87,1],[.8,1]]){stage.style.setProperty('--words',k);stage.toggleAttribute('data-short',!!short);if(!tall||room()>=want)break}
}
function size(){
  W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;const d=min(devicePixelRatio||1,2,Math.sqrt(5.5e6/(W*H)));cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);
  tall=W/H<=1;fitWords();S=tall?room():min(H/1080,W/1600);AX=W*(tall?.5:.7);AY=tall?max(H*.64,H-88-410*S):H*.53;
  if(grain)return;
  const n=document.createElement('canvas');n.width=n.height=256;const c=n.getContext('2d'),im=c.createImageData(256,256);
  for(let i=0;i<65536;i++){const v=rnd(i)*255;im.data.set([v,v,v,30],i*4)}c.putImageData(im,0,0);grain=g.createPattern(n,'repeat');
}
// drawing helpers
const poly=(p,f)=>{g.beginPath();p.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.closePath();if(f){g.fillStyle=f;g.fill()}};
const disc=(x,y,r,f)=>{g.beginPath();g.arc(x,y,max(0,r),0,TAU);g.fillStyle=f;g.fill()};
const path=(d,f,s,w)=>{const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}};
const grad=(y0,y1,...c)=>{const l=g.createLinearGradient(0,y0,0,y1);c.forEach((v,i)=>l.addColorStop(i/(c.length-1),v));return l};
const at=(x,y,s,r,fn)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);fn();g.restore()};
const fill=c=>{g.fillStyle=c;g.fillRect(0,0,W,H)};
const alpha=(a,fn)=>{if(a<=0)return;g.save();g.globalAlpha*=a;fn();g.restore()};

/* ---------- Keta ---------- */
const hor=()=>H*(tall?.66:.6);
function palm(x,y,h,lean,s){
  g.strokeStyle='#2a1440';g.lineCap='round';g.lineWidth=13*s;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+lean*.2,y-h*.6,x+lean,y-h);g.stroke();
  for(let i=0;i<9;i++){const a=-PI+i*PI/8+sin(now*.6+i)*.03,l=(120+rnd(i)*30)*s,ex=x+lean+cos(a)*l,ey=y-h+sin(a)*l*.55+55*s;
    g.beginPath();g.moveTo(x+lean,y-h);g.quadraticCurveTo(x+lean+cos(a)*l*.6,y-h+sin(a)*l*.9-22*s,ex,ey);g.quadraticCurveTo(x+lean+cos(a)*l*.5,y-h+sin(a)*l*.5+6*s,x+lean,y-h);g.fillStyle=i%2?'#0d5c46':'#12805c';g.fill()}
}
function keta(eve){
  const h=hor(),k=eve;
  g.fillStyle=grad(0,h,mix('#1538b8','#3a1a78',k),mix('#2f63e0','#a62a6e',k),mix('#ff9d7a','#ff8a4c',k),'#ffcf6b');g.fillRect(0,0,W,h+2);
  // brushed cloud
  for(let i=0;i<46;i++){const y=h*(.34+rnd(i)*.58),w=(90+rnd(i+50)*330)*S,x=((rnd(i+99)*1.4-.2)*W+now*3*(1+rnd(i)))%(W*1.3)-W*.15;
    g.fillStyle=rnd(i+7)>.5?'#ffd9a040':'#ff7f8f38';g.beginPath();g.ellipse(x,y,w,(3+rnd(i+3)*9)*S,-.01,0,TAU);g.fill()}
  disc(AX+150*S,h-95*S,235*S,'#ffe08a30');disc(AX+150*S,h-95*S,150*S,'#ffd64a');
  // far shore
  g.fillStyle=mix('#5b3f9c','#5a1f62',k);g.beginPath();g.moveTo(0,h);for(let x=0;x<=W;x+=W/40)g.lineTo(x,h-(10+8*sin(x*.013)+5*sin(x*.05))*S);g.lineTo(W,h);g.fill();
  g.fillRect(0,h-1,W,2);for(let i=0;i<11;i++){const x=W*(tall?.02:.44)+i*(38+rnd(i)*16)*S,w=(20+rnd(i+2)*14)*S,q=(11+rnd(i+6)*9)*S,y=h-9*S;g.fillRect(x,y-q,w,q+9*S);poly([[x-4*S,y-q],[x+w/2,y-q-11*S],[x+w+4*S,y-q]],g.fillStyle)}
  g.strokeStyle=k?'#ffe3b0':'#ffffff';g.lineWidth=3*S;g.lineCap='round';for(let i=0;i<7;i++){const x=AX+(-230+i*46+rnd(i)*30)*S+sin(now*.3)*20*S,y=h-(330+sin(i*2)*44)*S,f=sin(now*3+i)*6*S,w=(13+rnd(i+4)*8)*S;g.beginPath();g.moveTo(x-w,y-f);g.quadraticCurveTo(x-w*.4,y-8*S,x,y);g.quadraticCurveTo(x+w*.4,y-8*S,x+w,y-f);g.stroke()}
  // sea
  g.fillStyle=grad(h,H,mix('#3f7fe6','#a83f78',k),mix('#1747c4','#4b2191',k),mix('#0e8f9c','#1c5aa8',k));g.fillRect(0,h,W,H-h);
  for(let i=0;i<150;i++){const d=rnd(i)**1.6,y=h+4+d*(H-h)*.62,w=(16+d*150)*S*(.5+rnd(i+8)),x=rnd(i+20)*W+sin(now*.5+i)*14*S*(1+d);
    const glit=abs(x-(AX+150*S))<(60+d*230)*S;g.fillStyle=glit?'#ffe08acc':rnd(i+4)>.5?'#ffffff2e':'#0b1f7a38';g.beginPath();g.ellipse(x,y,w,(1.4+d*5)*S,0,0,TAU);g.fill()}
}
function shore(){
  const y0=H*(tall?.86:.82),f=(o,a)=>{g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=W/48)g.lineTo(x,y0+o+(sin(x/W*5+.6)*26+sin(x/W*13+now*.5)*4)*S-(x/W)*30*S+a);g.lineTo(W,H);g.closePath()};
  f(-16*S,sin(now*.8)*7*S);g.fillStyle='#ffffffd0';g.fill();f(2*S,0);g.fillStyle='#d99a4a';g.fill();f(18*S,0);g.fillStyle='#f0bd6a';g.fill();
  for(let i=0;i<60;i++){g.fillStyle='#c9883b66';g.beginPath();g.ellipse(rnd(i)*W,y0+(50+rnd(i+9)*170)*S,(6+rnd(i+3)*24)*S,2*S,0,0,TAU);g.fill()}
}
function books(x,y){at(x,y,1,-.12,()=>{for(const[c,a]of[['#b3124f',0],['#ffd64a',11],['#0f8f6c',22]]){g.fillStyle=c;g.beginPath();g.roundRect(-30+a*.3,-30+a,50,64,3);g.fill();g.fillStyle='#fff';g.fillRect(16+a*.3,-26+a,4,56)}})}
function girl(grown){ // seen from behind
  const sw=sin(now*1.3)*3;g.fillStyle='#8a501f55';g.beginPath();g.ellipse(30,4,80,9,0,0,TAU);g.fill();g.lineCap='round';
  if(!grown){
    g.strokeStyle='#4a2618';g.lineWidth=15;g.beginPath();g.moveTo(-15,-62);g.lineTo(-16,0);g.moveTo(15,-62);g.lineTo(16,0);g.stroke();
    path(`M-28 -168Q0 -180 28 -168L${50+sw} -56Q0 -44 ${-50+sw} -56Z`,'#ffffff');path(`M-24 -132L-36 -128L${-50+sw} -56Q0 -44 ${50+sw} -56L36 -128L24 -132Z`,'#1c3fc4');
    g.lineWidth=12;g.beginPath();g.moveTo(-28,-158);g.quadraticCurveTo(-56,-130,-46,-104);g.moveTo(28,-158);g.quadraticCurveTo(50,-126,46,-88);g.stroke();books(-50,-104);g.lineWidth=12;g.strokeStyle='#4a2618';g.beginPath();g.moveTo(-46,-104);g.lineTo(-62,-84);g.stroke();
    g.fillStyle='#4a2618';g.fillRect(-9,-188,18,20);disc(0,-210,28,'#4a2618');g.beginPath();g.arc(0,-213,29,PI*.96,PI*2.04);g.bezierCurveTo(28,-190,-28,-190,-29,-210);g.fillStyle='#160a14';g.fill();
  }else{
    path('M-30 -132L-36 0L-6 0L0 -100L6 0L36 0L30 -132Z','#160a1c');path('M-36 -236Q0 -250 36 -236L31 -126L-31 -126Z','#fff');path('M-25 -242L-32 -124L32 -124L25 -242Q0 -224 -25 -242Z','#241533');
    g.strokeStyle='#fff';g.lineWidth=19;g.beginPath();g.moveTo(-34,-226);g.quadraticCurveTo(-62,-190,-38,-154);g.moveTo(34,-226);g.quadraticCurveTo(62,-190,38,-154);g.stroke();
    g.fillStyle='#4a2618';g.fillRect(-9,-262,18,24);disc(0,-280,27,'#4a2618');disc(0,-285,30,'#160a14');disc(8,-318,24,'#160a14');
    g.strokeStyle='#3b2434';g.lineWidth=2.5;books(-52,-168);g.strokeStyle='#fff';g.lineWidth=17;g.beginPath();g.moveTo(-44,-208);g.quadraticCurveTo(-64,-184,-54,-160);g.stroke();disc(-54,-154,9,'#4a2618');g.strokeStyle='#3b2434';g.lineWidth=2.5;for(let i=-3;i<4;i++){g.beginPath();g.moveTo(i*8,-262);g.quadraticCurveTo(i*10,-290,6+i*3,-306);g.stroke()}
    g.strokeStyle='#160a14';g.lineWidth=7;g.beginPath();g.moveTo(24,-290);g.quadraticCurveTo(36,-250,26,-206);g.stroke();
  }
}

/* ---------- waves that straighten into the lines of a page ---------- */
const PW=462,PH=630,NY=15; // page size and ruled lines
const coverZ=()=>max(W/PW,H/PH)*1.03;
function pageAt(){const k=seg(2.95,3.8);return{x:lerp(W/2,AX,k),y:lerp(H/2,AY,k),s:lerp(coverZ(),S*1.02,k),r:lerp(0,.07,k)}}
function waves(k,eve){ // k: 0 is the sea, 1 is a sheet of lined paper filling the screen
  const Z=coverZ(),h=hor(),y1=H*(tall?.85:.8),f=ez(cl((k-.55)/.45)),e=ez(k);if(k<=0)return;
  if(f>0)alpha(f,()=>fill('#f4f7ff'));
  g.lineCap='round';g.strokeStyle=mix(eve?'#ffe9c0':'#ffffff','#9db8ee',f);
  for(let j=0;j<=NY;j++){const v=j/NY,a=lerp(h+8*S,y1,v**1.4),b=H/2+(v-.5)*PH*Z,amp=(5+v*17)*S*(1-e)*(1+3*e),len=(46+v*110)*S*(1+e*2.4);
    g.lineWidth=lerp((1.6+v*4.4)*S,1.3*Z*.84,e);g.globalAlpha=cl(k*5);g.beginPath();for(let i=0;i<=90;i++){const x=W*i/90;g.lineTo(x,lerp(a,b,e)+sin(x/len+now*1.3+j*1.7)*amp)}g.stroke()}
  g.globalAlpha=1;
}
function ruled(x,y,w,h){ // the squared paper, in page units
  g.fillStyle='#f4f7ff';g.fillRect(x,y,w,h);g.strokeStyle='#9db8ee';g.lineWidth=1.3;g.beginPath();
  for(let j=0;j<=NY;j++){const q=-PH/2+j*PH/NY;g.moveTo(-PW/2,q);g.lineTo(PW/2,q)}g.stroke();
}
const LINES=['Roseline Dzidzeme','Tsatsu','Keta Convent Girls'];
function writing(){
  const k=lin(3.8,4.55)*LINES.length;g.fillStyle='#1c3fc4';g.font='500 56px Caveat, cursive';g.textBaseline='alphabetic';let tip=null;
  g.strokeStyle='#e84a5f';g.lineWidth=1.6;alpha(seg(3,3.5),()=>{g.beginPath();g.moveTo(-168,-PH/2);g.lineTo(-168,PH/2);g.stroke()});
  LINES.forEach((l,i)=>{const q=cl(k-i),w=min(365,g.measureText(l).width),y=-153+i*84;if(q<=0)return;g.save();g.beginPath();g.rect(-160,y-60,(w+10)*q,90);g.clip();g.fillText(l,-150,y,365);g.restore();if(q<1)tip=[-150+w*q,y-8+sin(q*60)*9]});
  const st=lin(4.62,4.78);if(st>0)alpha(min(1,st*2),()=>at(20,190,lerp(1.8,1,ez(st)),-.14,()=>{g.strokeStyle=g.fillStyle='#c4123f';g.lineWidth=6;g.beginPath();g.roundRect(-168,-52,336,104,12);g.stroke();g.lineWidth=2;g.beginPath();g.roundRect(-157,-41,314,82,7);g.stroke();g.font='600 37px Inter, sans-serif';g.textAlign='center';g.fillText('Library Prefect',0,13,290);g.textAlign='start'}));
  return tip||(k<=0?[-150,-150]:[lerp(90,330,seg(4.5,4.7)),lerp(10,60,seg(4.5,4.7))]);
}
function pencil(x,y,a){at(x,y,1.05,a,()=>{g.fillStyle='#00000026';poly([[8,10],[250,40],[250,62],[14,16]],'#00000026');
  poly([[0,0],[34,-13],[34,13]],'#f3cf9b');poly([[0,0],[12,-4.6],[12,4.6]],'#1b1238');g.fillStyle='#d81e5b';g.fillRect(34,-13,210,9);g.fillStyle='#f0447c';g.fillRect(34,-4,210,9);g.fillStyle='#a8103f';g.fillRect(34,5,210,8);g.fillStyle='#c9ced8';g.fillRect(244,-13,18,26);g.fillStyle='#ff9db3';g.beginPath();g.roundRect(262,-13,24,26,7);g.fill()})}
function desk(){
  const y=lerp(0,H*1.25,seg(7.95,8.9));g.save();g.translate(0,y);
  g.fillStyle='#f5a623';g.fillRect(0,0,W,H);
  for(let i=0;i<70;i++){g.fillStyle=rnd(i)>.5?'#e8931466':'#ffc04d59';g.beginPath();g.ellipse(rnd(i+5)*W,rnd(i+30)*H,(120+rnd(i+2)*420)*S,(1.5+rnd(i+6)*5)*S,.008,0,TAU);g.fill()}
  g.fillStyle='#b96510';g.fillRect(0,-26*S,W,26*S);g.fillStyle='#ffd27a';g.fillRect(0,0,W,5*S);
  const bk=(x,y,a,w,h,c,d)=>at(x,y,1,a,()=>{g.fillStyle='#7a3c0038';g.fillRect(-w/2+14,-h/2+16,w,h);g.fillStyle='#fff';g.fillRect(-w/2+5,-h/2+7,w,h);g.fillStyle=c;g.beginPath();g.roundRect(-w/2,-h/2,w,h,5);g.fill();g.fillStyle=d;g.fillRect(-w/2,-h/2,20,h);g.fillStyle='#ffffffd8';g.fillRect(-w*.22,-h*.3,w*.55,h*.15);g.fillRect(-w*.12,h*.28,w*.35,6)});
  at(AX,AY,S,0,()=>{bk(385,-250,.22,250,340,'#0f8f6c','#0a6b51');bk(395,70,-.1,240,320,'#1c3fc4','#142f96');bk(370,350,.16,250,330,'#b3124f','#860b39');bk(tall?-370:-350,330,-.3,210,290,'#6a2f9e','#4c1f77')});
  g.restore();return y;
}
function rosette(c,k){at(0,0,lerp(.2,1,ez(cl(k*1.3)))*(1+sin(cl(k)*PI)*.18),(1-k)*1.2,()=>{poly([[-26,20],[-44,112],[-22,98],[-6,114],[2,20]],mix(c,'#1b1238',.3));poly([[26,20],[44,112],[22,98],[6,114],[-2,20]],mix(c,'#1b1238',.15));
  for(let i=0;i<14;i++){const a=i*TAU/14;disc(cos(a)*44,sin(a)*44,15,c)}disc(0,0,46,c);disc(0,0,34,'#fff6dc');at(0,0,.6,0,()=>{const p=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?18:42;p.push([cos(a)*q,sin(a)*q])}poly(p,c)})})}
function community(){
  const a=seg(5,5.45),o=seg(6.75,7.05);if(a<=0||o>=1)return;
  at(AX+o*W*.9,AY-(1-a)*H*1.2,S,lerp(-.5,-.05,a)+o*.4,()=>{
    g.fillStyle='#7a3c0040';g.fillRect(-222,-272,480,600);g.fillStyle='#fff';g.fillRect(-232,-290,476,596);g.fillStyle='#1c3fc4';g.beginPath();g.roundRect(-240,-300,476,596,8);g.fill();g.fillStyle='#142f96';g.fillRect(-240,-300,42,596);
    g.strokeStyle='#ffd64a';g.lineWidth=4;g.strokeRect(-172,-272,380,540);g.fillStyle='#fff';g.textAlign='center';g.font='300 62px Newsreader, serif';['Keta','Community','Library'].forEach((t,i)=>g.fillText(t,18,-176+i*64));g.textAlign='start';
    [[-86,96,'#e8344e'],[124,96,'#0f9f76'],[18,170,'#f28a1c']].forEach((v,i)=>{const k=lin(5.4+i*.28,5.75+i*.28);if(k>0)at(v[0],v[1]-20,.95,0,()=>rosette(v[2],k))})});
}
function sheet(){
  const p=pageAt(),q1=seg(7.05,7.45),q2=seg(7.45,7.95),fly=lin(7.95,9.2),f=ez(fly);
  let {x,y,s,r}=p;const mouth=[AX,AY+36*S];
  if(fly>0){const B=[[x,y],[W*(tall?-.1:.02),H*.02],[AX,-H*.22],mouth],b=(k,i)=>(1-k)**3*B[0][i]+3*(1-k)**2*k*B[1][i]+3*(1-k)*k*k*B[2][i]+k**3*B[3][i];
    x=b(f,0);y=b(f,1);const e=.01,x2=b(min(1,f+e),0),y2=b(min(1,f+e),1),x1=b(max(0,f-e),0),y1=b(max(0,f-e),1),a=Math.atan2(y2-y1,x2-x1)+PI/2;
    r=lerp(r,a,ez(cl(fly*5)));s=S*lerp(1.02,.1,ez(cl(fly*1.05)));
    g.setLineDash([2,16*S]);g.lineCap='round';g.lineWidth=4*S;g.strokeStyle='#ffffffb0';g.beginPath();for(let i=0;i<=40;i++){const k=lerp(max(0,f-.42),f,i/40);g.lineTo(b(k,0),b(k,1))}g.stroke();g.setLineDash([])}
  at(x,y,s,r,()=>{
    const w=PW/2,h=PH/2;let tip;
    if(q2<=0){
      const sh=seg(3,3.7);if(sh>0){g.fillStyle='#7a3c0033';g.fillRect(-w+14*sh,-h+18*sh,PW,PH)}
      g.save();if(q1>0){poly([[0,-h],[w,-h+w],[w,h],[-w,h],[-w,-h+w]]);g.clip()}ruled(-w,-h,PW,PH);tip=writing();g.restore();
      if(q1>0)for(const m of[-1,1]){const c=cos(PI*q1),cx=m*w/2*(1+c),cy=-h+w/2-w/2*c;poly([[0,-h],[m*w,-h+w],[cx,cy]],c>0?'#e6ecfb':m<0?'#dfe7fb':'#cfdaf6')}
      alpha(1-seg(6.98,7.1),()=>pencil(tip[0],tip[1],-.75+sin(T*50)*.03*(T<4.9)));
    }else{
      const v=(a,b,c,d)=>[lerp(a,c,q2),lerp(b,d,q2)];
      for(const m of[-1,1]){
        const top=v(0,-h,0,-300),sho=v(m*w,-h+w,m*104,-52),low=v(m*w,h,m*236,250),inn=v(m*w*.4,h,m*44,214),mid=v(0,h,0,290);
        poly([top,sho,low,inn],m<0?'#ffffff':'#dbe4fb');poly([top,inn,mid],m<0?mix('#f4f7ff','#a9bdf0',q2):mix('#f4f7ff','#6f8edb',q2));
        alpha(1-q2,()=>poly([top,sho,[0,-h+w]],m<0?'#dfe7fb':'#cfdaf6'))}
    }});
}

/* ---------- the flask and the rose ---------- */
function lab(){
  g.fillStyle=grad(0,H,'#063b33','#0b5a48','#0a4a3f');g.fillRect(0,0,W,H);
  for(let i=0;i<64;i++){const e=rnd(i),side=rnd(i+3),x=side<.5?rnd(i+8)*W:(rnd(i+9)<.5?W*(e*.06):W*(1-e*.09)),y=side<.5?-H*.02+e*H*.1:rnd(i+11)*H*.8,l=(90+rnd(i+1)*130)*S,a=rnd(i+2)*TAU+sin(now*.4+i)*.04;
    at(x,y,1,a,()=>{g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(0,-l*.42,l,0);g.quadraticCurveTo(0,l*.42,-l,0);g.fillStyle=['#0f7558','#138a63','#0a5f4b','#07493d'][i%4];g.fill();g.strokeStyle='#ffffff14';g.lineWidth=2*S;g.beginPath();g.moveTo(-l,0);g.lineTo(l,0);g.stroke()})}
  const y=AY+400*S;g.fillStyle='#e8eefc';g.fillRect(0,y,W,H-y);g.fillStyle='#b8c6ea';g.fillRect(0,y,W,9*S);
}
const PET=[];[[8,178,'#7f0b36'],[7,146,'#a5114a'],[6,112,'#c81a5c'],[5,80,'#e23470'],[4,50,'#f05a8b']].forEach(([n,r,c],k)=>{for(let i=0;i<n;i++)PET.push([i/n*TAU+k*.55,r,c,TAU/n*.86,k])});
function rose(b){
  for(const[a,r,c,w,k]of PET){const q=ez(cl(b*1.9-(4-k)*.2)),R=r*lerp(.12,1,q),a2=a+(1-q)*1.6;if(q<=0)continue;
    g.save();g.rotate(a2);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(R*.35,-R*w*.75,R*.98,-R*w*.72,R*1.02,-R*.08);g.bezierCurveTo(R*1.0,R*w*.72,R*.35,R*w*.75,0,0);
    const l=g.createRadialGradient(0,0,R*.15,0,0,R*1.05);l.addColorStop(0,mix(c,'#3a0420',.55));l.addColorStop(.75,c);l.addColorStop(1,mix(c,'#ffd3df',.42));g.fillStyle=l;g.fill();g.strokeStyle='#4a062833';g.lineWidth=2;g.stroke();g.restore()}
  g.strokeStyle='#8f0d3d';g.lineCap='round';g.lineWidth=5;g.beginPath();for(let i=0;i<40;i++){const a=i*.34,r=2+i*.72*cl(b*1.4);g.lineTo(cos(a)*r,sin(a)*r)}g.stroke();
}
const ROSE=-240;
const icon=n=>{g.lineCap=g.lineJoin='round';g.strokeStyle=g.fillStyle='#fff';g.lineWidth=6;({
  pen(){at(0,0,1,-.75,()=>{poly([[-44,0],[-24,-13],[-24,13]],'#fff');g.fillRect(-19,-13,50,26);g.fillRect(36,-13,11,26)})},
  palette(){g.beginPath();g.ellipse(0,0,42,34,0,0,TAU);g.fill();[[-20,-10,'#b3124f'],[2,-18,'#ffb81f'],[22,-6,'#1c3fc4'],[-18,12,'#0f8f6c']].forEach(a=>disc(a[0],a[1],7,a[2]));disc(16,16,9,'#6a2f9e')},
  music(){for(const x of[-22,20]){g.beginPath();g.ellipse(x-8,24,13,10,-.3,0,TAU);g.fill()}path('M-18 22L-18 -26L24 -36L24 20',null,'#fff',7)},
  star(){const p=[];for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?19:44;p.push([cos(a)*q,sin(a)*q+3])}poly(p,'#fff')},
  heart(){path('M0 38C-62 -2 -44 -42 -20 -36Q-6 -34 0 -18Q6 -34 20 -36C44 -42 62 -2 0 38Z','#fff')},
  book(){path('M-3 28Q-26 14 -48 22L-48 -26Q-24 -34 -3 -20ZM3 28Q26 14 48 22L48 -26Q24 -34 3 -20Z','#fff')},
  sprout(){path('M0 40L0 -4',null,'#fff',8);path('M0 4Q-48 6 -44 -34Q-4 -34 0 4ZM0 -8Q0 -44 42 -42Q42 -6 0 -8Z','#fff')},
  lead(){disc(0,-20,15,'#fff');path('M-26 34Q-26 0 0 0Q26 0 26 34Z','#fff');for(const m of[-1,1]){disc(m*36,-6,10,'#ffffffb0');path(`M${m*36-15} 34Q${m*36} 4 ${m*36+15} 34Z`,'#ffffffb0')}}})[n]()};
function badge(x,y,q,c,n,label,k,gap=0){if(k<=0)return;at(x,y,1,0,()=>{at(0,0,q/80*lerp(.4,1,ez(cl(k*1.4))),(1-k)*-.6,()=>{disc(0,0,80,c);icon(n)});
  alpha(cl(k*2-1),()=>{const z=max(25,(tall?11:13)/S);g.font=`600 ${z}px Inter, sans-serif`;g.fillStyle='#fff';g.textAlign='center';label.split('|').forEach((t,i)=>g.fillText(t,0,q+gap+(tall?46:42)+i*z*1.2));g.textAlign='start'})})}
function flask(){
  const dip=seg(9.1,9.5),gr=seg(9.25,10.1),bl=seg(9.6,10.5),z=seg(11.15,12),sc=S*lerp(1,15,z**1.5);
  g.save();const fx=lerp(AX,W/2,z),fy=lerp(AY+ROSE*S,H/2,z);g.translate(fx,fy);g.scale(sc,sc);g.rotate(z*.35);g.translate(0,-ROSE);
  // construction lines: a botanist's drawing
  alpha(seg(10,10.6)*(1-z),()=>{g.strokeStyle='#ffffff5e';g.lineWidth=1.6;for(const r of[206,240]){g.beginPath();g.arc(0,ROSE,r,-PI/2,-PI/2+TAU*seg(10,10.7));g.stroke()}
    for(let i=0;i<24;i++){const a=i*TAU/24,o=i%6?250:268;g.beginPath();g.moveTo(cos(a)*240,ROSE+sin(a)*240);g.lineTo(cos(a)*o,ROSE+sin(a)*o);g.stroke()}});
  const top=lerp(250,ROSE,gr);g.strokeStyle='#2fa86f';g.lineCap='round';g.lineWidth=13;g.beginPath();g.moveTo(0,330);g.quadraticCurveTo(-16,lerp(300,60,gr),0,top);if(gr>0)g.stroke();
  for(const[m,y]of[[-1,-8],[1,-52]])at(-6,y,gr**3,0,()=>path(`M0 0Q${m*60} -84 ${m*142} -52Q${m*92} 14 0 0`,m<0?'#2fa86f':'#1f8a5a'));
  const body='M-38 30L-38 160L-176 366Q-188 396 -152 396L152 396Q188 396 176 366L38 160L38 30Z';g.save();g.clip(new Path2D(body));
  g.fillStyle='#ffffff1f';g.fillRect(-200,0,400,400);const ly=228+sin(now*1.6)*2;g.fillStyle=mix('#7fd6e8','#ff5c93',dip);g.globalAlpha=.82;g.beginPath();g.moveTo(-220,ly);for(let x=-220;x<=220;x+=20)g.lineTo(x,ly+sin(x*.05+now*2)*(3+14*sin(dip*PI)));g.lineTo(220,420);g.lineTo(-220,420);g.fill();
  g.globalAlpha=.5;for(let i=0;i<14;i++){const k=(rnd(i)+now*.1)%1;disc((rnd(i+4)-.5)*220,390-k*150,3+rnd(i+6)*6,'#fff')}g.restore();
  path(body,null,'#eaf6ff',6);path('M-50 28L50 28',null,'#eaf6ff',12);path('M-120 330L-58 236',null,'#ffffffa0',10);
  for(let i=0;i<4;i++)path(`M${66+i*24} ${262+i*32}h-26`,null,'#ffffffb0',4);
  alpha(1-z*3,()=>[[-315,-420,'#1c3fc4','pen','Graphic designer|Child Rights Club'],[315,-420,'#6a2f9e','palette','Vice president|Arts Club'],[-315,-70,'#d9720f','music','Live band'],[315,-70,'#b3124f','star','Best student|Creative Arts']].forEach((b,i)=>badge(tall?b[0]*.87:b[0],i<2?(tall?-455:-392):b[1],58,b[2],b[3],b[4],lin(10+i*.12,10.45+i*.12))));
  if(bl>0)at(0,ROSE,1,sin(now*.5)*.02,()=>rose(bl));
  g.restore();
}

/* ---------- petals flatten into the hills of Berekuso ---------- */
const HILL=[['#e23470','#7d6bc9',.47,26],['#c81a5c','#4f8f9e',.53,46],['#a5114a','#1f9a6d',.61,52],['#d42566','#12805c',.71,36],['#8f0d3d','#0d684d',.82,30],['#6d082f','#084b3b',.93,22]];
const hillY=(i,x)=>{const[, ,b,a]=HILL[i],u=(x-AX)/W;return H*(b+(tall?.09:0))-a*S*(i==2?2.7*Math.exp(-((u*3.4)**2)):1.2*sin(u*(4+i*1.3)+i*2.1)+.5*sin(u*11+i))};
function campus(x,y){at(x,y,S,0,()=>{
  const lit=seg(12.9,13.6);const block=(x,w,h,n)=>{g.fillStyle='#fff4ea';g.fillRect(x,-h,w,h+34);g.fillStyle='#b9371f';poly([[x-9,-h],[x+w+9,-h],[x+w-8,-h-21],[x+8,-h-21]],'#c2452b');const s=w/n;for(let i=0;i<n;i++){const X=x+s*(i+.5),r=s*.29;g.beginPath();g.moveTo(X-r,2);g.lineTo(X-r,-h*.45);g.arc(X,-h*.45,r,PI,0);g.lineTo(X+r,2);g.fillStyle=mix('#5a2a55','#ffd64a',cl(lit*n*1.4-i*.7));g.fill()}g.fillStyle='#0000001a';g.fillRect(x,-h,w,6)};
  block(-215,120,62,4);block(95,130,62,4);block(-92,184,92,5);
  for(const[a,r]of[[-240,26],[246,30],[-104,20],[90,18],[280,20]]){g.fillStyle='#5a3320';g.fillRect(a-3,-22,6,34);disc(a,-36,r,'#0f7a55');disc(a-r*.3,-44,r*.55,'#2fa86f')}})}
function hills(){
  const inn=seg(11.6,12.1),k=seg(12,12.75),out=seg(14.05,14.95);if(inn<=0)return;
  if(k>0){const l=grad(0,H*.7,mix('#4a1d8a','#3b1248',out),mix('#d9407f','#3b1248',out),mix('#ffb27a','#3b1248',out));g.fillStyle=l;g.fillRect(0,0,W,H);
    alpha(1-out,()=>{disc(AX+230*S,H*(tall?.5:.36)+out*300,250*S,'#ffe08a2e');disc(AX+230*S,H*(tall?.5:.36)+out*300,120*S,'#ffd64a')})}
  HILL.forEach(([c,c2],i)=>{const e=cl(inn*2.2-i*.24),dn=ez(e);g.beginPath();g.moveTo(-5,H+5);
    for(let j=0;j<=60;j++){const x=W*j/60,u=j/30-1+(i%2?.22:-.22),pet=H*(-.35+i*.2)+u*u*H*(.42+i*.05)+(1-dn)*H*1.6;g.lineTo(x,lerp(pet,hillY(i,x),k)+out*H*(.65+i*.08))}
    g.lineTo(W+5,H+5);g.closePath();const cc=k<.5?mix(c,'#8a3aa0',k*2):mix('#8a3aa0',c2,k*2-1);g.fillStyle=grad(H*(k<.5?i*.13:HILL[i][2]-.06),H*(k<.5?.5+i*.13:HILL[i][2]+.22),mix(cc,'#ffe3d0',.32),cc);g.fill();
    if(i==2&&k>.3)alpha(seg(12.3,12.8),()=>campus(AX,hillY(2,AX)+6*S+out*H*.8));
    if(k>.6&&i>2)alpha(seg(12.5,13)*(1-out),()=>{for(let n=0;n<26;n++){const x=rnd(n+i*40)*W,y=hillY(i,x)+(14+rnd(n+i*9)*50)*S+out*H*(.65+i*.08),r=(8+rnd(n)*13)*S;disc(x,y,r,mix(c2,'#04352b',.35));disc(x-r*.3,y-r*.35,r*.6,mix(c2,'#7be0a0',.28))}});
  });
}

/* ---------- one line: road, loops, basin, twine, pulse, route, snowflake, bubble, video frame, mat ---------- */
const N=240,L={};
const sample=pts=>{const d=[0];for(let i=1;i<pts.length;i++)d[i]=d[i-1]+hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);const o=[];let j=1;for(let i=0;i<N;i++){const q=d[d.length-1]*i/(N-1);while(j<pts.length-1&&d[j]<q)j++;const k=(q-d[j-1])/((d[j]-d[j-1])||1);o.push([lerp(pts[j-1][0],pts[j][0],k),lerp(pts[j-1][1],pts[j][1],k)])}return o};
const curve=(P,closed)=>{const o=[],n=P.length;for(let i=0;i<(closed?n:n-1);i++)for(let k=0;k<20;k++){const q=j=>closed?P[(j+n)%n]:P[cl(j,0,n-1)],a=q(i-1),b=q(i),c=q(i+1),d=q(i+2),t=k/20;o.push([0,1].map(z=>.5*(2*b[z]+(c[z]-a[z])*t+(2*a[z]-5*b[z]+4*c[z]-d[z])*t*t+(3*b[z]-a[z]-3*c[z]+d[z])*t**3)))}o.push(closed?P[0]:P[n-1]);return o};
L.pulse=sample([[-420,60],[-250,60],[-215,20],[-180,60],[-130,60],[-95,100],[-40,-210],[25,215],[70,60],[130,60],[175,0],[220,60],[440,60]]);
{const p=[],w=350,h=250,r=80,c=(x,y,a)=>{for(let i=0;i<=12;i++)p.push([x+cos(a+i*PI/24)*r,y+sin(a+i*PI/24)*r])};p.push([-170,h-20]);c(-w+r,h-20-r,PI/2);c(-w+r,-h+r,PI);c(w-r,-h+r,-PI/2);c(w-r,h-20-r,0);p.push([-60,h-20],[-215,h+95],[-170,h-20]);L.bubble=sample(p)}
const LOOP=[[-205,-195],[205,-195],[205,185],[-205,185]];
{const p=[[-480,-95]];LOOP.forEach(([x,y],n)=>{for(let i=0;i<=48;i++){const a=PI/2+(n<2?-1:1)*i/48*TAU;p.push([x+cos(a)*100,y+sin(a)*100])}if(n==1)for(let i=0;i<=20;i++){const a=-PI/2+i/20*PI;p.push([250+cos(a)*140,95+sin(a)*190])}});p.push([-480,285]);L.loops=sample(p)}
L.bowl=sample([[-300,44],[300,44],[290,74],[250,84],[215,204],[180,239],[-180,239],[-215,204],[-250,84],[-290,74],[-300,44]]);
{const p=[];for(let i=0;i<6;i++){const a=i*TAU/6-PI/2,q=(d,o)=>[cos(a)*d+cos(a+o)*(o?80:0),sin(a)*d+sin(a+o)*(o?80:0)];p.push([0,0],q(120,0),q(120,.8),q(120,0),q(120,-.8),q(120,0),q(205,0),q(205,.8),q(205,0),q(205,-.8),q(205,0),q(300,0),[0,0])}L.flake=sample(p)}
{const p=[],w=200,h=330,q=46,c=(x,y,a)=>{for(let i=0;i<=8;i++)p.push([x+cos(a+i*PI/16)*q,y+sin(a+i*PI/16)*q])};c(-w+q,-h+q,PI);c(w-q,-h+q,-PI/2);c(w-q,h-q,0);c(-w+q,h-q,PI/2);p.push(p[0]);L.phone=sample(p)}
L.board=sample([[-345,-260],[345,-260],[345,170],[-345,170],[-345,-260]]);
{const p=[];for(let i=0;i<=80;i++){const t=PI+i/80*TAU,x=16*sin(t)**3,y=-(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t));p.push([x*19.5,y*19.5-20])}L.heart=sample(p)}
{const p=[[0,-300]];for(let i=0;i<=50;i++){const a=-PI*.2+i/50*PI*1.4;p.push([cos(a)*215,80+sin(a)*215])}p.push([0,-300]);L.drop=sample(p)}
L.env=sample([[-330,-60],[-330,290],[330,290],[330,-60],[0,140],[-330,-60],[330,-60]]);
L.mat=sample([[-340,-300],[340,-300],[340,300],[-340,300],[-340,-300]]);
const STOP=[[-330,-150],[-120,-290],[130,-200],[340,-270],[330,20],[90,60],[250,270],[-60,290],[-330,210],[-150,30]];
L.route=sample(curve(STOP,true));
L.twine=sample(curve([[-120,215],[-60,110],[0,0],[-62,-92],[-150,-138],[-188,-84],[-96,-22],[0,0],[96,-22],[188,-84],[150,-138],[62,-92],[0,0],[60,110],[140,205]]));
const roadPt=u=>{const y0=hillY(2,AX)+8*S,y=lerp(y0,H+30,u**1.25);return[AX+sin(u*8.4)*lerp(20,(tall?300:330),u)*S-u*60*S,y]};
const MORPH=[[14.05,14.95,'loops'],[16.4,17.1,'board'],[18.4,19.1,'bowl'],[20.4,21.1,'drop'],[22.4,23.1,'heart'],[24.4,25.1,'env'],[26.4,27.1,'twine'],[28.2,28.9,'pulse'],[30,30.7,'route'],[31.8,32.5,'flake'],[33.6,34.3,'bubble'],[35.4,36.1,'phone'],[37.2,37.85,'mat']];
const hold=(n,o=0)=>{const i=MORPH.findIndex(m=>m[2]==n),m=MORPH[i],x=MORPH[i+1];return seg(m[0]+o,m[1])*(x?1-seg(x[0],x[1]):1)};
function board(){ // teaching at Twafoman, seen before the line is drawn round it
  const k=hold('board',.3);if(k<=0)return;alpha(k,()=>at(AX,AY,S,0,()=>{
    g.fillStyle='#00000030';g.fillRect(-335,-245,710,440);g.fillStyle='#0d5c46';g.fillRect(-345,-260,690,430);
    for(let i=0;i<16;i++){g.fillStyle='#ffffff0a';g.beginPath();g.ellipse((rnd(i)-.5)*560,-45+(rnd(i+4)-.5)*330,120,16,-.2,0,TAU);g.fill()}
    g.fillStyle='#fff';g.font='500 66px Caveat, cursive';const q=lin(16.95,17.75)*4;['Essay writing','1. Plan it','2. Write it','3. Read it again'].forEach((t,i)=>{const z=cl(q-i);if(z>0){g.save();g.beginPath();g.rect(-120,-250+i*92,460*z,92);g.clip();g.fillStyle=i?'#fff':'#ffd64a';g.fillText(t,-100,-186+i*92);g.restore()}});
    g.fillStyle='#d9a566';g.fillRect(-360,170,720,16);at(-215,440,1.42,0,()=>girl(true))}))}
function envelope(){ // a decorated page rises out of its envelope
  const k=hold('env',.2),up=seg(24.9,25.4);if(k<=0)return;alpha(k,()=>at(AX,AY,S,0,()=>{
    g.fillStyle='#d98f3a';g.fillRect(-330,-60,660,350);
    at(0,lerp(160,-90,up),1,.025,()=>{g.fillStyle='#fffaf0';g.fillRect(-265,-300,530,560);g.strokeStyle='#e7a0b8';g.lineWidth=2;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-190,-120+i*48);g.lineTo(190,-120+i*48);g.stroke()}
      const fl=(x,y,z,c)=>at(x,y,z,x,()=>{for(let i=0;i<6;i++){const a=i*TAU/6;disc(cos(a)*24,sin(a)*24,17,c)}disc(0,0,13,'#ffd64a')});
      path('M-245 200Q-250 -60 -215 -240M245 200Q250 -60 215 -240M-200 -262Q0 -290 200 -262',null,'#2c9a63',6);for(let i=0;i<10;i++){const m=i%2?1:-1,y=170-(i>>1)*84;path(`M${m*245} ${y}q${-m*34} -30 ${-m*40} -2q${m*18} 18 ${m*40} 2Z`,'#2c9a63')}
      fl(-218,-248,1.25,'#d81e5b');fl(218,-248,1.25,'#6a2f9e');fl(-110,-276,.75,'#ff8a5c');fl(110,-276,.75,'#1c5fe0');fl(0,-282,.95,'#f0447c');fl(-248,10,.7,'#1c5fe0');fl(248,10,.7,'#ff8a5c');
      g.fillStyle='#b3124f';g.font='500 58px Caveat, cursive';g.fillText('Shout out to you!',-185,-134,370)});
    poly([[-330,-60],[0,140],[330,-60],[330,290],[-330,290]],'#f2b45c');poly([[-330,290],[0,152],[330,290]],'#e9a245');
    g.save();g.beginPath();g.rect(-330,250,660,40);g.clip();for(let i=0;i<24;i++){g.fillStyle=i%3?i%3==1?'#fff':'#1c3fc4':'#d81e5b';poly([[-340+i*30,290],[-325+i*30,290],[-310+i*30,262],[-325+i*30,262]],g.fillStyle)}g.restore();
  }))}
function line(){
  const a=seg(12.6,13.5),f=seg(37.85,38.2),b=seg(14.05,14.95),thin=seg(13.95,14.3);if(a<=0||f>=1)return;
  const pts=[],n=round(N*a),ms=MORPH.map(m=>[seg(m[0],m[1]),L[m[2]]]).filter(m=>m[0]>0),tw=hold('twine');
  for(let i=0;i<n;i++){const u=i/(N-1);let p=roadPt(u);
    for(const[k,s]of ms){const w=k<1?sin(k*PI)*46*S*sin(u*9+k*5):0;p=[lerp(p[0],AX+s[i][0]*S,k)+w*.5,lerp(p[1],AY+s[i][1]*S,k)+w]}
    pts.push([p[0],p[1],lerp(5+u*u*96,9,thin)*S])}
  g.save();g.globalAlpha=1-f;g.lineCap=g.lineJoin='round';const col=mix(mix('#ffe9c9','#ffffff',b),'#f3d9a8',tw),all=()=>{g.beginPath();pts.forEach(p=>g.lineTo(p[0],p[1]))};
  const sh=max(hold('bowl'),hold('bubble'),hold('phone'),hold('drop'),hold('heart')*.6);if(sh>0){all();g.save();g.globalAlpha*=sh*.2;g.fillStyle='#fff';g.fill();g.restore()}
  if(b>=1){all();if(tw>.5){g.save();g.strokeStyle='#6d3d1666';g.lineWidth=13*S;g.translate(3*S,6*S);g.stroke();g.restore()}g.strokeStyle=col;g.lineWidth=9*S;g.stroke()}
  else for(let i=1;i<n;i++){g.strokeStyle=col;g.lineWidth=pts[i][2];g.beginPath();g.moveTo(pts[i-1][0],pts[i-1][1]);g.lineTo(pts[i][0],pts[i][1]);g.stroke()}
  if(hold('pulse')==1){const p=pts[round((now*.22%1)*(n-1))];disc(p[0],p[1],26*S,'#ffffff38');disc(p[0],p[1],12*S,'#ffd64a')}
  if(hold('route')==1)for(let k=0;k<4;k++){const i=round(((now*.045+k/4)%1)*(n-2)),p=pts[i],q=pts[i+1];at(p[0],p[1],S,Math.atan2(q[1]-p[1],q[0]-p[0]),()=>{g.fillStyle='#ffd64a';g.beginPath();g.roundRect(-24,-15,48,30,8);g.fill();g.fillStyle='#1b1238';g.fillRect(6,-11,9,22)})}
  g.restore();
  // the four jobs at Ashesi, each with its own colour and sign
  const lp=1-seg(16.3,16.65);if(T>14.8&&lp>0)alpha(lp,()=>at(AX,AY,S,0,()=>[['#d81e5b','heart','Welfare|Committee'],['#1c5fe0','book','Academic|Committee'],['#0f8f6c','sprout','Entrepreneurship|Committee'],['#d9720f','lead','Peer coach, then|Peer Coach Captain']].forEach((v,i)=>badge(LOOP[i][0],LOOP[i][1],84,v[0],v[1],v[2],lin(14.75+i*.14,15.15+i*.14),20))));
  const v=hold('phone',.35);if(v>0)alpha(v,()=>at(AX,AY-170*S,S,0,()=>{disc(0,0,58,'#fff');poly([[-17,-27],[31,0],[-17,27]],'#5a1f9a')}));
  const o=(n,fn)=>{const k=hold(n,.35);if(k>0)alpha(k,()=>at(AX,AY,S,0,fn))},cap=(t,x,y,z=26)=>{g.font=`600 ${max(z,(tall?11:13)/S)}px Inter, sans-serif`;g.textAlign='center';g.fillStyle='#fff';g.fillText(t,x,y);g.textAlign='start'};
  o('bowl',()=>[['#ff9dbd','Soap'],['#8ff0c4','Sanitizer'],['#ffd64a','Detergent'],['#c9b3ff','Softener']].forEach(([c,t],i)=>{const x=-285+i*190,y=286;g.fillStyle='#0b1f7a55';
    if(!i){g.beginPath();g.roundRect(x-62,y+4,136,46,14);g.fill();g.fillStyle=c;g.beginPath();g.roundRect(x-68,y-4,136,48,14);g.fill();g.strokeStyle='#ffffffa0';g.lineWidth=4;g.beginPath();g.roundRect(x-52,y+7,104,26,8);g.stroke()}
    else{const w=[0,56,86,74][i],h=[0,84,70,92][i];g.beginPath();g.roundRect(x-w/2+6,y+52-h,w,h,12);g.fill();g.fillStyle='#fff';g.fillRect(x-10,y+30-h,20,18);if(i==1)g.fillRect(x-10,y+30-h,32,7);g.fillStyle=c;g.beginPath();g.roundRect(x-w/2,y+44-h,w,h,12);g.fill();g.fillStyle='#ffffffb0';g.fillRect(x-w/2+10,y+64-h,w-20,h*.36)}
    cap(t,x,y+82)}));
  o('drop',()=>{path('M-104 96L-34 164L110 10',null,'#fff',26);path('M-138 40Q-150 130 -92 192',null,'#ffffff70',12)});
}

/* ---------- 128 dots: soap bubbles, petals, students, drivers and vendors, frost, test cases, sound, tomatoes ---------- */
const MU=7,MV=6,onMat=(u,v)=>[(u-.5)*680,(v-.5)*600];
const DOT=[
 [19.1,19.7,i=>{const k=(rnd(i)+now*.05*(.6+rnd(i+1)))%1;return[(rnd(i+2)-.5)*(400+k*300)+sin(now+i)*12,54-k*510,i<74?(9+rnd(i+3)*27)*cl(k*7)*cl((1-k)*5):0,1,'#ffffff']}],
 [20.4,21.1,i=>{const a=i/40*TAU+now*.06*(i<40?1:-1.4);return i<40?[cos(a)*330,20+sin(a)*330,12,1,i%4?'#8ff0c4':'#ffd64a']:[0,0,0,0,'#ffffff']}],
 [22.4,23.1,i=>{const R=[4,5,5,4,3,2,1];let q=0,n=i;while(q<7&&n>=R[q])n-=R[q++];if(q>6)return[0,0,0,1,'#ffffff'];const y=-190+q*72,x=(n-(R[q]-1)/2)*(q?82:122);return[x+(q?0:Math.sign(x)*4),y+sin(now*2+i)*4,29,1,['#ffd64a','#8ff0c4','#ffb3cc','#bfe6ff'][i%4]]}],
 [24.4,25.1,i=>[0,120,0,0,'#ff9dbd']],
 [26.4,27.1,i=>{const a=i*2.399,R=240+rnd(i)*230;return[cos(a)*R*1.05,sin(a)*R*.95,i%2?0:11+rnd(i+5)*9,.95,i%4?'#ff9dbd':'#ffd9e5']}],
 [28.2,28.9,i=>{const x=(i%16-7.5)*52,on=((x+420)/860-now*.22%1+1)%1>.82;return[x,((i>>4)-3.5)*62+40,on?12:9,on?1:.34,'#ff8fb4']}],
 [30,30.7,i=>{if(i>69)return[0,0,0,0,'#ffffff'];const p=STOP[i%10],a=i*2.4,q=i<10?0:34+7.5*Math.sqrt(i);return[p[0]+cos(a)*q,p[1]+sin(a)*q,i<10?24:9.5,1,i%7<2?'#ffd64a':'#8ff0c4']}],
 [31.8,32.5,i=>{const a=i*2.399,q=(150+27*Math.sqrt(i))*(1+.02*sin(now+i));return[cos(a+now*.02)*q,sin(a+now*.02)*q,4+rnd(i)*9,.35+rnd(i+3)*.6,i%5?'#d9f6ff':'#ffd64a']}],
 [33.6,34.3,i=>[(i%10-4.5)*60,((i/10|0)-2.5)*66,i<51?18:0,1,'#ffffff']],
 [35.4,36.1,i=>{const c=i%16,q=i>>4,l=2+abs(sin(now*2.1+c*.9)*3+sin(now*3.3+c*2.1)*2.6);return[(c-7.5)*22,235-q*27,8.5,q<l?1:.16,q<l?'#ffd64a':'#ffffff']}],
 [37.75,38.45,i=>{const p=onMat((i%MU+.5)/MU,((i/MU|0)+.5)/MV);return[p[0],p[1],i<MU*MV?37:0,1,'#d8321f']}]];
function dots(){
  if(T<19.1||T>40.2)return;const bub=seg(19.1,19.3)*(1-seg(20.4,20.7)),tests=T>34.2&&T<35.5,tom=seg(38.35,38.6),gone=1-seg(39.4,39.9);
  for(let i=0;i<128;i++){let v=[0,120,0,1,'#ffffff'];
    for(const[a,b,f]of DOT){const k=lin(a,b);if(k<=0)break;if(b<T-3)continue;const z=ez(cl(k*1.5-(i%13)/26)),w=f(i);v=[lerp(v[0],w[0],z),lerp(v[1],w[1],z),lerp(v[2],w[2],z),lerp(v[3],w[3],z),mix(v[4],w[4],z)]}
    let[X,Y,r,o,col]=v;X=AX+X*S;Y=AY+Y*S;r*=gone;if(r<.4)continue;g.globalAlpha=o;
    if(bub>0){g.globalAlpha=o*lerp(1,.2,bub);disc(X,Y,r*S,col);g.globalAlpha=bub;g.strokeStyle=['#ffffff','#ffc4da','#bff3ff'][i%3];g.lineWidth=2.6*S;g.beginPath();g.arc(X,Y,r*S,0,TAU);g.stroke();g.beginPath();g.arc(X,Y,r*.68*S,-2.6,-1.7);g.stroke();continue}
    if(tests&&i>=48){g.strokeStyle='#fff';g.lineWidth=3*S;g.beginPath();g.arc(X,Y,max(0,r-2)*S,0,TAU);g.stroke();continue}
    if(tom>0&&i<MU*MV){if(i%5==3){at(X,Y,S*r/37,i,()=>{g.fillStyle='#5b3a1240';g.beginPath();g.ellipse(5,9,44,17,.2,0,TAU);g.fill();path('M-44 -6Q-10 -30 34 4Q44 12 48 26Q14 24 -14 16Q-40 14 -44 -6Z',mix(col,'#ff7a1a',tom));path('M-44 -4q-14 -6 -18 -16',null,'#2c8a4a',6)});continue}
      disc(X+5*S,Y+8*S,r*S,'#5b3a1240');disc(X,Y,r*S,col);alpha(tom,()=>{disc(X,Y,r*.84*S,'#f2553a');for(let k=0;k<5;k++){const a=k*TAU/5+i;g.fillStyle='#ffb04a';g.beginPath();g.ellipse(X+cos(a)*r*.48*S,Y+sin(a)*r*.48*S,r*.26*S,r*.17*S,a,0,TAU);g.fill()}disc(X,Y,r*.17*S,'#ffd9a0')});continue}
    disc(X,Y,r*S,col);const jo=hold('heart',.5);if(jo>0&&r>20)alpha(jo,()=>at(X,Y,S*r/29,0,()=>{disc(-9,-6,3.4,'#4a1030');disc(9,-6,3.4,'#4a1030');g.strokeStyle='#4a1030';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.arc(0,2,12,.3,PI-.3);g.stroke()}))}
  g.globalAlpha=1;
}
function scroll(){ // a Lettered Petals scroll
  const inn=seg(26.35,27.05),out=seg(28.15,28.8);if(inn<=0||out>=1)return;const w=346,th=74;
  at(AX,AY+(1-inn)*H*.9+out*H*.9,S,-.1+out*.3,()=>{
    g.fillStyle='#3a042050';g.beginPath();g.ellipse(14,th+20,w,24,0,0,TAU);g.fill();
    g.fillStyle=grad(-th,th,'#f0c78c','#e2b06f','#8f5a26');g.beginPath();g.roundRect(-w,-th,w*2,th*2,14);g.fill();
    for(const m of[-1,1]){g.fillStyle='#c98f4d';g.beginPath();g.ellipse(m*w,0,th*.28,th,0,0,TAU);g.fill();g.strokeStyle='#7a481c';g.lineWidth=2.4;for(const k of[.75,.48,.22]){g.beginPath();g.ellipse(m*w,0,th*.28*k,th*k,0,0,TAU);g.stroke()}}
    g.strokeStyle='#8f5a2655';g.lineWidth=2;for(let i=0;i<9;i++){g.beginPath();g.moveTo(-w+rnd(i)*w,-th*.8+i*th*.2);g.lineTo(rnd(i+5)*w*.9,-th*.8+i*th*.2);g.stroke()}
    const e=seg(26.8,27.1);g.strokeStyle='#f3d9a8';g.lineWidth=8;if(e>0)for(const x of[-9,9]){g.beginPath();g.moveTo(x,-th);g.lineTo(x,-th+2*th*e);g.stroke()}});
}

/* ---------- the drying mat stands up as a bookcase, and one book opens ---------- */
const SP=['#1c3fc4','#ffd64a','#f4f7ff','#0f8f6c','#b3124f','#7a3fc0','#ff8a5c'],PICK=[4,2,1];
function shelf(){
  const u=seg(37.7,38.2),k=seg(39.45,40.05);if(u<=0)return;
  at(AX,AY,S,0,()=>{
    g.save();g.beginPath();g.rect(-400,-340,800,40+640*u+(u==1?60:0));g.clip();
    g.fillStyle=mix('#a85f00','#5a1408',k);g.globalAlpha=.3;g.fillRect(-326,-278,680,600);g.globalAlpha=1;
    g.fillStyle=mix('#d9a566','#3b1a0c',k);g.fillRect(-340,-300,680,600);
    alpha(1-k,()=>{g.strokeStyle='#b67f3f';g.lineWidth=1.6;g.beginPath();for(let i=1;i<28;i++){g.moveTo(-340+i*680/28,-300);g.lineTo(-340+i*680/28,300)}g.stroke()});
    if(k>0)for(let i=0;i<MU*MV;i++)for(let n=0;n<3;n++){const c=i%MU,q=i/MU|0,id=i*3+n,b=ez(cl(k*1.8-rnd(id)*.8)),h=(64+rnd(id+7)*22)*b,x=-330+c*96+n*31.5,y=-206+q*100;
      if(c==PICK[0]&&q==PICK[1]&&n==PICK[2]){if(T<=PULL&&b>0){g.save();g.translate(x,y-KH*b);g.scale(1,b);spine(29,KH);g.restore()}continue}g.fillStyle=SP[(id*5+(id/4|0))%7];g.fillRect(x,y-h,29,h);g.fillStyle='#1b123833';g.fillRect(x+23,y-h,6,h);if(b>.9){g.fillStyle=id%3?'#ffffff90':'#1b123890';g.fillRect(x+6,y-h+12,14,4);g.fillRect(x+6,y-h+20,14,2.5)}}
    alpha(k,()=>{g.fillStyle='#a8622e';for(let q=0;q<=6;q++)g.fillRect(-352,-206+(q-1)*100,704,9);g.fillRect(-352,-312,14,622);g.fillRect(338,-312,14,622);g.fillRect(-362,-318,724,16);g.fillRect(-362,298,724,20)});
    g.restore();
    const w=seg(39.8,40.5);if(w>0)at(tall?-215:-230,lerp(900,455,w),1.45,0,()=>girl(true));
  });
}
// Several projects: a name tag for the mat (SunHarv), a SayNest word card on top of a pile, and an empty card for what's next
let lift=0,hovered=false; // the SayNest card rises under the cursor; cardLink is the real link laid over it
cardLink.onpointerenter=()=>{hovered=true};cardLink.onpointerleave=()=>{hovered=false};
function projects(){
  const show=i=>ez(lin(38.4+i*.14,38.66+i*.14))*(1-seg(39.25,39.5)),drop=(i,x,y,r,fn)=>{const k=show(i);if(k>0)alpha(min(1,k*1.6),()=>at(AX+x*S,AY+(y-(1-k)*70)*S,S*lerp(.85,1,k),r*k,fn))};
  const live=T>38.75&&T<39.3;cardLink.style.visibility=live?'visible':'hidden';if(!live)hovered=false;lift+=((hovered?1:0)-lift)*.18;
  if(T<38.4||T>39.5)return;const ink='#1b1238',sheet=(w,h,c,q)=>{g.fillStyle='#5b3a1245';g.beginPath();g.roundRect(-w/2+9,-h/2+13,w,h,q);g.fill();g.fillStyle=c;g.beginPath();g.roundRect(-w/2,-h/2,w,h,q);g.fill()};
  const say=(t,x,y,f)=>{g.font=f;g.fillStyle=ink;g.fillText(t,x,y)};
  drop(0,-228,-304,-.05,()=>{sheet(224,66,'#fff',33);g.textAlign='center';say('SunHarv',0,12,'600 34px Inter, sans-serif');g.textAlign='start'});
  drop(1.6,tall?-216:-262,262,-.07,()=>{sheet(268,150,'#fff3c4',24);g.strokeStyle=ink;g.lineWidth=3.5;g.setLineDash([13,11]);g.beginPath();g.roundRect(-122,-63,244,126,16);g.stroke();g.setLineDash([]);
    g.lineWidth=6;g.beginPath();g.moveTo(-17,-24);g.lineTo(17,-24);g.moveTo(0,-41);g.lineTo(0,-7);g.stroke();g.textAlign='center';say('More to come',0,38,'600 28px Inter, sans-serif');g.textAlign='start'});
  const cx=tall?196:286,cy=232-lift*12;
  if(live)Object.assign(cardLink.style,{width:372*S+'px',height:236*S+'px',transform:`translate(${AX+cx*S-186*S}px,${AY+232*S-118*S}px) rotate(.055rad)`});
  [['#0f8f6c',.3,-26],['#1c3fc4',.215,-16],['#d81e5b',.135,-8]].forEach(([c,r,y],i)=>drop(.7+i*.1,cx+(3-i)*5,232+y,r,()=>sheet(372,236,c,26)));
  drop(1,cx,cy,.055*(1-lift*.6),()=>{sheet(372,236,'#fffdf4',26);
    g.fillStyle='#ffe03d';g.beginPath();g.roundRect(-186,-118,372,74,[26,26,0,0]);g.fill();say('SayNest',-158,-68,'600 34px Inter, sans-serif');
    path(`M${-8+lift*4} ${-70-lift*4}l17 -17m-14 0h14v14`,null,ink,4); // opens the site
    // a small bird
    disc(134,-78,23,'#fff6c4');disc(140,-84,3.6,ink);poly([[154,-82],[172,-76],[154,-71]],'#ff8a1f');path('M116 -78Q124 -60 140 -68',null,ink,3.5);
    say('harvest',-158,22,'400 58px Newsreader, serif');say('/ˈhɑː.vɪst/',-156,66,'400 27px Inter, sans-serif');
    g.fillStyle='#ffe03d';for(let i=0;i<9;i++){const h=14+26*abs(sin(now*2.2+i*.9));g.beginPath();g.roundRect(46+i*13,72-h/2-6,7,h,3.5);g.fill()}});
}
// The Keta book: a spine on the shelf like the others, pulled out, turned to its cover, then opened
const PULL=41.12,KH=84;
function spine(w,h){ // drawn from its top-left corner
  g.fillStyle='#b3124f';g.fillRect(0,0,w,h);g.fillStyle='#1b123833';g.fillRect(w*.8,0,w*.2,h);g.fillStyle='#ffd64a';for(const y of[.07,.12,.88,.93])g.fillRect(w*.12,h*y,w*.62,h*.018);
  g.save();g.translate(w*.46,h*.5);g.rotate(-PI/2);g.font=`400 ${min(h*.24,w*.76)}px Newsreader, serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('Keta',0,0);g.restore();
}
function cover(h){
  g.fillStyle='#b3124f';g.fillRect(-10,-h-10,PW+20,PH+20);g.fillStyle='#860b39';g.fillRect(-10,-h-10,44,PH+20);g.strokeStyle='#ffd64a';g.lineWidth=5;g.strokeRect(66,-h+36,PW-100,PH-72);g.fillStyle='#ffd64a';g.font='300 74px Newsreader, serif';g.textAlign='center';g.fillText('Keta',PW/2+16,10);g.textAlign='start';
}
function opening(){
  if(T<=PULL||T>43.7)return;
  const p=seg(PULL,41.42),a=seg(41.3,41.93),b=seg(41.88,42.34),c=seg(42.26,42.75),w=PW/2,h=PH/2,FH=PH+20;
  const s0=KH/FH,sx=-330+PICK[0]*96+PICK[2]*31.5+14.5,sy=-206+PICK[1]*100-KH/2;
  if(b<=0){
    // out of its slot towards us, then across to the middle while it turns
    const s=lerp(s0*(1+.3*p),.72,a),x=lerp(sx,0,a),y=lerp(sy-10*p,0,a)-sin(a*PI)*46,th=a*PI/2,sn=lerp(29/s0,90,a),sw=sn*cos(th),cw=(PW+20)*sin(th),left=-(sw+cw)/2;
    at(AX+x*S,AY+y*S,s*S,sin(a*PI)*-.05,()=>{
      alpha(p*(1-.25*a),()=>{g.fillStyle='#2a080466';g.fillRect(left+16+26*p,-FH/2+22+20*p,sw+cw,FH)});
      if(sw>.5){g.save();g.translate(left,-FH/2);g.scale(cos(th),1);spine(sn,FH);g.fillStyle=`rgba(27,18,56,${.45*sin(th)})`;g.fillRect(0,0,sn,FH);g.restore()}
      if(cw>.5){g.save();g.translate(left+sw,0);g.scale(cw/(PW+20),1);g.translate(10,0);cover(h);g.fillStyle=`rgba(27,18,56,${.4*cos(th)})`;g.fillRect(-10,-h-10,PW+20,FH);g.restore()}
    });return;
  }
  at(lerp(AX+110*S*b,W/2,c),lerp(AY,H/2,c),lerp(.72*S,coverZ(),c**1.6),0,()=>{
    alpha(.75*(1-c),()=>{g.fillStyle='#2a080466';g.fillRect(-w+32-(b*PW),-h+32,PW*(1+b),PH+10)});
    g.fillStyle='#860b39';g.fillRect(-w-10,-h-10,PW+20,PH+20);ruled(-w,-h,PW,PH);
    // the cover swings on its hinge, its far edge rising towards us
    const f=cos(b*PI),k=sin(b*PI)*.09;g.save();g.translate(-w,0);g.transform(f,-k,0,1+k*.6,0,0);if(f>0)cover(h);
    else{g.fillStyle='#860b39';g.fillRect(0,-h-10,PW+10,PH+20);g.translate(w,0);ruled(-w,-h,PW,PH)}g.restore()});
}

/* ---------- the film ---------- */
const BG=[[14.95,15,'#3b1248'],[16.4,17.1,'#a4531a'],[18.4,19.1,'#1c3fc4'],[20.4,21.1,'#0b7a72'],[22.4,23.1,'#b3124f'],[24.4,25.1,'#4a2391'],[26.4,27.1,'#a30f47'],[28.2,28.9,'#3b1248'],[30,30.7,'#0b5a48'],[31.8,32.5,'#0b6494'],[33.6,34.3,'#1c3fc4'],[35.4,36.1,'#5a1f9a']];
const beach=(eve,grown)=>{keta(eve);palm(W*(tall?.98:.965),H*.9,520*S,-110*S,1.25*S);palm(W*(tall?.86:.9),H*.88,350*S,-60*S,.95*S)};
const her=grown=>{shore();at(tall?W*.4:AX-90*S,H*(tall?.885:.93),S*(grown?1.45:1.8),0,()=>girl(grown))};
function draw(){
  g.lineCap='round';
  if(T<2.95){beach(0);her(false);waves(lin(1.3,2.85),0)}
  else if(T<11.99){
    if(T>7.9){lab();flask()}
    if(T<9)desk();
    if(T<9.2)sheet();
    community();
  }
  if(T>11.55&&T<15)hills();
  if(T>=14.95&&T<37.9){let c=BG[0][2];for(const[a,b,k]of BG)c=mix(c,k,seg(a,b));fill(c);
    alpha(.5,()=>{const l=g.createRadialGradient(AX,AY,0,AX,AY,720*S);l.addColorStop(0,'#ffffff30');l.addColorStop(1,'#ffffff00');fill(l)})}
  if(T>37.2&&T<42.8){ // the sun opens over Techiman, then warms into the library wall
    const o=seg(37.2,37.85),w=seg(39.4,40.1),big=hypot(W,H)*1.05;disc(AX,AY,big*o,mix('#ffb81f','#c2472c',w));
    alpha((o-.6)*2.5*(1-w),()=>{for(let i=0;i<24;i++){const a=i*TAU/24+now*.02;poly([[AX,AY],[AX+cos(a)*big,AY+sin(a)*big],[AX+cos(a+.12)*big,AY+sin(a+.12)*big]],'#ffd04d66')}})}
  if(T<42.8){board();envelope();scroll();shelf();if(T>12.55)line();dots();projects()}
  if(T>42.75){beach(1);if(!tall){const l=g.createLinearGradient(0,0,W*.52,0);l.addColorStop(0,'#1a0a4acc');l.addColorStop(.6,'#1a0a4a88');l.addColorStop(1,'#1a0a4a00');alpha(seg(43.2,43.8),()=>fill(l))}her(true);waves(1-lin(42.8,43.8),1)}
  else opening();
  g.globalCompositeOperation='overlay';g.fillStyle=grain;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
  // soft shade behind the words
  if(!tall&&T<2.6){const l=g.createLinearGradient(0,0,W*.5,0);l.addColorStop(0,'#0c1f8a66');l.addColorStop(1,'#0c1f8a00');alpha(1-seg(1,1.4),()=>fill(l))}
}

/* ---------- words, chapters, scroll ---------- */
const span=()=>sec.offsetHeight-stage.offsetHeight,topOf=()=>sec.getBoundingClientRect().top+scrollY;
let cur=-1,playing=false,last=0,pos=0,aim=0,aimUntil=0,raf=0,rate=0;
const go=i=>{const y=topOf()+toU(CH[i][3])/UEND*span(),d=min(1.7,.8+abs(y-scrollY)/innerHeight*.08)/speed();aim=i;aimUntil=performance.now()+d*1000;scrollToY(y,still?0:d)};
const step=d=>{stop();const from=performance.now()<aimUntil?aim:cur;if(from+d>=CH.length)scrollToY(timeline.getBoundingClientRect().top+scrollY,still?0:1.1/speed());else go(max(0,from+d))};
function words(){
  let best=0;CH.forEach((c,i)=>{if(T>=c[1]-.35)best=i;const e=caps[i];if(!e)return;const k=min(ez(cl((T-c[1])/.35)),1-ez(cl((T-c[2])/.35)));e.style.visibility=k>0?'visible':'hidden';e.style.opacity=k;const y=(T<c[1]+.35?1-k:k-1)*26;e.style.transform=tall?`translateY(${y}px)`:`translateY(calc(-50% + ${y}px))`});
  if(best!=cur){cur=best;let on=cur;while(!links[on])on--;links.forEach((a,i)=>a&&(i==on?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current')))}
}
// the site's white menu turns dark over the pale scenes and the pale timeline, and is stronger over the film and the finale
function menu(filmOnScreen){
  const r=timeline.getBoundingClientRect(),dusk=finale.getBoundingClientRect().top<-innerHeight*.12;
  const light=filmOnScreen?T>2.5&&T<7.95||T>37.65&&T<39.7||T>42.38&&T<43.2:r.top<innerHeight*.4&&!dusk;
  document.documentElement.toggleAttribute('data-light',light);document.documentElement.toggleAttribute('data-film',filmOnScreen||dusk);
}
// "Scroll" on the opening shore, and again if someone stops for a while part-way
let moved=0;
function invite(ms,goal){
  if(playing||abs(goal-T)>.02)moved=ms;
  const start=T<.6,on=!playing&&(start||!still&&!tall&&T<END-.6&&ms-moved>5000);
  if(on){const w=start?(matchMedia('(pointer:coarse)').matches?'Swipe up to begin':'Scroll to begin the story'):'Keep scrolling';if(hint.firstChild.textContent!==w)hint.firstChild.textContent=w}
  hint.toggleAttribute('data-on',on);
}
const stop=()=>{playing=false;rate=0;btn.removeAttribute('data-playing');btn.setAttribute('aria-label',T>=END-.1?'Play the story again':'Play the story')};
const toggle=()=>{if(playing)return stop();if(T>=END-.1){scrollToY(topOf(),0);T=0;pos=topOf()}else pos=max(scrollY,topOf());aimUntil=0;playing=true;btn.setAttribute('data-playing','');btn.setAttribute('aria-label','Pause')};
const off=new AbortController();
for(const e of['wheel','touchmove'])addEventListener(e,()=>{aimUntil=0;if(playing)stop()},{passive:true,signal:off.signal});
addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d||e.altKey||e.ctrlKey||e.metaKey||scrollY>topOf()+span()+10)return;e.preventDefault();step(d)},{signal:off.signal});
function frame(ms){
  raf=requestAnimationFrame(frame);
  const dt=min(.05,(ms-last)/1000||0);last=ms;
  if(playing){ // unhurried while there are words to read, quick in between
    const want=CH.some(c=>T>c[1]&&T<c[2]-.1)?.54:1.35;rate+=(want-rate)*(1-Math.exp(-dt*6));
    pos+=span()/UEND*dt*rate*speed();scrollToY(pos,0);if(pos>=topOf()+span())stop()}
  const r=sec.getBoundingClientRect(),goal=toT(cl(-r.top/span())*UEND);
  if(r.bottom>0){
    if(still){let n=0;CH.forEach((c,i)=>{if(goal>=c[1]-.6)n=i});T=CH[n][3]}else{if(abs(goal-T)>25)T=goal; /* a jump from one end of the page to the other */T+=(goal-T)*(1-Math.exp(-dt*9));if(abs(goal-T)<.0005)T=goal;now=ms/1000}
    draw();words();invite(ms,goal);
  }
  menu(r.bottom>innerHeight*.4);
}
const observer=new ResizeObserver(size);observer.observe(cv);size();
document.fonts?.load('500 56px Caveat').catch(()=>{});
document.fonts?.ready.then(()=>off.signal.aborted||size());
stop();raf=requestAnimationFrame(frame);
return{go:i=>{stop();go(i)},step,stop,toggle,destroy(){cancelAnimationFrame(raf);off.abort();observer.disconnect();document.documentElement.removeAttribute('data-light');document.documentElement.removeAttribute('data-film')}};
}
