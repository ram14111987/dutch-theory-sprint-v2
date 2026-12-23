import { SIGNS, signSvg, G } from './signs.js';
// Traffic situations drawn from above. J = junction, B = roundabout, R = straight road.
const COL={red:'#d9232e',green:'#1f9d55',yellow:'#f2b705',white:'#f7f7f5',grey:'#8b9199',purple:'#7b4bc4',orange:'#ee7a1a',black:'#2b2f36',me:'#1466d8',own:'#fbfbf9'};
const LEN={car:46,van:54,truck:84,bus:92,tram:104,bike:28,moped:28,moto:30,ped:16,blind:16,amb:56,police:46,horse:34,tractor:44};
const NAME={van:'van',truck:'lorry',bus:'bus',tram:'tram',bike:'cyclist',moped:'moped rider',moto:'motorcyclist',ped:'pedestrian',blind:'blind pedestrian',amb:'ambulance',police:'police car',horse:'horse rider',tractor:'tractor'};
const vname=v=>v.me?'you':v.type==='car'||v.type==='van'||v.type==='truck'?`the ${v.col} ${v.type==='car'?'car':NAME[v.type]}`:`the ${NAME[v.type]}`;
// a vehicle centred on 0,0 driving up; o.ind 'L'|'R' indicator, o.sir siren
function veh(t,c,o={}){const f=COL[c]||COL.grey,L=LEN[t]||46,h=L/2;let s;
 const ind=(w)=>o.ind?`<g fill="#ff9d00" class="blink"><circle cx="${o.ind==='L'?-w:w}" cy="${-h+4}" r="4.500"/><circle cx="${o.ind==='L'?-w:w}" cy="${h-4}" r="4.500"/></g>`:'';
 if(t==='bike'||t==='moped'||t==='moto'){s=`<rect x="-2.500" y="${-h}" width="5" height="${L}" rx="2.500" fill="#222"/><rect x="-9" y="${-h+6}" width="18" height="3" rx="1.500" fill="#222"/>${t!=='bike'?`<rect x="-5" y="-4" width="10" height="16" rx="4" fill="${f}"/>`:''}<ellipse cx="0" cy="1" rx="9" ry="6" fill="${t==='bike'?f:'#444'}"/><circle cy="-1" r="5" fill="${t==='bike'?'#6b4630':'#f7f7f5'}"/>`}
 else if(t==='ped'||t==='blind'){s=`<ellipse rx="10" ry="6" fill="${f}"/><circle r="5" fill="#6b4630"/>${t==='blind'?'<path d="M7-4 18-20" stroke="#fff" stroke-width="3.500"/><path d="M17-18l2-4" stroke="#d3121d" stroke-width="3.500"/>':''}`}
 else if(t==='horse'){s=`<ellipse rx="7" ry="17" fill="#7a4a24"/><ellipse cy="-17" rx="4" ry="8" fill="#5d3719"/><ellipse cy="1" rx="10" ry="6" fill="${f}"/><circle r="5" fill="#222"/>`}
 else{const w=t==='truck'||t==='bus'?15:t==='tram'?14:t==='amb'||t==='van'?13.500:12;
  const fill=t==='tram'?'#0a7d84':t==='bus'?'#c4182b':t==='amb'?'#ffd400':t==='police'?'#fff':f;
  s=`<rect x="${-w-1}" y="${-h+3}" width="${2*w+4}" height="${L}" rx="6" fill="#0003"/><rect x="${-w}" y="${-h}" width="${2*w}" height="${L}" rx="${t==='tram'||t==='bus'?4:7}" fill="${fill}" stroke="#0005"/>`;
  if(t==='truck')s+=`<rect x="${-w}" y="${-h+20}" width="${2*w}" height="${L-20}" fill="#e6e8ea" stroke="#0005"/><rect x="${-w+3}" y="${-h+3}" width="${2*w-6}" height="8" rx="2" fill="#1d2733"/>`;
  else if(t==='bus'||t==='tram')s+=`<rect x="${-w+2}" y="${-h+2}" width="${2*w-4}" height="9" rx="2" fill="#1d2733"/><path d="M${-w+3} ${-h+16}V${h-8}M${w-3} ${-h+16}V${h-8}" stroke="#ffffffaa" stroke-width="3"/>`;
  else if(t==='tractor')s=`<rect x="-15" y="2" width="8" height="20" rx="2" fill="#222"/><rect x="7" y="2" width="8" height="20" rx="2" fill="#222"/><rect x="-7" y="-22" width="14" height="42" rx="3" fill="${f}"/><rect x="-8" y="0" width="16" height="14" rx="2" fill="#1d2733"/>`;
  else s+=`<path d="M${-w+3} ${-h+17}q${w-3}-7 ${2*w-6} 0l-2 8h${-2*w+10}z" fill="#1d2733"/><path d="M${-w+4} ${h-8}h${2*w-8}l-2-6h${-2*w+12}z" fill="#1d2733"/><path d="M${-w+2} ${-h+3}h5M${w-7} ${-h+3}h5" stroke="#fff7c2" stroke-width="3"/>`;
  if(t==='police')s+=`<path d="M${-w} 4 ${w} -6M${-w} 12 ${w} 2" stroke="#1466d8" stroke-width="4"/>`;
  if(t==='amb')s+=`<path d="M${-w} 14 ${w} 4" stroke="#d3121d" stroke-width="4"/>`;
  if(o.sir)s+=`<g class="blink" fill="#1a6dff"><circle cx="-7" cy="-5" r="5"/><circle cx="7" cy="-5" r="5"/></g>`;
  s+=ind(w)}
 return s}
const ROT={S:0,W:90,N:180,E:270},RIGHT={S:'E',E:'N',N:'W',W:'S'},OPP={S:'N',N:'S',E:'W',W:'E'};
const rot=(x,y,a)=>{const r=a*Math.PI/180,X=x-200,Y=y-200;return[200+X*Math.cos(r)-Y*Math.sin(r),200+X*Math.sin(r)+Y*Math.cos(r)]};
const rel=v=>v.to===OPP[v.from]?'s':v.to===RIGHT[v.from]?'r':'l';
function parseV(s,me){const p=s.split(' ');if(me)return{me:1,from:p[0][0],to:p[0][1],type:'car',col:p[1]||'me'};
 if(p[1]==='ped'||p[1]==='blind')return{type:p[1],arm:p[0][0],side:p[0][1]||'R',col:p[2]||'orange'};
 return{from:p[0][0],to:p[0][1],type:p[1],col:p[2]||({bike:'green',moped:'purple',moto:'black',tractor:'green'}[p[1]]||'red'),sir:p.includes('siren')}}
function parseJ(j){return{...j,arms:j.arms||'NESW',gw:j.gw||'',un:j.un||'',z:j.z||'',v:[parseV(j.me,1),...(j.o||[]).map(x=>parseV(x))]}}
// centre-line of a path in the S frame
function pathPts(v){const x=v.type==='bike'||v.type==='moped'?236:222,d=x-200,r=rel(v),q=[];
 const Q=(a,b,c)=>{for(let t=0;t<=1.001;t+=.1)q.push([(1-t)*(1-t)*a[0]+2*t*(1-t)*b[0]+t*t*c[0],(1-t)*(1-t)*a[1]+2*t*(1-t)*b[1]+t*t*c[1]])};
 q.push([x,262]);if(r==='s')for(let y=250;y>=140;y-=10)q.push([x,y]);
 if(r==='r'){Q([x,250],[x,200+d],[250,200+d]);q.push([262,200+d])}
 if(r==='l'){Q([x,240],[x,200-d],[150,200-d]);q.push([138,200-d])}return q}
const absPts=v=>pathPts(v).map(p=>rot(p[0],p[1],ROT[v.from]));
function conflict(a,b){if(a.arm||b.arm){const p=a.arm?a:b,v=a.arm?b:a;if(v.arm)return false;return v.to===p.arm||v.from===p.arm}
 if(a.from===b.from)return a.to!==b.to&&(a.type==='bike'||b.type==='bike'||a.type==='tram'||b.type==='tram')&&(rel(a)==='r'||rel(b)==='r'||rel(a)==='l'&&b.type==='tram'||rel(b)==='l'&&a.type==='tram');
 if(a.from===OPP[b.from]&&rel(a)==='l'&&rel(b)==='l')return false;
 const A=absPts(a),B=absPts(b);return A.some(p=>B.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<17))}
const cap=s=>s[0].toUpperCase()+s.slice(1);
// does a have to let b go first? returns a reason or ''
function yields(a,b,j){if(!conflict(a,b))return'';const N=vname,A=cap(N(a)),aux=a.me?'You have':A+' has';
 if(b.arm){if(b.type==='blind')return'A pedestrian with a white cane must always be allowed to cross.';if(j.z.includes(b.arm))return'At a zebra crossing, drivers must let pedestrians who are crossing or about to cross go first.';
  if(a.to===b.arm&&rel(a)!=='s')return'When you turn off, you let pedestrians going straight on along the same road go first.';return''}
 if(a.arm)return'';
 if(b.sir)return'A vehicle with blue lights and a siren is a priority vehicle. Everyone must let it through.';if(a.sir)return'';
 const la=j.gw.includes(a.from),lb=j.gw.includes(b.from);
 if(la!==lb)return la?`${aux} shark teeth and a give-way sign, so traffic on the priority road goes first.`:'';
 if(a.type==='tram')return'';if(b.type==='tram')return'At a junction without priority signs, drivers must give way to trams, whichever side they come from.';
 if(a.from===b.from){return rel(a)!=='s'&&rel(b)==='s'?'When you turn off, traffic beside you on the same road that goes straight on goes first.':''}
 if(a.from===OPP[b.from]){if(rel(a)==='l'&&rel(b)==='s')return'When you turn left, oncoming traffic that goes straight on goes first.';if(rel(a)==='l'&&rel(b)==='r')return'A driver turning left lets an oncoming driver turning right into the same road go first: the short turn goes before the long turn.';return''}
 const ua=j.un.includes(a.from),ub=j.un.includes(b.from);if(ua!==ub)return ua?'A driver on an unpaved road must give way to drivers on a paved road.':'';
 return b.from===RIGHT[a.from]?'This is a junction of equal roads, so traffic from the right goes first.'+(b.type==='bike'||a.type==='bike'?' That includes cyclists.':''):''}
function order(j){const p=parseJ(j),v=p.v,left=v.map((_,i)=>i),out=[],why=[];
 while(left.length){const free=left.filter(i=>!left.some(k=>k!==i&&yields(v[i],v[k],p)));if(free.length!==1)return null;const i=free[0];
  left.splice(left.indexOf(i),1);for(const k of left){const y=yields(v[k],v[i],p);if(y&&!why.includes(y))why.push(y)}out.push(i)}
 for(let i=1;i<out.length;i++)if(!conflict(v[out[i-1]],v[out[i]]))return null;return{out,why:why.join(' '),v}}
const wrap=(b,l)=>`<svg class="scene" viewBox="0 0 400 ${l||400}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Traffic situation seen from above">${b}</svg>`;
const miniSign=(c,x,y,z=.38)=>`<g transform="translate(${x-50*z} ${y-50*z}) scale(${z})">${SIGNS[c].s}</g>`;
const tag=(x,y,t)=>`<g transform="translate(${x} ${y})"><rect x="-18" y="-10" width="36" height="20" rx="10" fill="#fff" stroke="#1466d8" stroke-width="2"/><text y="5" font-size="13" font-weight="800" text-anchor="middle" fill="#1466d8" font-family="Overpass,Arial">${t}</text></g>`;
function drawJ(j0){const j=parseJ(j0);let s='<rect width="400" height="400" fill="#a9c48c"/>';
 for(const[x,y,r]of[[60,60,26],[95,95,16],[335,70,22],[70,340,24],[345,345,28]])s+=`<circle cx="${x+4}" cy="${y+5}" r="${r}" fill="#0002"/><circle cx="${x}" cy="${y}" r="${r}" fill="#6f9a55"/><circle cx="${x-r*.25}" cy="${y-r*.25}" r="${r*.55}" fill="#83ad68"/>`;
 const A=[...'NESW'].filter(a=>j.arms.includes(a));
 for(const a of A)s+=`<rect transform="rotate(${ROT[a]} 200 200)" x="144" y="200" width="112" height="200" fill="#d8d3c8"/>`;
 s+='<rect x="144" y="144" width="112" height="112" fill="#d8d3c8"/>';
 for(const a of A)if(j.un.includes(a))s+=`<g transform="rotate(${ROT[a]} 200 200)"><rect x="144" y="257" width="112" height="143" fill="#a9c48c"/><rect x="158" y="244" width="84" height="156" fill="#b98f5c"/><path d="M172 260v140M186 280v120M214 260v140M228 270v130" stroke="#8f6a3d" stroke-width="4" stroke-dasharray="3 13"/></g>`;
 else s+=`<rect transform="rotate(${ROT[a]} 200 200)" x="156" y="200" width="88" height="200" fill="#5b6068"/>`;
 s+='<rect x="156" y="156" width="88" height="88" fill="#5b6068"/>';
 if(j.tr)for(const r of j.tr)s+=`<g transform="rotate(${r==='N'?0:90} 200 200)" stroke="#c9ced4" stroke-width="2.500">${r==='N'?'<path d="M213 0v400M231 0v400M169 0v400M187 0v400"/>':'<path d="M213 0v400M231 0v400M169 0v400M187 0v400"/>'}</g>`;
 for(const a of A){if(j.un.includes(a))continue;const z=j.z.includes(a),g=j.gw.includes(a),y0=z?290:262;let m=`<path d="M200 ${y0+8}V400" stroke="#fff" stroke-width="3" stroke-dasharray="14 12"/>`;
  if(z)for(let x=160;x<242;x+=14)m+=`<rect x="${x}" y="254" width="8" height="28" fill="#fff"/>`;
  if(g)for(let x=203;x<240;x+=10)m+=`<path d="M${x} ${z?286:250}h8l-4 11z" fill="#fff"/>`;
  if(j.st===a)m+=`<rect x="201" y="248" width="42" height="6" fill="#fff"/>`;
  if(j.exit===a)m+=`<rect x="156" y="244" width="88" height="13" fill="#d8d3c8"/><path d="M156 257l4 8h80l4-8z" fill="#bdb7a9"/>`;
  s+=`<g transform="rotate(${ROT[a]} 200 200)">${m}</g>`}
 for(const a of A){let c='';if(j.st===a)c='B7';else if(j.gw.includes(a))c='B6';else if(j.gw&&!j.nop)c='B1';if(c){const[x,y]=rot(j.tl?298:272,j.z.includes(a)?300:270,ROT[a]);s+=miniSign(c,x,y)}
  if(j.tl&&j.tl[a]){const[x,y]=rot(268,262,ROT[a]);s+=`<g transform="translate(${x} ${y})"><rect x="-9" y="-24" width="18" height="48" rx="5" fill="#16181d"/>${['r','y','g'].map((c,i)=>`<circle cy="${-15+i*15}" r="6" fill="${j.tl[a].includes(c)?{r:'#ff3b30',y:'#ffb800',g:'#2ee06f'}[c]:'#444'}"${j.tl[a].includes('*')&&j.tl[a].includes(c)?' class="blink"':''}/>`).join('')}</g>`}}
 let tags='',veh1='';
 j.v.forEach((v,i)=>{if(v.arm){const y=j.z.includes(v.arm)?268:270,x=v.side==='L'?140:260,d=v.side==='L'?90:-90;
   veh1+=`<g transform="rotate(${ROT[v.arm]} 200 200)" data-v="${i}" class="vh"><path d="M${x+(d>0?16:-16)} ${y}H${d>0?232:168}" stroke="${COL[v.col]}" stroke-width="4" stroke-dasharray="7 5" marker-end="url(#ah)"/><g transform="translate(${x} ${y}) rotate(${d})"><g class="mv" style="--dy:26px">${veh(v.type,v.col)}</g></g><circle cx="${x}" cy="${y}" r="24" fill="transparent"/></g>`;return}
  const z=j.z.includes(v.from),x=v.type==='bike'||v.type==='moped'?236:222,L=LEN[v.type],side=j.v.some(o=>o!==v&&o.from===v.from)&&x===222,cx=side?214:x,y=(z?296:264)+L/2+(j.v.some(o=>o!==v&&o.from===v.from&&o.type==='bike')&&v.type==='bike'?-2:0),r=rel(v);
  const pts=pathPts(v).map(p=>side&&p[0]===222?[214,p[1]]:p);
  veh1+=`<g transform="rotate(${ROT[v.from]} 200 200)" data-v="${i}" class="vh"><polyline points="${[[cx,y-L/2],...pts].map(p=>p.map(n=>n.toFixed(1)).join()).join(' ')}" fill="none" stroke="${v.type==='tram'?'#0fb5bf':v.type==='bus'?'#c4182b':v.type==='amb'?'#ffd400':v.type==='police'?'#fff':COL[v.col]||'#fff'}" stroke-width="4.500" stroke-dasharray="9 6" marker-end="url(#ah)"/><g transform="translate(${cx} ${y})"><g class="mv">${veh(v.type,v.col,{ind:r==='r'?'R':r==='l'?'L':'',sir:v.sir})}</g></g><rect x="${cx-22}" y="${y-L/2-4}" width="44" height="${L+8}" fill="transparent"/></g>`;
  if(j.nb){const[bx,by]=rot(cx,y,ROT[v.from]);tags+=`<g class="nb" data-b="${i}" transform="translate(${bx} ${by})"><circle r="17" fill="#0b57a8" stroke="#fff" stroke-width="3"/><text y="8" font-size="22" font-weight="800" text-anchor="middle" fill="#fff" font-family="Overpass,Arial"></text></g>`}
  if(v.me&&v.col!=='own'){const[tx1,ty1]=rot(cx-42,y,ROT[v.from]);tags+=tag(tx1,ty1,'You')}});
 return wrap('<defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.600" markerHeight="3.600" orient="auto"><path d="M0 0 10 5 0 10z" fill="context-stroke"/></marker></defs>'+s+veh1+tags+(j.x||''))}
// roundabout: me enters from S; ring vehicles at angle (0 = south, clockwise 90 = west); o:["250 car red"]
function drawB(b){const own=b.w?'own':'me',tag2=(x,y)=>b.w?'':tag(x,y,'You');let s='<rect width="400" height="400" fill="#a9c48c"/>';const ra=b.cyc?128:104;
 for(const a of'NESW')s+=`<rect transform="rotate(${ROT[a]} 200 200)" x="150" y="200" width="100" height="200" fill="#d8d3c8"/>`;
 s+=`<circle cx="200" cy="200" r="${ra+10}" fill="#d8d3c8"/>`;
 if(b.cyc)s+=`<circle cx="200" cy="200" r="128" fill="none" stroke="#b5533f" stroke-width="18"/>`;
 for(const a of'NESW')s+=`<rect transform="rotate(${ROT[a]} 200 200)" x="162" y="200" width="76" height="200" fill="#5b6068"/>`;
 s+=`<circle cx="200" cy="200" r="100" fill="#5b6068"/>`;
 if(b.cyc)for(const a of'NESW')s+=`<g transform="rotate(${ROT[a]} 200 200)" stroke="#fff" stroke-width="2.500" stroke-dasharray="7 6" fill="none"><path d="M160 311q40 13 80 0M160 331q40 13 80 0"/></g>`;
 s+=`<circle cx="200" cy="200" r="48" fill="#d8d3c8"/><circle cx="200" cy="200" r="42" fill="#6f9a55"/><circle cx="192" cy="192" r="22" fill="#83ad68"/>`;
 for(const a of'NESW'){let m=`<path d="M200 ${b.cyc?344:312}V400" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/>`;if(!b.nogw)for(let x=203;x<234;x+=9)m+=`<path d="M${x} ${b.cyc?342:298}h7l-3.500 10z" fill="#fff"/>`;if(b.cgw)m+=`<g fill="#fff"><path d="M252 318l0 7 -9 -3zM252 328l0 7-9-3zM148 308l0 7 9-3zM148 318l0 7 9-3z"/></g>`;s+=`<g transform="rotate(${ROT[a]} 200 200)">${m}</g>`}
 if(!b.nogw)s+=miniSign('B6',266,b.cyc?366:324);s+=miniSign('D1',302,b.cyc?366:324);
 const out=[];(b.o||[]).forEach((o,i)=>{const p=o.split(' '),a=+p[0],r=p[1]==='bike'?128:74;const th=(a)*Math.PI/180;const x=200-r*Math.sin(th),y=200+r*Math.cos(th);
  out.push(`<g data-v="${i+1}" class="vh" transform="translate(${x} ${y}) rotate(${a+90})"><g><g class="mv" style="--dy:20px">${veh(p[1],p[2]||(p[1]==='bike'?'green':'red'),{ind:p[3]})}</g></g><circle r="26" fill="transparent"/></g>`)});
 let me=b.me||'in',mx=219,my=b.cyc?372:336,mr=0;if(me==='out'){const th=-68*Math.PI/180;mx=200-74*Math.sin(th);my=200+74*Math.cos(th);mr=38}
 if(me==='out')out.push(`<g transform="translate(${mx} ${my}) rotate(${mr})"><g class="mv" style="--dy:16px">${veh('car',own,{ind:'R'})}</g></g>${tag2(mx-54,my-6)}<path d="M${mx+14} ${my-22}Q306 210 ${b.cyc?366:346} 219" fill="none" stroke="#1466d8" stroke-width="4.500" stroke-dasharray="9 6"/>`);
 else out.push(`<g transform="translate(${mx} ${my})"><g class="mv">${veh('car',own)}</g></g>${tag2(mx-46,my+8)}`);
 return wrap(s+out.join(''))}
// road: l = lane string, e.g. 'd-u' ; u up, d down, c cycle lane (up), h hard shoulder, k pavement, p parking strip, b bus lane
function drawR(r){const own=r.w?'own':'me';const W={u:56,d:56,c:26,h:44,k:34,p:34,b:56,t:56},toks=[...r.l],lanes=toks.filter(t=>W[t]),tw=lanes.reduce((n,t)=>n+W[t],0);let x=(400-tw)/2,s='<rect width="400" height="400" fill="#a9c48c"/>';
 for(const[X,Y,R]of[[28,80,20],[34,250,26],[372,130,24],[366,320,20]])s+=`<circle cx="${X}" cy="${Y}" r="${R}" fill="#6f9a55"/><circle cx="${X-5}" cy="${Y-5}" r="${R*.55}" fill="#83ad68"/>`;
 const X=[];let lines='';for(const t of toks){if(W[t]){s+=`<rect x="${x-.5}" y="0" width="${W[t]+1}" height="400" fill="${{c:'#b5533f',k:'#d8d3c8',p:'#8d9197',t:'#6b7078'}[t]||'#5b6068'}"/>`;if(t==='b')s+=`<text transform="translate(${x+28} 90)" font-size="22" font-weight="800" fill="#fff" text-anchor="middle" font-family="Overpass,Arial">${r.bt||'BUS'}</text>`;if(t==='c')for(const y of[60,230])s+=`<g transform="translate(${x+4} ${y}) scale(.18)" color="#fff">${G.bike}</g>`;if(t==='t')s+=`<path d="M${x+16} 0V400M${x+40} 0V400" stroke="#d5dadf" stroke-width="2.500"/>`;X.push(x+W[t]/2);x+=W[t]}
  else{const L=(o,d)=>`<path d="M${x+o} 0V400" stroke="${r.yl?'#ffc400':'#fff'}" stroke-width="3.500" ${d?'stroke-dasharray="20 16"':''}/>`;
   lines+={'-':L(0,1),'|':L(0),'=':L(-4)+L(4),'[':L(-4)+L(4,1),']':L(-4,1)+L(4),'+':`<path d="M${x} 0V400" stroke="#fff" stroke-width="9" stroke-dasharray="12 12"/>`,'_':'','y':`<path d="M${x} 0V400" stroke="#ffc400" stroke-width="5"/>`,'Y':`<path d="M${x} 0V400" stroke="#ffc400" stroke-width="5" stroke-dasharray="16 14"/>`}[t]||''}}
 s+=lines;if(r.z)for(const z of[r.z])for(let q=(400-tw)/2;q<(400+tw)/2-4;q+=16)s+=`<rect x="${q+3}" y="${z}" width="9" height="34" fill="#fff"/>`;
 if(r.rail!=null)s+=`<rect x="0" y="${r.rail-22}" width="400" height="44" fill="#7a746b"/><path d="M0 ${r.rail-12}H400M0 ${r.rail+12}H400" stroke="#d5dadf" stroke-width="4"/>`;
 if(r.water)s+='';const o=[];
 (r.o||[]).forEach((q,i)=>{const p=q.split(' '),k=+p[0],vx=X[Math.floor(k)]+(k%1?(k%1)*56:0),y=+p[1],t=p[2],c=p[3]||({bike:'green',ped:'orange',blind:'orange',moped:'purple',moto:'black'}[t]||'red'),ln=lanes[Math.floor(k)],op=p.slice(4),a=op.includes('left')?-90:op.includes('right')?90:op.includes('flip')?180:ln==='d'?180:0;
  const dy=op.find(z=>/^@-?\d+$/.test(z));o.push(`<g data-v="${i+1}" class="vh" transform="translate(${vx} ${y}) rotate(${a})"><g class="mv" style="--dy:${dy?dy.slice(1):(op.includes('still')?0:60)}px">${veh(t,c,{ind:op.includes('L')?'L':op.includes('R')?'R':'',sir:op.includes('siren')})}${op.includes('brake')?`<path d="M-10 ${LEN[t]/2-1}h6M4 ${LEN[t]/2-1}h6" stroke="#ff2a1a" stroke-width="5"/>`:''}${op.includes('door')?`<path d="M-12-4-30-8" stroke="${COL[c]}" stroke-width="5"/>`:''}</g><rect x="-24" y="-${LEN[t]/2+4}" width="48" height="${LEN[t]+8}" fill="transparent"/></g>`)});
 if(r.me){const p=r.me.split(' '),mx=X[+p[0]],y=+p[1],k=p[2];if(k==='L'||k==='R'){const nx=X[+p[0]+(k==='L'?-1:1)];s+=`<path d="M${mx} ${y-26}C${mx} ${y-70} ${nx} ${y-60} ${nx} ${y-120}" fill="none" stroke="#6db1ff" stroke-width="4.500" stroke-dasharray="9 6"/>`}
  o.push(`<g transform="translate(${mx} ${y})"><g class="mv" style="--dy:70px">${veh('car',own,{ind:k==='L'||k==='R'?k:''})}</g></g>${r.w?'':tag(mx,y+38,'You')}`)}
 for(const[c,sx,sy,z]of r.s||[])o.push(miniSign(c,sx,sy,z||.5));
 if(r.m){let i=0;o.push(`<rect x="${(400-tw)/2-8}" y="24" width="${tw+16}" height="6" fill="#8b9199"/>`);lanes.forEach((t,k)=>{const m=r.m[i++];if(!m)return;const cx=X[k];o.push(`<rect x="${cx-21}" y="6" width="42" height="42" rx="4" fill="#0c0d10"/>`+(m==='X'?`<path d="M${cx-11} 16l22 22M${cx+11} 16l-22 22" stroke="#ff3b30" stroke-width="5"/>`:m==='^'?`<path d="M${cx} 41V15M${cx-10} 30l10 11 10-11" stroke="#2ee06f" stroke-width="5" fill="none"/>`:m==='<'?`<path d="M${cx+11} 15l-20 22M${cx-10} 22v16h16" stroke="#fff" stroke-width="4.500" fill="none"/>`:m==='>'?`<path d="M${cx-11} 15l20 22M${cx+10} 22v16h-16" stroke="#fff" stroke-width="4.500" fill="none"/>`:`${/r$/.test(m)?`<circle cx="${cx}" cy="27" r="18" fill="none" stroke="#ff3b30" stroke-width="3"/>`:''}<text x="${cx}" y="34" font-size="19" font-weight="800" text-anchor="middle" fill="#fff" font-family="Overpass,Arial">${m.replace('r','')}</text>`))})}
 return wrap(s+o.join('')+(r.x||''))}
// Driver's-eye view. o: ["type x z extra"], x in lane widths from the car's own line, z distance (1 near .. 9 far)
const person=(c='#ee7a1a',k=0)=>`<g><circle cy="-54" r="6.500" fill="#6b4630"/><path d="M-8-46h16l3 24h-6L4 0h-8l-1-22h-6z" fill="${c}"/><path d="M-5-20-6 0h5l1-18 1 18h5L5-20z" fill="#27303b"/>${k===1?'<path d="M8-34 24-2" stroke="#fff" stroke-width="3"/><path d="M18-14l3 6" stroke="#d3121d" stroke-width="3.500"/>':''}</g>`;
const PV={
car:c=>`<rect x="-34" y="-7" width="11" height="9" fill="#15181c"/><rect x="23" y="-7" width="11" height="9" fill="#15181c"/><path d="M-36-6v-22q0-6 5-8l8-18q2-5 8-5h30q6 0 8 5l8 18q5 2 5 8v22z" fill="${c}"/><path d="M-22-37l6-16h32l6 16z" fill="#223140"/><rect x="-34" y="-30" width="11" height="8" rx="2" fill="#b3121b"/><rect x="23" y="-30" width="11" height="8" rx="2" fill="#b3121b"/><rect x="-11" y="-19" width="22" height="7" rx="1" fill="#f5b400"/>`,
front:c=>`<rect x="-34" y="-7" width="11" height="9" fill="#15181c"/><rect x="23" y="-7" width="11" height="9" fill="#15181c"/><path d="M-36-6v-22q0-6 5-8l8-18q2-5 8-5h30q6 0 8 5l8 18q5 2 5 8v22z" fill="${c}"/><path d="M-22-37l6-16h32l6 16z" fill="#2c4256"/><circle cx="-27" cy="-25" r="6" fill="#fffbe0"/><circle cx="27" cy="-25" r="6" fill="#fffbe0"/><path d="M-14-22h28v7h-28z" fill="#15181c"/>`,
van:c=>`<rect x="-36" y="-7" width="11" height="9" fill="#15181c"/><rect x="25" y="-7" width="11" height="9" fill="#15181c"/><rect x="-40" y="-92" width="80" height="87" rx="6" fill="${c}"/><path d="M0-92V-6" stroke="#0004" stroke-width="2"/><rect x="-32" y="-82" width="28" height="24" fill="#2c4256"/><rect x="4" y="-82" width="28" height="24" fill="#2c4256"/><rect x="-39" y="-34" width="8" height="14" fill="#b3121b"/><rect x="31" y="-34" width="8" height="14" fill="#b3121b"/>`,
truck:c=>`<rect x="-42" y="-9" width="15" height="11" fill="#15181c"/><rect x="27" y="-9" width="15" height="11" fill="#15181c"/><rect x="-48" y="-140" width="96" height="130" rx="3" fill="${c}"/><path d="M0-140V-14" stroke="#0004" stroke-width="2"/><rect x="-48" y="-22" width="96" height="10" fill="#333"/><path d="M-44-20h12v6h-12zM32-20h12v6H32z" fill="#d9232e"/>`,
bus:()=>`<rect x="-42" y="-9" width="13" height="11" fill="#15181c"/><rect x="29" y="-9" width="13" height="11" fill="#15181c"/><rect x="-46" y="-122" width="92" height="114" rx="8" fill="#c4182b"/><rect x="-38" y="-108" width="76" height="42" rx="3" fill="#2c4256"/><rect x="-24" y="-120" width="48" height="9" fill="#15181c"/><path d="M-44-34h9v12h-9zM35-34h9v12h-9z" fill="#ff6a5c"/>`,
tram:()=>`<rect x="-40" y="-138" width="80" height="134" rx="10" fill="#0a7d84"/><rect x="-32" y="-118" width="64" height="52" rx="4" fill="#22313d"/><rect x="-22" y="-133" width="44" height="11" fill="#15181c"/><circle cx="-27" cy="-28" r="6" fill="#fffbe0"/><circle cx="27" cy="-28" r="6" fill="#fffbe0"/><path d="M-32-4h64v5h-64z" fill="#22313d"/>`,
bike:c=>`<rect x="-2.500" y="-26" width="5" height="26" rx="2" fill="#15181c"/><path d="M-15-38h30" stroke="#15181c" stroke-width="3"/><path d="M-9-58h18l3 27H-12z" fill="${c}"/><path d="M-8-32l-1 20h5l2-18zM8-32l1 20H4L2-30z" fill="#27303b"/><circle cy="-66" r="7" fill="#6b4630"/><circle cy="-20" r="2.500" fill="#f33"/>`,
moto:c=>`<rect x="-5" y="-28" width="10" height="28" rx="4" fill="#15181c"/><path d="M-17-42h34" stroke="#15181c" stroke-width="4"/><path d="M-12-64h24l4 32h-32z" fill="${c}"/><circle cy="-72" r="9" fill="#eee"/><rect x="-6" y="-30" width="12" height="6" fill="#d9232e"/>`,
ped:c=>person(c),blind:c=>person(c,1),
child:c=>`<g transform="scale(.72)">${person(c)}</g>`,
ball:()=>`<circle cy="-8" r="8" fill="#fff" stroke="#222" stroke-width="1.500"/><path d="M-3-11h6l2 5-5 4-5-4z" fill="#222"/>`,
deer:()=>`<path d="M-26 0v-22l-4-10 6-8h32l10-16-4-10 4 1 3 7 4-8 3 1-3 11 8 7-3 4-8-1-9 20v24h-5V-20h-24V0z" fill="#7a4a24"/>`,
tractor:c=>`<rect x="-40" y="-44" width="20" height="46" rx="6" fill="#15181c"/><rect x="20" y="-44" width="20" height="46" rx="6" fill="#15181c"/><rect x="-24" y="-90" width="48" height="76" rx="4" fill="${c}"/><rect x="-18" y="-84" width="36" height="32" fill="#2c4256"/><path d="M0-34 12-14h-24z" fill="#ff5a00" stroke="#fff"/>`,
horse:()=>`<path d="M-9 0v-34q-4-20 9-20t9 20V0H5v-24h-10V0z" fill="#6b3f1f"/><g transform="translate(0 -36) scale(.8)">${person('#1466d8')}</g>`,
fallen:()=>`<g transform="translate(-34 -8) rotate(84)">${PV.moto('#444')}</g><g transform="translate(26 -6) rotate(-86) scale(.8)">${person('#1466d8')}</g>`,
tree:()=>`<rect x="-7" y="-60" width="14" height="60" fill="#6a4a2f"/><circle cy="-112" r="46" fill="#4f7d3b"/><circle cx="-14" cy="-124" r="26" fill="#65964d"/>`,
house:c=>`<rect x="-90" y="-150" width="180" height="150" fill="${c||'#a9583f'}"/><path d="M-98-150 0-218l98 68z" fill="#5b3a30"/><g fill="#dfe9ef" stroke="#fff" stroke-width="4"><rect x="-70" y="-128" width="42" height="44"/><rect x="28" y="-128" width="42" height="44"/><rect x="28" y="-60" width="42" height="40"/></g><rect x="-66" y="-62" width="34" height="62" fill="#264c3b"/>`,
cone:()=>`<path d="M-9 0 0-34 9 0z" fill="#ff6a13"/><path d="M-6-11h12l-2-8h-8z" fill="#fff"/>`,
tri:()=>`<path d="M0-26 17 2h-34z" fill="#fff" stroke="#d3121d" stroke-width="6" stroke-linejoin="round"/>`,
};
const near=(x0,z0,x,z,pos)=>{const[X0,Y0,k0]=pos(x0,z0),[X,Y,k]=pos(x,z);return`class="clip" style="--cx:${((X0-X)/k).toFixed(1)}px;--cy:${((Y0-Y)/k).toFixed(1)}px;--cs:${(k0/k).toFixed(3)}"`};
function drawP(p){const HY=150,W=400,H=330,night=p.sky==='night',fog=p.sky==='fog',col=(a,b)=>night?b:a;
 const pos=(x,z)=>[200+(x*108)/z,HY+150/z,1.95/z];
 let s=`<defs><linearGradient id="sk${p.sky||''}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${{night:'#0b1330',fog:'#b9c1c7',rain:'#76848f',sun:'#ffcf73',dusk:'#48507a'}[p.sky]||'#6fb4e8'}"/><stop offset="1" stop-color="${{night:'#1d2a52',fog:'#d2d8dc',rain:'#a9b4bb',sun:'#fff3cf',dusk:'#f09a6a'}[p.sky]||'#d9eefb'}"/></linearGradient></defs><rect width="${W}" height="${HY+2}" fill="url(#sk${p.sky||''})"/>`;
 if(p.sky==='sun')s+='<circle cx="230" cy="112" r="34" fill="#fff" opacity=".95"/><circle cx="230" cy="112" r="74" fill="#fff" opacity=".45"/>';
 s+=`<rect y="${HY}" width="${W}" height="${H-HY}" fill="${p.snow?'#e8eef2':col('#93b873','#23372a')}"/>`;
 const L=p.lanes||[-1.5,.5],a=L[0],b=L[L.length-1],q=(x,z)=>pos(x,z).slice(0,2).map(n=>n.toFixed(1)).join();
 const strip=(x1,x2,c)=>`<path d="M${q(x1,.8)} ${q(x1,40)} ${q(x2,40)} ${q(x2,.8)}z" fill="${c}"/>`;
 if(p.walk!==0)s+=strip(a-.55,a,col('#cfc9bd','#4b4d50'))+strip(b,b+.55,col('#cfc9bd','#4b4d50'));
 s+=strip(a,b,p.snow?'#cbd5db':col('#666c74','#33373d'));if(p.cyc)s+=strip(b,b+.42,col('#b5533f','#5e3128'));
 if(p.icy)s+=`<path d="M${q(a,2.6)} ${q(a,1.6)} ${q(b,1.6)} ${q(b,2.6)}z" fill="#cfe9f7" opacity=".7"/>`;
 if(p.cl)s+='<g class="dash">';for(const x of L.slice(1,-1).concat(p.mid===0?[]:L.length===2?[-.5]:[]))for(let z=.9;z<14;z*=1.42){const z2=p.solid?z*1.43:z*1.2;s+=`<path d="M${q(x-.02,z)} ${q(x-.02,z2)} ${q(x+.02,z2)} ${q(x+.02,z)}z" fill="#fff"/>`}
 if(p.cl)s+='</g>';
 for(const[x,t]of p.ln||[]){const c={y:'#ffc400',Y:'#ffc400',b:'#1466d8'}[t]||'#fff',w=.028;if(t==='-'||t==='Y')for(let z=.9;z<14;z*=1.42)s+=`<path d="M${q(x-w,z)} ${q(x-w,z*1.2)} ${q(x+w,z*1.2)} ${q(x+w,z)}z" fill="${c}"/>`;else s+=strip(x-w,x+w,c)}
 if(p.z){for(let x=a+.06;x<b;x+=.24)s+=`<path d="M${q(x,p.z)} ${q(x,p.z*1.3)} ${q(x+.12,p.z*1.3)} ${q(x+.12,p.z)}z" fill="#fff"/>`}
 if(p.st){for(let x=-.42;x<.44;x+=.19)s+=`<path d="M${q(x,p.st*1.14)} ${q(x+.15,p.st*1.14)} ${q(x+.075,p.st)}z" fill="#fff"/>`}
 if(p.cross)s+=`<path d="M0 ${pos(0,p.cross)[1]}H400V${pos(0,p.cross*1.45)[1]}H0z" fill="${col('#666c74','#33373d')}"/>`;
 if(p.rail)s+=`<path d="M0 ${pos(0,p.rail)[1]}H400V${pos(0,p.rail*1.3)[1]}H0z" fill="#7a6f60"/><path d="M0 ${pos(0,p.rail*1.06)[1]}H400M0 ${pos(0,p.rail*1.22)[1]}H400" stroke="#dfe3e6" stroke-width="2"/>`;
 const it=[];const wide=Math.max(b,.5);const deco=p.bg==='town'?['house -3.1 5','house -3.3 8 #8d9aa5','house 2.2 6 #b98a5a','house 2.4 9','tree -2.3 3.4','tree 1.6 4.4']:p.bg==='mway'?['tree -4.4 7','tree 3.4 8','tree 4 6']:p.bg==='none'?[]:['tree -2.7 3.6','tree 2 4.6','tree -3 6','tree 2.5 7','tree -3.4 9'];(deco.map(d=>{const q=d.split(' ');if(+q[1]>0)q[1]=+q[1]+wide-.5;else q[1]=+q[1]+Math.min(a+1.5,0);return q.join(' ')})).concat(p.o||[]).forEach(o=>{const[t,x,z,c,...r]=o.split(' ');const[X,Y,k]=pos(+x,+z);const fr=r.find(e=>e.startsWith('f:')),mv=p.cl&&!r.includes('=')?(fr?fr.slice(2).split(',').map(Number):[+x,+z+p.cl]):null;let g=PV[t](COL[c]||c||'#8b9199');
  if(r.includes('brake'))g+=`<g fill="#ff2a1a"><rect x="-35" y="-31" width="13" height="10" rx="2"/><rect x="22" y="-31" width="13" height="10" rx="2"/><rect x="-10" y="-57" width="20" height="4"/></g>`;
  if(r.includes('L'))g+=`<circle class="blink" cx="-34" cy="-34" r="7" fill="#ff9d00"/>`;if(r.includes('R'))g+=`<circle class="blink" cx="34" cy="-34" r="7" fill="#ff9d00"/>`;
  if(r.includes('blue'))g+=`<g class="blink" fill="#1a6dff"><circle cx="-18" cy="-${t==='van'?96:62}" r="8"/><circle cx="18" cy="-${t==='van'?96:62}" r="8"/></g>`;
  if(r.includes('beam'))g+=`<circle cx="-27" cy="-25" r="34" fill="#fff" opacity=".55"/><circle cx="27" cy="-25" r="34" fill="#fff" opacity=".55"/><circle cx="0" cy="-25" r="90" fill="#fff" opacity=".22"/>`;
  it.push([+z,`<g transform="translate(${X} ${Y}) scale(${k})"><g ${mv?near(mv[0],mv[1],+x,+z,pos):''}>${g}</g></g>`])});
 (p.s||[]).forEach(o=>{const[c,x,z,big]=o.split(' ');const[X,Y,k]=pos(+x,+z),m=(big||1)*.62*k;it.push([+z,`<g><path d="M${X} ${Y}V${Y-118*k*(big?1.15:1)}" stroke="#8b9199" stroke-width="${4*k}"/><g transform="translate(${X-50*m} ${Y-(150*(big?1.12:1))*k-50*m+50*m}) scale(${m})">${SIGNS[c].s}</g></g>`])});
 if(p.tl){const[X,Y,k]=pos(.95,p.tz||2);it.push([p.tz||2,`<g transform="translate(${X} ${Y}) scale(${k})"><path d="M0 0V-70" stroke="#555" stroke-width="5"/><rect x="-14" y="-142" width="28" height="74" rx="6" fill="#16181d" stroke="#fff"/>${['r','y','g'].map((c,i)=>`<circle cy="${-129+i*23}" r="9" fill="${p.tl.includes(c)?{r:'#ff3b30',y:'#ffb800',g:'#2ee06f'}[c]:'#3a3d42'}" ${p.tl.includes('*')?'class="blink"':''}/>`).join('')}</g>`])}
 if(p.xl){for(const x of[.95,-1.95]){const[X,Y,k]=pos(x,p.rail||2);it.push([p.rail||2,`<g transform="translate(${X} ${Y}) scale(${k*.9})"><path d="M0 0V-120" stroke="#ddd" stroke-width="6"/><g transform="translate(-30 -160) scale(.6)">${SIGNS.J12.s}</g><circle cx="-13" cy="-88" r="10" fill="#ff2a1a" class="blink"/><circle cx="13" cy="-88" r="10" fill="#7a1010"/>${x>0?'<path d="M0-40H-190" stroke="#fff" stroke-width="8"/><path d="M-10-40H-190" stroke="#d3121d" stroke-width="8" stroke-dasharray="26 26"/>':''}</g>`])}}
 it.sort((m,n)=>n[0]-m[0]);s+=it.map(i=>i[1]).join('');
 if(fog)s+=`<rect y="60" width="400" height="${p.vis||150}" fill="#d2d8dc" opacity=".82"/>`;
 if(p.sky==='rain')s+=`<g stroke="#e4eef5" stroke-width="1.600" opacity=".7">${Array.from({length:46},(_,i)=>`<path d="M${(i*67)%400} ${(i*41)%270}l-5 15"/>`).join('')}</g>`;
 if(night)s+=`<path d="M90 330 170 158h60l80 172z" fill="#fff6c9" opacity=".17"/>`;
 if(p.own){const[x,z,...r]=p.own.split(' ');const[X,Y,k]=pos(+x,+z);s+=`<g transform="translate(${X} ${Y}) scale(${k})"><ellipse cy="-1" rx="44" ry="7" fill="#0004"/>${PV.car('#fbfbf9')}<path d="M-15-58h30v-5h-30z" fill="#0b57a8"/>${r.includes('R')?'<circle class="blink" cx="31" cy="-33" r="6" fill="#ff9d00"/>':''}${r.includes('L')?'<circle class="blink" cx="-31" cy="-33" r="6" fill="#ff9d00"/>':''}</g>`;return wrap(s,H)}
 // bonnet, dashboard, mirror
 s+=`<path d="M0 330V292q200-42 400 0v38z" fill="#101a2c"/><path d="M0 292q200-42 400 0" stroke="#33486b" stroke-width="2" fill="none"/>`;
 if(p.v)s+=`<g transform="translate(200 306)"><rect x="-46" y="-17" width="92" height="34" rx="8" fill="#000"/><text y="8" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Overpass,Arial">${p.v}<tspan font-size="11"> km/h</tspan></text></g>`;
 if(p.ind)s+=`<path class="blink" d="${p.ind==='R'?'M262 306l14-9v5h12v8h-12v5z':'M138 306l-14-9v5h-12v8h12v5z'}" fill="#2ee06f"/>`;
 if(!p.nm)s+=`<g transform="translate(286 8)"><rect width="104" height="34" rx="7" fill="#101a2c"/><rect x="4" y="4" width="96" height="26" rx="4" fill="${night?'#1d2a52':'#b9cddb'}"/><path d="M34 30 48 14h8l14 16z" fill="#666c74"/>${p.mir?`<g transform="translate(${p.mir==='bike'?74:52} 30) scale(${p.mir==='truck'?.18:.3})">${PV[p.mir==='car'?'front':p.mir](p.mir==='bike'?'#1f9d55':'#d9232e')}${p.mirblue?'<g class="blink" fill="#1a6dff"><circle cx="-18" cy="-94" r="13"/><circle cx="18" cy="-94" r="13"/></g>':''}</g>`:''}</g>`;
 return wrap(s,H)}
export { G, COL, SIGNS, signSvg, drawJ, drawB, drawR, drawP, order, parseJ, yields, vname, cap, wrap, veh, PV, miniSign };
