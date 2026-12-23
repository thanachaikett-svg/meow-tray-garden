{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const PIECES=[['title','ชื่อผลงาน'],['list','รายการพันธุ์ไม้'],['elev','รูปด้านหน้า'],['bar','มาตราส่วน'],['front','ลูกศรด้านหน้า'],['idea','แนวคิด']];
const NEW=()=>({m:null,items:[],n:1,dia:12,env:'ชื้น',name:'',by:'',idea:'',scale:0,pcs:[],tab:'design',left:null,theme:null,teach:null,late:false,demo:false});
let S=NEW(),undo=[],redo=[],sel=null,cat='ไม้ประธาน',tick=null,best={};
try{best=JSON.parse(localStorage.getItem('meow-tray')||'{}')}catch{}
const mission=()=>MISSIONS.find(m=>m.id==S.m),needs=()=>S.theme!=null?THEMES[S.theme].need:mission()?.need||[];
const R=()=>S.dia*2.54/2;
const W=i=>{const p=K[i.k];return p.w[0]+(p.w[1]-p.w[0])*i.s},H=i=>{const p=K[i.k];return p.h[0]+(p.h[1]-p.h[0])*i.s};
let tt;const toast=t=>{$('toast').textContent=t;$('toast').className='on';clearTimeout(tt);tt=setTimeout(()=>$('toast').className='',2200)};
const snap=()=>{undo.push(JSON.stringify(S.items));if(undo.length>60)undo.shift();redo=[]};
const hist=(a,b)=>{if(!a.length)return;b.push(JSON.stringify(S.items));S.items=JSON.parse(a.pop());sel=null;draw()};

// ---------- เลขรายการพันธุ์ไม้ ----------
function schedule(){const g={};for(const i of S.items){(g[i.k]??=[]).push(i)}
 return ALL.filter(p=>g[p.id]).map((p,n)=>{const a=g[p.id],hs=a.map(H),ws=a.map(W),rg=v=>{const x=Math.round(Math.min(...v)),y=Math.round(Math.max(...v));return x==y?`${x||1}`:`${x}–${y}`};return{no:n+1,p,q:a.length,h:p.flat?'-':rg(hs),w:rg(ws)}})}

// ---------- วาดแปลน ----------
const layer=a=>[...a].sort((x,y)=>(K[y.k].flat?1:0)-(K[x.k].flat?1:0)||H(x)-H(y)||x.o-y.o);
function planSvg(grid,uid){const r=R(),no=Object.fromEntries(schedule().map(s=>[s.p.id,s.no]));let s=`<defs><clipPath id="c${uid}"><circle r="${r}"/></clipPath></defs><circle r="${r+1}" fill="#e3a983" stroke="${INK}" stroke-width=".25"/><circle r="${r}" fill="#efe0c6" stroke="${INK}" stroke-width=".2"/>`;
 const flats=layer(S.items).filter(i=>K[i.k].flat),rest=layer(S.items).filter(i=>!K[i.k].flat);
 const g=i=>`<g data-id="${i.o}" transform="translate(${f1(i.x)} ${f1(i.y)})"><g transform="rotate(${i.r})">${sym(K[i.k],W(i),H(i))}</g>${uid=='p'&&sel==i.o?`<circle r="${f1(W(i)/2+.6)}" fill="none" stroke="#2f7f86" stroke-width=".35" stroke-dasharray="1 .6"/>`:''}</g>`;
 s+=`<g clip-path="url(#c${uid})">${flats.map(g).join('')}</g>`;
 if(grid){let d='';const m=Math.ceil(r/5)*5;for(let v=-m;v<=m;v+=5)d+=`M${v} ${-m}V${m}M${-m} ${v}H${m}`;s+=`<path d="${d}" stroke="#8a9f94" stroke-width=".09" fill="none" stroke-dasharray=".5 .4" pointer-events="none"/>`;for(let v=-m,j=0;v<m;v+=5,j++)s+=`<text x="${v+2.5}" y="${-m-.5}" text-anchor="middle" font-size="1.4" fill="#7a5d4f">${String.fromCharCode(65+j)}</text><text x="${-m-1.2}" y="${v+3}" text-anchor="middle" font-size="1.4" fill="#7a5d4f">${j+1}</text>`}
 s+=rest.map(g).join('');
 const hid=i=>K[i.k].flat&&rest.some(j=>Math.hypot(i.x-j.x,i.y-j.y)<W(j)/2+.6),keep=i=>!hid(i)||(S.items.filter(j=>j.k==i.k).every(hid)&&S.items.find(j=>j.k==i.k)==i);
 s+=layer(S.items).filter(keep).map(i=>{const a=.7,rr=K[i.k].flat?0:W(i)*.0;return`<g pointer-events="none" data-n="${i.o}" transform="translate(${f1(i.x+rr)} ${f1(i.y)})"><circle r="1.15" fill="#fffdf7" stroke="${INK}" stroke-width=".14"/><text y=".55" text-anchor="middle" font-size="1.55" fill="${INK}" font-weight="600">${no[i.k]}</text></g>`}).join('');
 return s}
const KY=.42;
function sceneSvg(elev){const r=R(),ky=elev?0:KY,u=elev?'e':'s';let s='';
 if(!elev)s+=`<ellipse cx="0" cy="${r*KY+4.5}" rx="${r*1.18}" ry="${r*.3}" fill="#a9c98d"/>`;
 s+=`<path d="M${-r-1} 0C${-r*.99} ${(r*ky+7)*.8} ${-r*.75} ${r*ky+7} 0 ${r*ky+7}S${r*.99} ${(r*ky+7)*.8} ${r+1} 0Z" fill="#dc9a74" stroke="${INK}" stroke-width=".28"/>`;
 if(!elev)s+=`<defs><clipPath id="cs"><ellipse rx="${r}" ry="${r*KY}"/></clipPath></defs><ellipse rx="${r+1}" ry="${r*KY+.7}" fill="#eeb591" stroke="${INK}" stroke-width=".28"/><ellipse rx="${r}" ry="${r*KY}" fill="#8f6a52"/>`;
 const g=i=>`<g data-id="${i.o}" transform="translate(${f1(i.x)} ${f1(i.y*ky)})">${!elev&&!K[i.k].flat?`<ellipse rx="${f1(W(i)*.36)}" ry="${f1(W(i)*.12)}" fill="#4c362c" opacity=".2"/>`:''}${art(K[i.k],W(i),H(i))}${!elev&&sel==i.o?`<ellipse rx="${f1(W(i)*.55)}" ry="${f1(W(i)*.24)}" fill="none" stroke="#2f7f86" stroke-width=".4" stroke-dasharray="1 .7"/>`:''}</g>`;
 if(!elev)s+=`<g clip-path="url(#cs)">${S.items.filter(i=>K[i.k].flat).map(g).join('')}</g>`;
 s+=S.items.filter(i=>!K[i.k].flat).sort((a,b)=>a.y-b.y).map(g).join('');return s}
function backdrop(x,y,w,h){let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#dff0e4"/>`;for(const[a,b,c,d]of[[-.42,.52,.2,'#c3dfc4'],[.4,.5,.22,'#c3dfc4'],[0,.55,.18,'#cfe6cc'],[-.2,.62,.14,'#b2d3ae'],[.2,.62,.15,'#b2d3ae']])s+=el(cloud(x+w*(.5+a),y+h*b,w*c,h*c,11),d,0);return s+`<rect x="${x}" y="${y+h*.66}" width="${w}" height="${h}" fill="#bfdb9e"/>`}

// ---------- เกณฑ์ตรวจ 100 คะแนน ----------
function score(){const it=S.items,P=it.filter(i=>K[i.k].sci),by=r=>P.filter(i=>K[i.k].role==r),r=R(),A=by('ประธาน'),B=by('รอง'),C=by('คลุมดิน'),kinds=sp(it),dec=it.filter(i=>!K[i.k].sci),c=[];
 const add=(g,id,n,max,v,why)=>c.push({g,id,n,max,v:Math.max(0,Math.min(max,Math.round(it.length?v:0))),why:it.length?why:'ยังไม่มีอะไรในถาด'});
 // 1 การเตรียมงาน
 const D=scaleInfo(),dr=[[S.pcs.includes('title')&&S.name.trim(),1,'ชื่อผลงาน'],[S.pcs.includes('idea')&&S.idea.trim().length>=20,2,'แนวคิดอย่างน้อย 20 ตัวอักษร'],[S.pcs.includes('list'),2,'รายการพันธุ์ไม้'],[D.ok&&S.pcs.includes('bar'),3,'มาตราส่วนที่ลงกระดาษพอดี'],[S.pcs.includes('elev'),1,'รูปด้านหน้า'],[S.pcs.includes('front'),1,'ลูกศรด้านหน้า']],miss=dr.filter(x=>!x[0]).map(x=>x[2]);
 add('การเตรียมงาน','draw','การเขียนแบบ',10,dr.reduce((a,x)=>a+(x[0]?x[1]:0),0),miss.length?'ยังขาด '+miss.join(', '):'แผ่นแบบครบทุกส่วน');
 const bad=P.filter(i=>K[i.k].env!=S.env);
 add('การเตรียมงาน','pick','การเลือกพันธุ์ไม้และวัสดุ',10,Math.min(kinds,3)/3*4+(P.length?4*(1-bad.length/P.length):0)+(dec.some(i=>K[i.k].role=='วัสดุธรรมชาติ')?2:0),kinds<3?`ใช้พันธุ์ไม้ ${kinds} ชนิด กติกากำหนดอย่างน้อย 3 ชนิด`:bad.length?`${K[bad[0].k].n} ไม่เหมาะกับถาดแบบ${S.env}`:dec.some(i=>K[i.k].role=='วัสดุธรรมชาติ')?'พันธุ์ไม้ต้องการแสงและน้ำใกล้กัน และมีวัสดุธรรมชาติ':'เพิ่มวัสดุธรรมชาติ เช่น หิน กรวด หรือขอนไม้');
 // 2 กระบวนการ
 const av=a=>a.reduce((s,i)=>s+i.o,0)/a.length,ord=(a,b)=>a.length&&b.length&&av(a)<av(b);
 add('กระบวนการทำงาน','step','ขั้นตอนการจัด',10,(A.length&&P.reduce((m,i)=>i.o<m.o?i:m)==A.reduce((m,i)=>i.o<m.o?i:m)?4:0)+(ord(A,B)?3:0)+(ord(A.concat(B),C)?3:0),'ลำดับที่แนะนำคือ ไม้ประธาน ไม้รอง แล้วจึงไม้คลุมดิน');
 const out=it.filter(i=>Math.hypot(i.x,i.y)>r-1.2&&!K[i.k].flat);let hit=0;const solid=it.filter(i=>!K[i.k].flat);solid.forEach((a,i)=>solid.slice(i+1).forEach(b=>{if(Math.hypot(a.x-b.x,a.y-b.y)<(W(a)+W(b))*.17)hit++}));
 add('กระบวนการทำงาน','tidy','ความสะอาดเรียบร้อย',10,10-out.length*3-hit*2,out.length?`มี ${out.length} ชิ้นชิดหรือล้นขอบถาด`:hit?`มี ${hit} คู่ที่โคนซ้อนกัน`:'ไม่มีชิ้นใดล้นขอบหรือโคนซ้อนกัน');
 add('กระบวนการทำงาน','time','ทันเวลา',10,S.late?0:10,S.late?'หมดเวลาก่อนส่งแบบ':mission()?.time?'ส่งภายในเวลา':'ภารกิจฝึกไม่จับเวลา');
 // 3 ผลงาน
 let cov=0,tot=0;for(let x=-r;x<=r;x+=1.4)for(let y=-r;y<=r;y+=1.4)if(x*x+y*y<r*r){tot++;if(it.some(i=>(x-i.x)**2+(y-i.y)**2<(W(i)*.5*(K[i.k].flat?.95:.7))**2))cov++}cov/=tot;
 add('ผลงาน','neat','ความประณีต',10,cov/.75*10,`ปิดหน้าดินแล้ว ${Math.round(cov*100)}% ของถาด ควรได้ราว 75%`);
 let mw=0,mx=0,my=0;for(const i of solid){const m=W(i)*H(i);mw+=m;mx+=m*i.x;my+=m*i.y}const off=mw?Math.hypot(mx/mw,my/mw)/r:1,dir=mw?(Math.abs(mx)>Math.abs(my)?(mx>0?'ขวา':'ซ้าย'):(my>0?'หน้า':'หลัง')):'';
 add('ผลงาน','bal','ความสมดุล',10,off<=.2?10:10-(off-.2)/.4*10,off<=.2?'น้ำหนักภาพอยู่ใกล้กลางถาด':`น้ำหนักภาพเอียงไปด้าน${dir} ลองเพิ่มของฝั่งตรงข้าม`);
 const big=A.length?A.reduce((m,i)=>H(i)>H(m)?i:m):null,fo=big?Math.hypot(big.x,big.y)/r:0,h1=(A.length&&1)+(B.length&&1)+(C.length&&1);
 const hv=[h1/3*6,big&&fo>.12&&fo<.62?4:0,big&&big.y<=1?3:0,A.length>0&&A.length<4?2:0];
 add('ผลงาน','harm','ความกลมกลืนและสวยงาม',15,hv.reduce((a,b)=>a+b),h1<3?'ควรมีครบสามระดับ: ไม้ประธาน ไม้รอง ไม้คลุมดิน':!hv[1]?'วางไม้ประธานเยื้องจากกลางถาดเล็กน้อย':!hv[2]?'เลื่อนไม้ประธานไปด้านหลัง จะได้ไม่บังต้นเล็ก':!hv[3]?'ไม้ประธานมากเกินไป จุดเด่นจึงแย่งกัน':'ไล่ระดับสูงต่ำดีและจุดเด่นชัด');
 const nd=needs(),okn=nd.filter(n=>n[1](it)).length,auto=(nd.length?okn/nd.length:1)*10+(new Set(dec.map(i=>i.k)).size>1?2:0)+(S.idea.trim().length>=20?3:0);
 add('ผลงาน','idea','ความคิดริเริ่มสร้างสรรค์',15,S.teach??auto,S.teach!=null?'คะแนนที่ครูให้':`ตรงโจทย์ ${okn}/${nd.length} ข้อ ส่วนนี้เป็นค่าประมาณ ครูปรับได้ด้านล่าง`);
 const sum=c.reduce((a,x)=>a+x.v,0);return{c,sum,bad,out,medal:sum>=80?'เหรียญทอง':sum>=70?'เหรียญเงิน':sum>=60?'เหรียญทองแดง':'เข้าร่วม'}}
function scaleInfo(){if(!S.scale)return{ok:false,t:`ถาด ${S.dia} นิ้ว = ${f1(S.dia*2.54)} ซม. กระดาษ A3 กว้าง 42 สูง 29.7 ซม. เลือกมาตราส่วนที่ถาดลงช่องแปลนพอดี`};const d=S.dia*2.54/S.scale,t=`ขนาดบนกระดาษ = ${f1(S.dia*2.54)} ÷ ${S.scale} = ${d.toFixed(1)} ซม. `;return d>22?{ok:false,t:t+'ใหญ่เกินช่องแปลน 22 ซม.'}:d<10?{ok:false,t:t+'เล็กเกินไป อ่านสัญลักษณ์ยาก'}:{ok:true,t:t+'พอดีกับช่องแปลน'}}

// ---------- คำแนะนำของแมว ----------
function tip(){const it=S.items,q=score(),g=i=>q.c.find(x=>x.id==i);
 if(S.tab=='sheet')return S.scale?(PIECES.length-S.pcs.length?`ลากป้ายอีก ${PIECES.length-S.pcs.length} ชิ้นลงบนแผ่นแบบ`:'แผ่นแบบครบแล้ว ส่งตรวจได้เลย'):'เริ่มจากคำนวณมาตราส่วนให้ถาดลงกระดาษ A3 พอดี';
 if(S.tab=='result')return q.sum>=80?'เยี่ยมมาก เอาแผ่นแบบนี้ไปจัดถาดจริงได้เลย':'กลับไปแก้ข้อที่แถบคะแนนยังสั้น แล้วส่งใหม่ได้เสมอ';
 if(!it.length)return'ลากไม้ประธานลงบนแปลนเป็นต้นแรก วางเยื้องกลางไปด้านหลังนิดหนึ่ง';
 if(q.bad.length)return`${K[q.bad[0].k].n} เป็นไม้ถาด${K[q.bad[0].k].env} แต่ถาดนี้เป็นแบบ${S.env} ดูแลร่วมกันยาก`;
 if(q.out.length)return`${K[q.out[0].k].n} อยู่ชิดขอบถาดเกินไป ขยับเข้ามาอีกนิด`;
 if(!it.some(i=>K[i.k].role=='ประธาน'))return'ยังไม่มีไม้ประธาน สวนจึงยังไม่มีจุดเด่น';
 if(!it.some(i=>K[i.k].role=='รอง'))return'ต่อไปวางไม้รองขนาบไม้ประธาน ให้ความสูงลดหลั่นกัน';
 for(const n of needs())if(!n[1](it))return'โจทย์ยังต้องการ: '+n[0];
 for(const i of['harm','bal','tidy','pick','neat'])if(g(i).v<g(i).max*.85)return g(i).why;
 return'ถาดสมบูรณ์แล้ว ไปต่อที่แผ่นแบบได้เลย'}

// ---------- แสดงผล ----------
function draw(){const r=R(),m=Math.ceil(r/5)*5+3;
 $('plan').setAttribute('viewBox',`${-m} ${-m-1} ${2*m} ${2*m+3}`);
 $('plan').innerHTML=planSvg(true,'p')+`<path d="M0 ${r+1.4}l-1.2 1.6h.8v1.1h.8v-1.1h.8z" fill="${INK}"/><text x="2" y="${r+3.7}" font-size="1.5" fill="${INK}">ด้านหน้า</text>`;
 const sw=2*r+8,top=r*KY+27,bot=r*KY+9;$('scene').setAttribute('viewBox',`${-sw/2} ${-top-4} ${sw} ${top+bot+4}`);
 $('scene').innerHTML=backdrop(-sw*2,-top*1.6,sw*4,(top+bot)*1.5)+sceneSvg();
 $('undo').disabled=!undo.length;$('redo').disabled=!redo.length;
 inspect();
 $('need').innerHTML=needs().map(n=>{const o=n[1](S.items);return`<span class="${o?'ok':''}">${o?'ครบ: ':''}${n[0]}</span>`}).join('');
 $('tip').textContent=tip();persist()}
function inspect(){const i=S.items.find(x=>x.o==sel);if(!i){$('insp').innerHTML='<span>แตะหรือลากต้นไม้จากชั้นวาง แตะชิ้นในแปลนเพื่อปรับขนาด หมุน หรือลบ ลากออกนอกถาดเพื่อเอาออก</span>';return}const p=K[i.k];
 $('insp').innerHTML=`${symT(p)}<b>${p.n}</b><span id="dim"></span><label>ขนาด <input id="iS" type="range" min="0" max="1" step=".05" value="${i.s}"></label><label>หมุน <input id="iR" type="range" min="0" max="345" step="15" value="${i.r}"></label><button id="iC">ทำสำเนา</button><button id="iD">ลบ</button>`;
 const dim=()=>$('dim').textContent=(p.flat?'':`สูง ${Math.round(H(i))} ซม. `)+`กว้าง ${Math.round(W(i))} ซม.`;dim();
 let once=0;const live=()=>{if(!once++)snap();i.s=+$('iS').value;i.r=+$('iR').value;dim();const f=document.activeElement.id;$('plan').innerHTML=planSvg(true,'p')};
 $('iS').oninput=$('iR').oninput=live;$('iS').onchange=$('iR').onchange=e=>{const f=e.target.id;draw();$(f)?.focus()};
 $('iC').onclick=()=>{const n=add(i.k,i.x+3,i.y+2);if(n){n.s=i.s;n.r=i.r;draw()}};$('iD').onclick=()=>{snap();S.items=S.items.filter(x=>x!=i);sel=null;draw()}}
function shelf(){$('cats').innerHTML=CATS.map(c=>`<button aria-pressed="${c==cat}" data-c="${c}">${c}</button>`).join('');
 $('items').innerHTML=ALL.filter(p=>catOf(p)==cat).map(p=>`<button class="it ${p.env=='แห้ง'?'dry':''}" data-k="${p.id}">${thumb(p)}<span>${p.n}</span><small>${p.env?'ถาด'+p.env+' ':''}${p.flat?'กว้าง '+p.w.join('–'):'สูง '+p.h.join('–')} ซม.</small></button>`).join('')}
function add(k,x,y){const r=R(),d=Math.hypot(x,y);if(d>r+3){toast('วางลงในถาดนะ');return}if(S.items.length>=60){toast('ถาดเต็มแล้ว (60 ชิ้น)');return}snap();const it={o:S.n++,k,x:+x.toFixed(1),y:+y.toFixed(1),s:.4,r:0};S.items.push(it);sel=it.o;draw();return it}
function auto(k){const r=R(),w=K[k].w[0]/2;let b=null;for(let q=.15;q<.8;q+=.12)for(let t=0;t<12;t++){const x=q*r*Math.cos(t*.524-2),y=q*r*Math.sin(t*.524-2),o=S.items.filter(i=>!!K[i.k].flat==!!K[k].flat).reduce((s,i)=>s+Math.max(0,w+W(i)/2-Math.hypot(i.x-x,i.y-y)),0)+q;if(!b||o<b[0])b=[o,x,y]}add(k,b[1],b[2])}

// ---------- ลากแล้ววาง ----------
function dragNew(e,html,drop,host){const x0=e.clientX,y0=e.clientY,t=e.currentTarget||e.target,id=e.pointerId;let on=false;const G=$('ghost');
 const mv=v=>{if(v.pointerId!=id)return;if(!on&&Math.hypot(v.clientX-x0,v.clientY-y0)>7){on=true;(host||document.body).append(G);G.innerHTML=html;G.hidden=false}if(on){G.style.left=v.clientX+'px';G.style.top=v.clientY+'px'}};
 const end=v=>{if(v.pointerId!=id)return;removeEventListener('pointermove',mv);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);G.hidden=true;if(on){dragged=true;setTimeout(()=>dragged=false,60);if(v.type=='pointerup')drop(v.clientX,v.clientY)}};
 addEventListener('pointermove',mv);addEventListener('pointerup',end);addEventListener('pointercancel',end)}
let dragged=false;
const pt=(svg,x,y)=>{const p=new DOMPoint(x,y).matrixTransform(svg.getScreenCTM().inverse());return[p.x,p.y]};
const inside=(el,x,y)=>{const b=el.getBoundingClientRect();return x>b.left&&x<b.right&&y>b.top&&y<b.bottom};
$('items').onpointerdown=e=>{const b=e.target.closest('.it');if(!b||e.button)return;dragNew(e,thumb(K[b.dataset.k]),(x,y)=>{for(const[s,k]of[['plan',1],['scene',KY]])if(inside($(s),x,y)){const[a,c]=pt($(s),x,y);let X=a,Y=c/k;if(s=='scene'){const q=Math.hypot(X,Y)/(R()*.82);if(q>1){X/=q;Y/=q}}add(b.dataset.k,X,Y);return}})};
$('items').onclick=e=>{const b=e.target.closest('.it');if(b&&!dragged)auto(b.dataset.k)};
$('cats').onclick=e=>{const c=e.target.dataset.c;if(c){cat=c;shelf()}};
for(const[sid,k]of[['plan',1],['scene',KY]]){const svg=$(sid);svg.addEventListener('pointerdown',e=>{if(e.button||(sid=='scene'&&e.pointerType=='touch'))return;const g=e.target.closest('[data-id]');if(!g){if(sel){sel=null;draw()}return}e.preventDefault();svg.focus?.({preventScroll:true});
 const it=S.items.find(i=>i.o==g.dataset.id),[a,b]=pt(svg,e.clientX,e.clientY),ox=it.x,oy=it.y,before=JSON.stringify(S.items);let mv=false;sel=it.o;inspect();svg.setPointerCapture(e.pointerId);
 const place=()=>{for(const[s,q]of[['plan',1],['scene',KY]]){const T=`translate(${f1(it.x)} ${f1(it.y*q)})`;$(s).querySelector(`[data-id="${it.o}"]`)?.setAttribute('transform',T);$(s).querySelector(`[data-n="${it.o}"]`)?.setAttribute('transform',T)}};
 const M=v=>{const[x,y]=pt(svg,v.clientX,v.clientY);if(Math.hypot(x-a,y-b)>.4)mv=true;if(mv){it.x=ox+x-a;it.y=oy+(y-b)/k;place()}};
 const U=()=>{svg.removeEventListener('pointermove',M);svg.removeEventListener('pointerup',U);svg.removeEventListener('pointercancel',U);if(mv){undo.push(before);redo=[];if(Math.hypot(it.x,it.y)>R()+3){S.items=S.items.filter(i=>i!=it);sel=null;toast('เอา'+K[it.k].n+'ออกจากถาดแล้ว')}}draw()};
 svg.addEventListener('pointermove',M);svg.addEventListener('pointerup',U);svg.addEventListener('pointercancel',U)})}
$('plan').onkeydown=e=>{const i=S.items.find(x=>x.o==sel),d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!i)return;if(d){e.preventDefault();if(Math.hypot(i.x+d[0],i.y+d[1])<=R()){snap();i.x+=d[0];i.y+=d[1];draw()}}else if(e.key=='Delete'||e.key=='Backspace'){e.preventDefault();snap();S.items=S.items.filter(x=>x!=i);sel=null;draw()}};

// ---------- แผ่นแบบ A3 หน่วยเป็นมิลลิเมตร ----------
function a3(){const on=k=>S.pcs.includes(k),T=(x,y,t,z=4.6,o='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${INK}" ${o}>${esc(t)}</text>`,slot=(x,y,w,h,n)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#f6ecd8" stroke="#b99f84" stroke-width=".6" stroke-dasharray="3 2"/>`+T(x+w/2,y+h/2+2,n,5.5,'text-anchor="middle" opacity=".7"'),box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width=".5"/>`;
 let s=`<rect width="420" height="297" fill="#fffdf7"/>`+box(8,8,404,281)+`<path d="M250 8V289" stroke="${INK}" stroke-width=".5"/>`;
 const sc=S.scale||0,cx=129,cy=130;
 if(sc){const z=10/sc;s+=`<defs><clipPath id="area"><rect x="8" y="8" width="242" height="281"/></clipPath></defs><g clip-path="url(#area)"><g transform="translate(${cx} ${cy}) scale(${z})">${planSvg(true,'a')}</g></g>`;const d=R()*z,y=cy+Math.ceil(R()/5)*5*z+7;if(y<256)s+=`<path d="M${cx-d} ${y}H${cx+d}M${cx-d} ${y-3}v6M${cx+d} ${y-3}v6" stroke="${INK}" stroke-width=".4"/><rect x="${cx-24}" y="${y-4}" width="48" height="8" fill="#fffdf7"/>`+T(cx,y+1.8,`Ø ${(S.dia*2.54).toFixed(1)} ซม.`,5,'text-anchor="middle"')}
 else s+=slot(20,20,218,220,'เลือกมาตราส่วนก่อน แปลนจึงจะลงกระดาษ');
 const L=schedule();
 if(on('list')){const rh=Math.min(6.8,(126)/(L.length+2)),z=Math.min(4.6,rh*.7);s+=box(254,12,154,136)+T(331,18.5,'รายการพันธุ์ไม้และวัสดุ',5,'text-anchor="middle" font-weight="600"');const col=[256,263,273,348,378,399],y0=21+rh*.75;['ที่','','ชื่อ','สูง (ซม.)','กว้าง (ซม.)','จำนวน'].forEach((h,i)=>s+=T([256,0,273,342,365,392][i],y0,h,3.9));s+=`<path d="M254 21H408M254 ${21+rh}H408" stroke="${INK}" stroke-width=".3"/>`;L.forEach((x,i)=>{const y=21+rh*(i+1)+rh*.72;s+=T(256,y,x.no,z)+`<g transform="translate(267 ${y-rh*.24}) scale(${f1(rh*.85/12)})">${sym(x.p,11)}</g>`+T(273,y,x.p.n,z)+T(344,y,x.h,z)+T(368,y,x.w,z)+T(396,y,x.q,z)})}else s+=slot(254,12,154,136,'รายการพันธุ์ไม้');
 if(on('elev')){const r=R(),t=Math.max(12,...S.items.map(H))+2;s+=box(254,152,154,68)+T(257,158,'รูปด้านหน้า (ย่อให้พอดีช่อง)',4.4)+`<svg x="258" y="159" width="146" height="58" viewBox="${-r-9} ${-t} ${2*r+12} ${t+6}">${sceneSvg(true)}<path d="M${-r-3} 0V${-t+2}${Array.from({length:Math.floor((t-2)/5)+1},(_,i)=>`M${-r-4} ${-i*5}h1`).join('')}" stroke="${INK}" stroke-width=".2"/>${Array.from({length:Math.floor((t-2)/10)+1},(_,i)=>`<text x="${-r-4.6}" y="${-i*10+.8}" font-size="2.4" text-anchor="end" fill="${INK}">${i*10}</text>`).join('')}</svg>`}else s+=slot(254,152,154,68,'รูปด้านหน้า');
 if(on('idea')){s+=box(254,224,154,30)+T(257,230,'แนวคิด',4.4,'font-weight="600"');const t=S.idea.trim()||'(ยังไม่ได้เขียนแนวคิด)',seg=typeof Intl.Segmenter=='function'?[...new Intl.Segmenter('th',{granularity:'word'}).segment(t)].map(x=>x.segment):[...t];let ln=[''];const len=q=>q.replace(/[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/g,'').length;for(const w of seg){if(len(ln.at(-1)+w)>66)ln.push('');ln[ln.length-1]+=w}ln.slice(0,4).forEach((l,i)=>s+=T(257,236+i*5.3,l,4.1))}else s+=slot(254,224,154,30,'แนวคิด');
 if(on('title')){s+=box(254,258,154,27)+`<path d="M254 276H408M350 276V285" stroke="${INK}" stroke-width=".3"/>`+T(257,263.5,'แบบแปลนจัดสวนถาดแบบ'+S.env,4)+T(257,272.5,S.name||'(ยังไม่ได้ตั้งชื่อ)',7,'font-weight="600"')+T(257,282.2,'ผู้เขียนแบบ '+(S.by||'........................'),4)+T(353,282.2,'มาตราส่วน '+(sc?'1:'+sc:'-'),4)}else s+=slot(254,258,154,27,'ชื่อผลงาน');
 if(on('bar')&&sc){const u=50/sc;s+=T(18,270,'มาตราส่วน 1:'+sc,5.5,'font-weight="600"');for(let i=0;i<4;i++)s+=`<rect x="${18+i*u}" y="274" width="${u}" height="3" fill="${i%2?'#fffdf7':INK}" stroke="${INK}" stroke-width=".3"/>`+T(18+i*u,282,i*5,3.8,'text-anchor="middle"');s+=T(18+4*u,282,'20 ซม.',3.8,'text-anchor="middle"')}else s+=slot(14,262,76,22,'มาตราส่วน');
 if(on('front'))s+=`<path d="M205 264l-7 9h4v8h6v-8h4z" fill="${INK}"/>`+T(216,277,'ด้านหน้า',5.5);else s+=slot(180,262,62,22,'ลูกศรด้านหน้า');
 $('a3').innerHTML=s;
 $('pieces').innerHTML=PIECES.map(([k,n])=>`<button data-p="${k}" class="${on(k)?'on':''}">${on(k)?'วางแล้ว: ':'ลาก: '}${n}</button>`).join('');
 $('scales').innerHTML=[1,2,3,5,10].map(x=>`<button data-s="${x}" aria-pressed="${S.scale==x}">1:${x}</button>`).join('');$('scaleMsg').textContent=scaleInfo().t;$('tip').textContent=tip();persist();warm()}
const putPiece=k=>{if(k=='bar'&&!S.scale){toast('เลือกมาตราส่วนก่อน');return}if(!S.pcs.includes(k))S.pcs.push(k);a3()};
$('pieces').onpointerdown=e=>{const b=e.target.closest('[data-p]');if(!b)return;const k=b.dataset.p;dragNew(e,`<svg viewBox="0 0 110 60"><rect x="2" y="8" width="106" height="40" rx="8" fill="#f7b98b" stroke="${INK}" stroke-width="3"/><text x="55" y="33" text-anchor="middle" font-size="13" fill="${INK}">${PIECES.find(p=>p[0]==k)[1]}</text></svg>`,(x,y)=>{if(inside($('a3'),x,y))putPiece(k)})};
$('pieces').onclick=e=>{const k=e.target.dataset.p;if(!k||dragged)return;if(S.pcs.includes(k)){S.pcs=S.pcs.filter(x=>x!=k);a3()}else putPiece(k)};
$('scales').onclick=e=>{if(e.target.dataset.s){S.scale=+e.target.dataset.s;a3()}};
for(const[i,k]of[['fName','name'],['fBy','by'],['fIdea','idea']])$(i).oninput=e=>{S[k]=e.target.value;a3()};
// บันทึกภาพ: แอป Android ใช้เมนูแชร์ของเครื่อง, มือถือใช้แชร์หรือดาวน์โหลด, หน้าใน Claude ใช้ระบบดาวน์โหลดของ Claude
let DL=null;const CAP=self.Capacitor?.isNativePlatform?.()?self.Capacitor:null;
if(!self.claude)$('save').hidden=false;else self.claude.use?.('downloads').then(d=>{if(d){DL=d;$('save').hidden=false}}).catch(()=>{});
const b64=b=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});
let fontCss=null;const fonts=async()=>fontCss??=(await Promise.all([['thai',400],['latin',400],['thai',600],['latin',600]].map(async([s,w])=>{try{const r=await fetch(`fonts/noto-sans-thai-looped-${s}-${w}-normal.woff2`);return r.ok?`@font-face{font-family:"Sheet${s}";font-weight:${w};src:url(${await b64(await r.blob())})}`:''}catch{return''}}))).join('');
async function sheetPng(){const v=$('a3').cloneNode(true);v.setAttribute('xmlns','http://www.w3.org/2000/svg');v.setAttribute('width',2520);v.setAttribute('height',1782);v.setAttribute('font-family','Sheetthai, Sheetlatin, Sarabun, Thonburi, Leelawadee UI, Noto Sans Thai, Tahoma, sans-serif');
 const st=document.createElementNS('http://www.w3.org/2000/svg','style');st.textContent=await fonts();v.prepend(st);
 const im=new Image;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(v));await im.decode();
 const c=document.createElement('canvas');c.width=2520;c.height=1782;const x=c.getContext('2d');
 // ฟอนต์ในภาพ SVG โหลดตามหลังภาพ จึงวาดซ้ำจนผลนิ่ง
 let last='';for(let i=0;i<12;i++){x.clearRect(0,0,2520,1782);x.drawImage(im,0,0);const t=document.createElement('canvas');t.width=630;t.height=446;t.getContext('2d').drawImage(c,0,0,630,446);const u=t.toDataURL();if(i>2&&u==last)break;last=u;await new Promise(r=>setTimeout(r,90))}
 return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('png')),'image/png'))}
let png=null,pngKey='';// เตรียมภาพไว้ก่อน เพราะบางเบราว์เซอร์ให้แชร์ได้เฉพาะทันทีที่แตะ
const makePng=async()=>{const k=$('a3').innerHTML;if(png&&pngKey==k)return png;const b=await sheetPng();png=b;pngKey=k;return b};
let pt0;const warm=()=>{clearTimeout(pt0);pt0=setTimeout(()=>S.tab=='sheet'&&makePng().catch(()=>{}),500)};
$('save').onclick=async()=>{const name='แบบสวนถาด.png';let b;try{b=await makePng()}catch{toast('สร้างภาพไม่สำเร็จ');return}
 try{if(DL){await DL.save({filename:name,data:b})}
  else if(CAP){const f=await CAP.nativePromise('Filesystem','writeFile',{path:'tray-garden-plan.png',data:(await b64(b)).split(',')[1],directory:'CACHE'});await CAP.nativePromise('Share','share',{title:S.name||'แบบสวนถาด',files:[f.uri]});return}
  else{const f=new File([b],name,{type:'image/png'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}
   const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}
  toast('บันทึกแล้ว')}catch(e){if(e?.name!='AbortError'&&!/cancel/i.test(e?.message||''))toast('ยังไม่ได้บันทึก')}};

// ---------- เก็บงานค้างไว้ในเครื่อง แยกตามภารกิจ ----------
let work={};try{work=JSON.parse(localStorage.getItem('meow-tray-work')||'{}')||{}}catch{}
function persist(){if(!S.m)return;if(S.items.length||S.name||S.idea)work[S.m]=S;else delete work[S.m];try{localStorage.setItem('meow-tray-work',JSON.stringify(work))}catch{}}
addEventListener('pagehide',persist);document.addEventListener('visibilitychange',()=>document.hidden&&persist());

// ---------- ผลตรวจ ----------
function cost(){const m=S.items.reduce((a,i)=>a+K[i.k].price,0)+S.dia*8+40;return{m,tool:m*.1,labor:m,sum:Math.round((m*2.1)*1.1)}}
function result(){const q=score(),c=cost(),col={'เหรียญทอง':'#f7cf57','เหรียญเงิน':'#d5dadb','เหรียญทองแดง':'#dfa273','เข้าร่วม':'#d6e8c0'}[q.medal];
 if(S.items.length&&!S.demo&&!(best[S.m]>=q.sum)){best[S.m]=q.sum;try{localStorage.setItem('meow-tray',JSON.stringify(best))}catch{}}
 $('result').innerHTML=`<div class="verdict"><svg viewBox="-50 -104 100 118" aria-hidden="true">${catFig('#f6c88f','#fff4e2','#6a9a78')}<circle cx="0" cy="-22" r="15" fill="${col}" stroke="${INK}" stroke-width="2.4"/><path d="M0 -31l2.8 5.8 6.2.8-4.6 4.3 1.2 6.2L0 -17l-5.6 3.1 1.2-6.2L-9 -24.4l6.2-.8z" fill="#fffdf2"/></svg><div><h2>${q.medal}</h2><b>${q.sum}</b> / 100 คะแนน<p>ทอง 80 ขึ้นไป เงิน 70–79 ทองแดง 60–69</p>${S.demo?'<p>เริ่มจากถาดตัวอย่าง จึงไม่บันทึกเป็นคะแนนดีที่สุด</p>':''}</div></div>
 ${['การเตรียมงาน','กระบวนการทำงาน','ผลงาน'].map(g=>{const a=q.c.filter(x=>x.g==g);return`<div><h2>${g} ${a.reduce((s,x)=>s+x.v,0)}/${a.reduce((s,x)=>s+x.max,0)}</h2><div class="score">${a.map(x=>`<div class="sc"><h3><span>${x.n}</span><span>${x.v}/${x.max}</span></h3><div class="bar"><i style="width:${x.v/x.max*100}%"></i></div><p>${x.why}</p></div>`).join('')}</div></div>`}).join('')}
 <div class="box"><h3>ครูปรับคะแนนความคิดสร้างสรรค์</h3><label>${S.teach??q.c.at(-1).v}/15 <input id="teach" type="range" min="0" max="15" value="${S.teach??q.c.at(-1).v}"></label></div>
 <div class="box"><h3>ประเมินราคาถาดนี้</h3><p>ค่าวัสดุ ${c.m} + ค่าเครื่องมือ 10% ${c.tool.toFixed(0)} + ค่าแรงและความคิด ${c.labor} แล้วบวกกำไร 10% = <b>${c.sum} บาท</b></p><p>ราคาต้นไม้ ถาด และดินเป็นราคาสมมติเพื่อฝึกคำนวณ</p></div>
 <div class="row"><button id="fix">กลับไปแก้แบบ</button><button id="copy">คัดลอกผลคะแนน</button><button id="again">เลือกภารกิจอื่น</button></div>`;
 $('teach').onchange=e=>{S.teach=+e.target.value;result();persist()};$('fix').onclick=()=>tab('design');$('again').onclick=home;
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(`${S.demo?'[ถาดตัวอย่าง] ':''}${S.name||'สวนถาด'} โดย ${S.by||'-'}\nภารกิจ ${mission().n}\nรวม ${q.sum}/100 ${q.medal}\n`+q.c.map(x=>`${x.n} ${x.v}/${x.max}`).join('\n'));toast('คัดลอกแล้ว')}catch{toast('คัดลอกไม่ได้')}};$('tip').textContent=tip()}
function tab(t){S.tab=t;for(const x of['design','sheet','result'])$(x).hidden=x!=t;for(const b of $('tabs').children)b.setAttribute('aria-current',b.dataset.t==t);
 if(t=='result'&&S.left!=null)stop();if(t!='result'&&S.left>0&&!tick)clock();({design:draw,sheet:a3,result})[t]();scrollTo(0,0)}
$('tabs').onclick=e=>e.target.dataset.t&&tab(e.target.dataset.t);$('toResult').onclick=()=>tab('result');

// ---------- เวลาและภารกิจ ----------
const stop=()=>{clearInterval(tick);tick=null},show=()=>{$('clock').hidden=S.left==null;if(S.left!=null)$('clock').textContent=`${S.left/60|0}:${String(S.left%60).padStart(2,'0')}`};
function clock(){stop();show();if(S.left==null)return;tick=setInterval(()=>{if(--S.left<=0){S.left=0;S.late=true;stop();toast('หมดเวลาแล้ว')}show()},1000)}
function enter(){const m=mission();$('home').hidden=true;$('play').hidden=false;$('mName').textContent=m.n;$('mDesc').textContent=S.theme!=null?'หัวข้อ: '+THEMES[S.theme].n:m.d;for(const[i,k]of[['fName','name'],['fBy','by'],['fIdea','idea']])$(i).value=S[k];$('dia').value=S.dia;$('env').value=S.env;$('env').disabled=m.id!='free';$('sample').hidden=!!m.time;cat='ไม้ประธาน';shelf();clock();tab(S.tab)}
function start(id,fresh){const m=MISSIONS.find(x=>x.id==id);undo=[];redo=[];sel=null;const w=work[id];if(w?.items&&!fresh){S={...NEW(),...w,items:w.items.filter(i=>K[i.k])};enter();toast('เปิดงานที่ทำค้างไว้');return}S={...NEW(),m:id,dia:m.dia,env:m.env,by:S.by};if(m.time){S.theme=Math.floor(Math.random()*THEMES.length);S.left=m.time;S.env=THEMES[S.theme].env}enter()}
function home(){stop();persist();S.m=null;$('play').hidden=true;$('home').hidden=false;menu();scrollTo(0,0)}
function menu(){$('missions').innerHTML=MISSIONS.map(m=>`<button data-m="${m.id}">${thumb(K[m.art[0]],m.art[1])}<div><h3>${m.n}</h3><span>${m.d}</span><i>ถาด${m.env} ${m.dia} นิ้ว${best[m.id]!=null?` · ดีที่สุด ${best[m.id]}`:''}${work[m.id]?' · มีงานค้าง':''}</i></div></button>`).join('')}
$('missions').onclick=e=>{const b=e.target.closest('[data-m]');b&&start(b.dataset.m)};$('back').onclick=home;
$('undo').onclick=()=>hist(undo,redo);$('redo').onclick=()=>hist(redo,undo);$('clear').onclick=()=>{if(S.items.length){snap();S.items=[];S.demo=false;sel=null;draw();toast('ล้างแล้ว กดย้อนกลับเพื่อเอาคืนได้')}};
$('sample').onclick=()=>{snap();const z=R()/15.24;S.items=[...SAMPLE[S.env].filter(a=>S.m!='japan'||a[0]!='nuad'),...(EXTRA[S.m]||[])].map(([k,x,y,s,r])=>({o:S.n++,k,x:x*z,y:y*z,s,r}));sel=null;S.demo=true;draw();toast('นี่คือถาดตัวอย่าง ลองขยับดูได้')};
$('dia').innerHTML=[11,12,13,14,15].map(x=>`<option value="${x}">${x} นิ้ว</option>`).join('');$('dia').onchange=e=>{S.dia=+e.target.value;draw()};$('env').onchange=e=>{S.env=e.target.value;draw()};

// ---------- สมุดพันธุ์ไม้ วิธีเขียนแบบ จับคู่ ----------
const open=h=>{$('dc').innerHTML=h;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0};$('dx').onclick=()=>$('dlg').close();
function book(f='ไม้ประธาน',q=''){open(`<h2>สมุดพันธุ์ไม้และวัสดุ</h2><div class="tools">${CATS.map(c=>`<button data-f="${c}" aria-pressed="${!q&&c==f}">${c}</button>`).join('')}<input id="bq" type="search" placeholder="ค้นชื่อ" aria-label="ค้นชื่อ" style="width:180px" value="${esc(q)}"></div><div class="book">${ALL.filter(p=>q?(p.n+(p.sci||'')).toLowerCase().includes(q.toLowerCase()):catOf(p)==f).map(p=>`<div class="bk"><div>${thumb(p)}${symT(p)}</div><div><h3>${p.n}</h3>${p.sci?`<em>${p.sci}</em><br>ถาดแบบ${p.env}<br>`:''}${p.flat&&!p.sci?'':`สูง ${p.h.join('–')} ซม.<br>`}กว้าง ${p.w.join('–')} ซม.${p.sci?`<br>แสง: ${p.light}<br>น้ำ: ${p.water}`:''}<br>ราคาสมมติ ${p.price} บาท</div></div>`).join('')||'<p>ไม่พบชื่อนี้</p>'}</div>`);
 $('dc').querySelector('.tools').onclick=e=>e.target.dataset.f&&book(e.target.dataset.f);$('bq').onchange=e=>book(f,e.target.value.trim())}
function guide(){open(`<h2>วิธีเขียนแบบสวนถาด</h2><ol class="steps"><li><b>กำหนดประเภท</b> ถาดชื้นใช้ไม้ชอบความชื้น ถาดแห้งใช้แคคตัสและไม้อวบน้ำ ไม่ปนกันในถาดเดียว</li><li><b>ตีตาราง</b> ในเกมใช้ช่องละ 5 ซม. เรียกตำแหน่งด้วยตัวอักษรกับตัวเลข เช่น C4</li><li><b>แบ่งพื้นที่</b> กำหนดก่อนว่าตรงไหนเป็นหินหรือขอนไม้ ตรงไหนเป็นน้ำ ตรงไหนเป็นไม้ประธาน</li><li><b>วางไม้สามระดับ</b> ไม้ประธานสูง 25–38 ซม. ไม้รอง 15–20 ซม. ไม้คลุมดิน 5–10 ซม.</li><li><b>เขียนสัญลักษณ์</b> แปลนคือภาพที่มองจากด้านบน ขนาดวงกลมเท่ากับความกว้างทรงพุ่ม ใส่เลขให้ตรงกับรายการพันธุ์ไม้</li><li><b>เลือกมาตราส่วน</b> ขนาดบนกระดาษ = ขนาดจริง ÷ ตัวเลขมาตราส่วน ถาด 30 ซม. ที่ 1:2 วาดได้ 15 ซม.</li><li><b>ใส่ข้อมูลแผ่นแบบ</b> ชื่อผลงาน ผู้เขียน แนวคิด รายการพันธุ์ไม้ รูปด้าน มาตราส่วน และด้านหน้าของถาด</li></ol><h3>สัญลักษณ์ที่ใช้ในเกม</h3><div class="book">${['mok','kaew','silver','nuad','fit','gold','eche','moss','rockL','log','pond','white'].map(k=>`<div class="bk" style="align-items:center">${symT(K[k])}<b>${{mok:'ไม้ยืนต้นดัด',kaew:'ไม้พุ่ม',silver:'เฟิร์น',nuad:'หญ้าและไม้กอ',fit:'ไม้ใบ',gold:'แคคตัส',eche:'ไม้อวบน้ำรูปกุหลาบ',moss:'มอส',rockL:'ก้อนหิน',log:'ขอนไม้',pond:'น้ำ',white:'กรวด'}[k]}</b></div>`).join('')}</div>`)}
function match(){const g={};for(const p of ALL)(g[p.sy]??=[]).push(p);const sh=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),q=sh(Object.values(g)).slice(0,5).map(a=>sh(a)[0]),t=sh(q);let done=0,miss=0,pick=null;
 open(`<h2>จับคู่สัญลักษณ์</h2><p id="mm">ลากภาพแถวบนไปวางบนสัญลักษณ์แปลนที่ตรงกัน หรือแตะทีละช่อง</p><div class="match">${q.map(p=>`<button class="q" data-q="${p.sy}">${thumb(p)}${p.n}</button>`).join('')}${t.map(p=>`<button class="t" data-t="${p.sy}" aria-label="ช่องสัญลักษณ์">${symT(p)}<span></span></button>`).join('')}</div><div class="row"><button id="mre">สุ่มชุดใหม่</button></div>`);
 const D=$('dc'),chk=(a,b)=>{if(!a||!b||b.classList.contains('done'))return;if(a.dataset.q==b.dataset.t){a.style.visibility='hidden';b.classList.add('done');b.querySelector('span').textContent=a.textContent;$('mm').textContent=++done==5?`ครบทั้ง 5 คู่ ตอบผิด ${miss} ครั้ง`:'ถูกต้อง'}else{miss++;$('mm').textContent='ยังไม่ใช่ ลองนึกภาพต้นนี้จากด้านบน'}pick=null;for(const x of D.querySelectorAll('.q'))x.removeAttribute('aria-pressed')};
 for(const b of D.querySelectorAll('.q')){b.onpointerdown=e=>dragNew(e,b.querySelector('svg').outerHTML,(x,y)=>chk(b,[...D.querySelectorAll('.t')].find(z=>inside(z,x,y))),$('dlg'));b.onclick=()=>{if(dragged)return;for(const x of D.querySelectorAll('.q'))x.removeAttribute('aria-pressed');pick=b;b.setAttribute('aria-pressed',true)}}for(const b of D.querySelectorAll('.t'))b.onclick=()=>chk(pick,b);$('mre').onclick=match}
$('hBook').onclick=$('book2').onclick=()=>book();$('hGuide').onclick=guide;$('hMatch').onclick=match;

// ---------- ภาพหน้าแรก ----------
{const at=(k,x,y,z,t=.5)=>{const p=K[k];return`<g transform="translate(${x} ${y}) scale(${z})">${art(p,p.w[0]+(p.w[1]-p.w[0])*t,p.h[0]+(p.h[1]-p.h[0])*t)}</g>`},ct=(x,y,z,a,b,h)=>`<g transform="translate(${x} ${y}) scale(${z})">${catFig(a,b,h)}</g>`;
let s=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3e0"/><stop offset=".6" stop-color="#fdeccb"/></linearGradient></defs><rect width="1200" height="560" fill="url(#sky)"/>`;
for(const[x,y,a,b]of[[150,90,70,24],[1040,70,84,26],[820,140,50,16],[330,150,46,14]])s+=el(cloud(x,y,a,b,9),'#fffaee',0);
s+=el('M0 330Q200 230 420 310T860 290T1200 300V560H0Z','#cfe3bb',0);for(let i=0;i<13;i++)s+=el(cloud(i*100,330+(i%3)*14,74,58,10),i%2?'#b5d5a0':'#a5ca92',0);
s+=el('M0 380Q300 330 620 372T1200 360V560H0Z','#aed08c',3)+el('M0 470Q350 420 700 455T1200 440V560H0Z','#c4dca4',0);
s+=at('masang',95,440,8.6,.6)+at('sai',1110,445,9,.8)+at('sala',935,392,9.5,.6)+at('fence',300,392,8,.5)+at('fence',405,388,8,.5)+at('lantern',800,412,8,.5);
// ถาดใหญ่กลางภาพ
s+=`<g transform="translate(600 440) scale(9.4)"><ellipse cy="9" rx="23" ry="5" fill="#8db877"/><path d="M-21 0Q-20 9 -13 10H13Q20 9 21 0Z" fill="#dc9a74" stroke="${INK}" stroke-width=".32"/><ellipse rx="21" ry="5.6" fill="#eeb591" stroke="${INK}" stroke-width=".32"/><ellipse rx="19.6" ry="4.8" fill="#8f6a52"/><g transform="translate(-9 1)">${flat(K.moss,16,.4)}</g><g transform="translate(9 -1)">${flat(K.moss,17,.4)}</g><g transform="translate(1 2.4)">${flat(K.pond,12,.34)}</g></g>`;
s+=at('mok',560,424,8.4,.3)+at('rockL',632,424,7,.5)+at('silver',695,432,7,.4)+at('kaew',480,440,7,.3)+at('fit',735,456,6.6,.5)+at('nuad',520,466,6,.5);
s+=ct(395,505,1.35,'#f6c88f','#fff4e2','#d77f4b')+ct(845,510,1.45,'#d8d3cd','#fffaf0','#6a9a78')+ct(970,412,.72,'#fbe9cf','#ffffff')+ct(228,440,.85,'#c99a76','#fff0dd');
s+=`<g transform="translate(300 512) rotate(-8)"><rect x="-48" y="-62" width="84" height="60" rx="3" fill="#fffdf7" stroke="${INK}" stroke-width="3"/><g transform="translate(-6 -32) scale(1.45)">${sym(K.mok,16)}<circle r="15" fill="none" stroke="${INK}" stroke-width=".8"/></g></g>`+at('mush',1010,520,8,.5)+at('nuad',180,535,7,.6)+at('fit',1130,540,8,.6)+at('silver',40,545,8,.5);
$('posterArt').innerHTML=s}
$('coachCat').innerHTML=catFig('#d8d3cd','#fffaf0','#6a9a78');
menu();
const boot=d=>{if(d?.S?.m){S={...NEW(),...d.S};undo=d.undo||[];enter()}};
const hot=self.claude?.hot;hot?.snapshot?.(()=>({S,undo:undo.slice(-10)}));if(hot?.ready)hot.ready(boot);else boot(hot?.data);
let rs;$('restart').onclick=e=>{const b=e.currentTarget;if(b.dataset.ok){delete b.dataset.ok;b.textContent='เริ่มใหม่';const id=S.m;delete work[id];start(id,true)}else{b.dataset.ok=1;b.textContent='กดอีกครั้งเพื่อลบงานนี้';clearTimeout(rs);rs=setTimeout(()=>{delete b.dataset.ok;b.textContent='เริ่มใหม่'},3000)}};
// ---------- ติดตั้งและเล่นออฟไลน์ ----------
if(!self.claude&&!CAP){if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
 let ask=null;const alone=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('install').hidden=false});addEventListener('appinstalled',()=>$('install').hidden=true);
 if(!alone&&/iPad|iPhone|iPod/.test(navigator.userAgent)||(!alone&&navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1))$('install').hidden=false;
 $('install').onclick=()=>{if(ask){ask.prompt();ask=null;$('install').hidden=true}else open('<h2>ติดตั้งบน iPhone หรือ iPad</h2><ol class="steps"><li>เปิดหน้านี้ใน Safari</li><li>แตะปุ่มแชร์</li><li>เลือก "เพิ่มไปยังหน้าจอโฮม" แล้วแตะ "เพิ่ม"</li></ol>')}}
}
