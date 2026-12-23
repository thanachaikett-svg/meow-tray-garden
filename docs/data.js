// ===== ข้อมูลสวนถาดแห้ง: พันธุ์ไม้ หิน ทราย ของตกแต่ง — แก้หรือเพิ่มแถวได้ที่นี่ =====
// h = [สูงต่ำสุด, สูงสุด] ซม.  w = [กว้างต่ำสุด, สูงสุด] ซม.
// ช่วงความสูง ไม้ประธาน 10–15 นิ้ว ไม้รอง 6–8 นิ้ว ไม้ต่ำ 2–4 นิ้ว ตามเอกสารฐานการเรียนรู้สวนถาด
// ความกว้าง ขนาดหิน และราคาเป็นค่าสมมติสำหรับเกม ครูปรับตามของจริงได้
const M=[25,38],S1=[15,20],G=[5,10];
const P=(id,n,sci,role,kind,sy,h,w,light,water,price,c,o)=>({id,n,sci,role,kind,sy,h,w,light,water,price,c,...o});
const SUN='แดด',HALF='แดดรำไรถึงแดด',DRY='เมื่อดินแห้งสนิท',GYM='Gymnocalycium mihanovichii';
const PLANTS=[
// ไม้ประธาน
P('krabong','กระบองทอง','Parodia leninghausii','ประธาน','column','column',M,[10,15],HALF,DRY,150,['#9fb552','#f5dc7a'],{cols:[[-.24,.5,.72],[.2,.56,1]],tuft:'#e9b83e'}),
P('silver','กระบองเงิน','Cleistocactus strausii','ประธาน','column','column',M,[8,13],SUN,DRY,160,['#a9bfa4','#ffffff'],{cols:[[-.3,.34,.7],[.3,.34,.82],[0,.38,1]],hair:1}),
P('tail','หางลิงทอง','Cleistocactus winteri','ประธาน','column','column',M,[10,15],HALF,DRY,120,['#b9b84c','#f2d766'],{cols:[[-.4,.2,.5],[.4,.2,.62],[-.2,.22,.85],[.2,.22,.92],[0,.24,1]],tuft:'#e9b83e'}),
P('oldman','โอลด์แมนแคคตัส','Cephalocereus senilis','ประธาน','column','column',M,[7,11],SUN,DRY,220,['#b7c4ad','#ffffff'],{cols:[[0,.72,1]],hair:2}),
P('pilo','พิโลโซซีเรียส (กระบองฟ้า)','Pilosocereus pachycladus','ประธาน','column','column',M,[8,12],SUN,DRY,180,['#6fb0b3','#f4ecc9'],{cols:[[-.26,.38,.6],[.16,.46,1]],hair:.5}),
P('myrt','ไมร์ทิลโล','Myrtillocactus geometrizans','ประธาน','column','column',M,[9,14],SUN,DRY,140,['#5f9f94','#3d6f6a'],{br:1}),
P('cereus','ซีเรียส','Cereus repandus','ประธาน','column','column',M,[8,13],SUN,DRY,90,['#86bd4e','#f6eaa0'],{cols:[[-.28,.36,.55],[.28,.36,.72],[0,.42,1]]}),
P('eup','ยูโฟเบีย','Euphorbia spp.','ประธาน','column','column',M,[10,15],SUN,DRY,90,['#7fae84','#d9e8b0'],{br:1}),
P('bunny','เสมาหูกระต่าย','Opuntia microdasys','ประธาน','pad','pad',M,[13,19],SUN,DRY,80,['#94bf6a','#f8e08a']),
P('spear','ลิ้นมังกรหอกสุระกาฬ','Dracaena angolensis','ประธาน','spear','rosette',M,[9,14],'แดดหรือในร่มที่มีแสง',DRY,90,['#7da583','#a9c8a0']),
P('pachy','แพคคิโพเดียม','Pachypodium lamerei','ประธาน','pachy','tree',M,[12,18],SUN,DRY,250,['#7fb35c','#b6a58d']),
// ไม้รอง
P('graftR','ยิมโนต่อตอ สีแดง',GYM,'รอง','graft','cactus',S1,[9,13],'แดดรำไร',DRY,60,['#e2543f','#ffb08a']),
P('graftO','ยิมโนต่อตอ สีส้ม',GYM,'รอง','graft','cactus',S1,[9,13],'แดดรำไร',DRY,60,['#f0863a','#ffd08a']),
P('graftP','ยิมโนต่อตอ สีบานเย็น',GYM,'รอง','graft','cactus',S1,[9,13],'แดดรำไร',DRY,60,['#c43a78','#f59ac0']),
P('graftY','ยิมโนต่อตอ สีเหลือง',GYM,'รอง','graft','cactus',S1,[9,13],'แดดรำไร',DRY,60,['#f3c53d','#fff0a8']),
P('gold','ถังทอง','Kroenleinia grusonii','รอง','ball','cactus',S1,[13,18],SUN,DRY,80,['#86b35d','#f6d463']),
P('silverb','ถังเงิน','Kroenleinia grusonii (หนามขาว)','รอง','ball','cactus',S1,[13,18],SUN,DRY,100,['#7fae78','#ffffff']),
P('hahn','แมมขนแกะ','Mammillaria hahniana','รอง','wool','wool',S1,[12,16],SUN,DRY,90,['#9db79c','#ffffff'],{fl:'#d9569a'}),
P('warasii','วาราสซี่','Parodia warasii','รอง','ball','cactus',S1,[13,17],HALF,DRY,90,['#6aa84a','#e8c95a'],{fl:'#ffe25c'}),
P('elong','นิ้วทอง','Mammillaria elongata','รอง','finger','cluster',S1,[11,16],SUN,DRY,50,['#b8b85a','#f7dc7c']),
P('crest','ไมร์ทิลโลคริสตาต้า','Myrtillocactus geometrizans f. cristata','รอง','crest','crest',S1,[12,18],HALF,DRY,150,['#5fa39c','#a8d4c4']),
P('castle','ปราสาทนางฟ้า','Acanthocereus tetragonus','รอง','castle','cluster',S1,[9,13],SUN,DRY,50,['#7dbb7d','#abd89a']),
P('zebra','ม้าลาย','Haworthiopsis attenuata','รอง','sword','rosette',S1,[10,14],'แดดรำไร',DRY,35,['#4f8569','#fdfaf0'],{stripe:1}),
P('snake','ลิ้นมังกรแคระ','Dracaena trifasciata','รอง','sword','rosette',S1,[10,14],'แดดหรือในร่มที่มีแสง',DRY,40,['#6fa57a','#f1dc86']),
P('aloe','อะโลแคระ','Aloe spp.','รอง','sword','rosette',S1,[11,15],SUN,DRY,45,['#86b58a','#cfe3b4']),
P('agave','อากาเว่','Agave spp.','รอง','rosette','rosette',S1,[14,19],SUN,DRY,120,['#8fb8b0','#7a4a3c']),
P('jade','คลาสซูล่า','Crassula ovata','รอง','shrub','shrub',S1,[10,14],HALF,DRY,50,['#8fc19a','#c3e2b6']),
// ไม้ต่ำ
P('gymR','ยิมโนแดง',GYM,'ต่ำ','gym','cactus',G,[6,9],'แดดรำไร',DRY,40,['#e2543f','#ffb7a0']),
P('gymO','ยิมโนส้ม',GYM,'ต่ำ','gym','cactus',G,[6,9],'แดดรำไร',DRY,40,['#f0863a','#ffd79a']),
P('gymY','ยิมโนเหลือง',GYM,'ต่ำ','gym','cactus',G,[6,9],'แดดรำไร',DRY,40,['#f3c53d','#fff2b5']),
P('gymK','ยิมโนชมพู',GYM,'ต่ำ','gym','cactus',G,[6,9],'แดดรำไร',DRY,40,['#ef8f9d','#ffd9dc']),
P('gymP','ยิมโนม่วง',GYM,'ต่ำ','gym','cactus',G,[6,9],'แดดรำไร',DRY,45,['#7d3f63','#d79ab8']),
P('gymV','ยิมโนด่าง',GYM,'ต่ำ','gym','cactus',G,[6,9],'แดดรำไร',DRY,120,['#5d8a4e','#ffd08a'],{var:'#e8604a'}),
P('grac','แมมกราซิลิส','Mammillaria vetula','ต่ำ','cluster','cluster',G,[8,12],SUN,DRY,35,['#9dbba6','#ffffff']),
P('plum','แมมขนนก','Mammillaria plumosa','ต่ำ','wool','wool',G,[7,11],HALF,DRY,60,['#dfe5d8','#ffffff']),
P('astro','หมวกสังฆราช','Astrophytum myriostigma','ต่ำ','star','cactus',G,[7,10],HALF,DRY,70,['#a5bda3','#ffffff']),
P('aster','แอสทีเรียส','Astrophytum asterias','ต่ำ','star','cactus',[5,7],[7,11],HALF,DRY,90,['#7fa36f','#ffffff']),
P('lobi','โลบิเวีย','Echinopsis spp.','ต่ำ','ball','cactus',G,[6,9],SUN,DRY,40,['#7cae62','#f4ecc9'],{fl:'#f2704f'}),
P('eche','กุหลาบหินฟ้า','Echeveria spp.','ต่ำ','rosette','rosette',G,[8,12],SUN,DRY,30,['#a9d0bd','#f3b9b4']),
P('echeP','กุหลาบหินชมพู','Echeveria spp.','ต่ำ','rosette','rosette',G,[8,12],SUN,DRY,35,['#e9b2bb','#b8587a']),
P('limi','ม้าเวียน','Haworthiopsis limifolia','ต่ำ','rosette','rosette',G,[7,11],'แดดรำไร',DRY,40,['#6d9f78','#9cc596']),
P('coop','ฮาโวเทียแก้ว','Haworthia cooperi','ต่ำ','cluster','cluster',[5,7],[7,10],'แดดรำไร',DRY,45,['#a4d49a','#e6f7dc']),
P('lith','ไลทอปส์','Lithops spp.','ต่ำ','lithops','lithops',[5,6],[6,9],SUN,DRY,60,['#c9ad8d','#8a6a52'])
];
const D=(id,n,role,kind,sy,h,w,price,c,o)=>({id,n,role,kind,sy,h,w,price,c,...o});
const sand=(id,n,a,b,pr=10)=>D(id,n,'ทรายและกรวด','sand','sand',[.3,.3],[8,26],pr,[a,b],{flat:1});
const grav=(id,n,a,b,pr=15)=>D(id,n,'ทรายและกรวด','gravel','gravel',[.5,.5],[7,22],pr,[a,b],{flat:1});
const mound=(id,n,a,b)=>D(id,n,'ทรายและกรวด','mound','mound',[1,1],[10,26],20,[a,b],{flat:1});
const DECOR=[
// หิน
D('petri','ไม้กลายเป็นหิน','หิน','petri','crag',[20,38],[10,17],250,['#e3dccf','#fbf7ee'],{focal:1}),
D('slate','หินกาบตั้ง','หิน','slab','crag',[18,34],[10,17],120,['#8d949b','#bcc3c8'],{focal:1}),
D('sandst','ผาหินทราย','หิน','petri','crag',[16,30],[11,18],100,['#dba274','#f3cfa4'],{focal:1}),
D('dragon','หินมังกร','หิน','dragon','crag',[12,24],[11,18],150,['#b98f6a','#dcbb95'],{focal:1}),
D('drift','ตอไม้แห้ง','หิน','drift','log',[12,24],[12,20],80,['#cdb596','#ebdcc3'],{focal:1}),
D('rockL','หินภูเขา','หิน','rock','rock',[7,14],[8,15],30,['#b9b1a6','#dcd5c8']),
D('lava','หินภูเขาไฟ','หิน','dragon','rock',[6,12],[7,13],40,['#7a4a42','#a86a5c']),
D('quartz','หินควอตซ์ขาว','หิน','slab','rock',[5,11],[6,11],50,['#f0ebe6','#ffffff']),
D('jasper','หินแดง','หิน','rock','rock',[4,9],[5,10],35,['#b9604a','#dd9378']),
D('blackr','หินดำ','หิน','rock','rock',[4,10],[5,11],30,['#4f4a4c','#7d777a']),
D('rockY','หินทรายเหลืองก้อนเล็ก','หิน','rock','rock',[3,6],[4,8],10,['#d8c295','#f0e2bd']),
D('peb','หินแม่น้ำกลม','หิน','pebble','rock',[3,5],[6,10],15,['#c2b9ad','#e4ddd3']),
// ทรายและกรวด
mound('mRB','เนินทราย แดงซ้อนดำ','#a8452f','#2f2a2c'),
mound('mYB','เนินทราย เหลืองซ้อนน้ำตาล','#e8b84f','#8a5a3c'),
mound('mBW','เนินทราย ดำซ้อนขาว','#3a3436','#fbf8f2'),
mound('mPR','เนินทราย ชมพูซ้อนแดง','#f0b3ae','#b5493a'),
sand('sWhite','ทรายขาว','#fbf8f2','#ddd5c8'),
sand('sRed','ทรายแดงอิฐ','#a8452f','#cf7257'),
sand('sBlack','ทรายดำ','#2f2a2c','#5f585b'),
sand('sGold','ทรายเหลืองทอง','#eac15f','#c4943a'),
sand('sBrown','ทรายน้ำตาล','#b98558','#8a5a3c'),
sand('sPink','ทรายชมพู','#f3c1bb','#d68f8a'),
sand('sBlue','ทรายฟ้า','#9fcbd6','#6a9fb0'),
sand('sGrey','ทรายเทา','#b9b5b1','#8d8884'),
grav('gWhite','กรวดขาว','#f6f1e8','#cfc6b8'),
grav('gRiver','กรวดแม่น้ำ','#c9b69c','#9f8b72'),
grav('gLava','หินภูเขาไฟเม็ดแดง','#a55a48','#743a30'),
grav('gBlack','กรวดดำ','#4c4648','#2f2a2c'),
grav('gPumice','หินพัมมิส','#e6dcc6','#b9a987'),
grav('gClay','เม็ดดินเผา','#cf7f55','#9a5535'),
// ของตกแต่ง
D('kitty','ตุ๊กตาแมว','ของตกแต่ง','kitty','figure',[5,8],[4,6],25,['#f6c88f','#fff4e2']),
D('camel','ตุ๊กตาอูฐ','ของตกแต่ง','camel','figure',[6,9],[7,10],35,['#d9a566','#f0cf9a']),
D('hut','บ้านดิน','ของตกแต่ง','hut','sala',[7,11],[9,13],50,['#dd9f6e','#7a4d36']),
D('fence','รั้วไม้','ของตกแต่ง','fence','fence',[4,7],[10,16],20,['#d6bf7c','#b39a57']),
D('pot','โอ่งดินเผา','ของตกแต่ง','pot','figure',[4,8],[4,7],20,['#cf7f55','#e9ab80']),
D('step','แผ่นทางเดินหิน','ของตกแต่ง','step','step',[.5,.5],[8,16],20,['#d8cdbb','#a99b86'],{flat:1})
];
const ALL=[...PLANTS,...DECOR],K=Object.fromEntries(ALL.map(p=>[p.id,p]));
const CATS=['ไม้ประธาน','ไม้รอง','ไม้ต่ำ','หิน','ทรายและกรวด','ของตกแต่ง'];
const catOf=p=>p.sci?'ไม้'+p.role:p.role;
// สีถาด: c = ตัวถาด, r = ขอบ, s = แสงสะท้อน
const TRAYS={black:{n:'ดำเงา',c:'#38333a',r:'#575059',s:'#c9c6d2'},clay:{n:'ดินเผา',c:'#d58c64',r:'#eeb591',s:'#f8d6bd'},white:{n:'ขาวเคลือบ',c:'#e9e4da',r:'#fffdf7',s:'#ffffff'},blue:{n:'น้ำเงินเคลือบ',c:'#47678f',r:'#6d8db3',s:'#cfe0f2'}};
const BASES=['','sWhite','sGold','sBrown','sGrey','sBlack','sPink','sBlue','gPumice'];
const has=(it,...ids)=>it.some(i=>ids.includes(i.k)),cnt=(it,f)=>it.filter(i=>f(K[i.k])).length;
const sp=it=>new Set(it.filter(i=>K[i.k].sci).map(i=>i.k)).size;
const isMain=p=>p.role=='ประธาน'||!!p.focal;
const colors=(it,s)=>new Set([s.base,...it.filter(i=>K[i.k].role=='ทรายและกรวด').flatMap(i=>K[i.k].c.slice(0,K[i.k].kind=='mound'?2:1))].filter(Boolean).map(x=>K[x]?K[x].c[0]:x)).size;
const gyms=it=>new Set(it.filter(i=>K[i.k].sci==GYM).map(i=>i.k)).size;
// เงื่อนไขรับ (ชิ้นในถาด, สถานะเกม)
const N={focal:['มีหินตั้งเป็นจุดเด่น',i=>cnt(i,p=>p.focal)>0],mound:['มีเนินทรายซ้อนสี 2 เนิน',i=>cnt(i,p=>p.kind=='mound')>1],white:['ใช้ทรายขาวรองพื้น',(i,s)=>s.base=='sWhite'],col3:['ใช้ทรายหรือกรวด 3 สีขึ้นไป',(i,s)=>colors(i,s)>2],sp:n=>[`ใช้พันธุ์ไม้ ${n} ชนิดขึ้นไป`,i=>sp(i)>=n]};
const MISSIONS=[
{id:'first',n:'ถาดแห้งใบแรก',d:'รู้จักไม้ประธาน ไม้รอง ไม้ต่ำ และสัญลักษณ์แปลน',dia:12,art:['krabong',.4],need:[
 ['มีไม้ประธานหรือหินตั้ง',i=>cnt(i,isMain)>0],['มีไม้รอง 2 ต้นขึ้นไป',i=>cnt(i,p=>p.role=='รอง')>1],['มีไม้ต่ำ 3 ต้นขึ้นไป',i=>cnt(i,p=>p.role=='ต่ำ')>2],['โรยทรายรองพื้น',(i,s)=>!!s.base]]},
{id:'cliff',n:'หน้าผากลางทะเลทราย',d:'หินตั้งสูงเด่น ล้อมด้วยเนินทรายแดงดำ',dia:15,art:['petri',.7],need:[N.focal,N.mound,N.white,N.sp(6)]},
{id:'gym',n:'ยิมโนสายรุ้ง',d:'รวมยิมโนหลากสีโดยไม่ให้สีแย่งกันเด่น',dia:13,art:['graftO',.5],need:[['ใช้ยิมโน 5 สีขึ้นไป',i=>gyms(i)>4],['มีไม้ประธานหรือหินตั้ง',i=>cnt(i,isMain)>0],['มีหิน 2 ก้อนขึ้นไป',i=>cnt(i,p=>p.role=='หิน')>1]]},
{id:'sand',n:'ลวดลายผืนทราย',d:'ใช้สีและแนวโค้งของทรายนำสายตา',dia:14,art:['mRB',.6],need:[N.col3,N.mound,['มีหิน',i=>cnt(i,p=>p.role=='หิน')>0],N.sp(4)]},
{id:'contest',n:'สนามแข่งจำลอง',d:'สุ่มหัวข้อ จับเวลา 15 นาที แทนเวลาจริง 3 ชั่วโมง',dia:15,art:['gold',.6],time:900,need:[]},
{id:'free',n:'จัดอิสระ',d:'เลือกถาด ทราย และต้นไม้ได้ตามใจ',dia:14,art:['bunny',.4],need:[N.sp(3)]}
];
const THEMES=[
{n:'โอเอซิสสีทอง',need:[['ใช้ไม้สีทอง 2 ชนิดขึ้นไป',i=>new Set(i.map(x=>x.k).filter(k=>['krabong','tail','gold','elong','warasii'].includes(k))).size>1],['ใช้ทรายเหลืองทอง',(i,s)=>s.base=='sGold'||has(i,'sGold','mYB')],N.sp(5)]},
{n:'ผาหินยามเย็น',need:[N.focal,N.col3,N.sp(5)]},
{n:'หิมะกลางทะเลทราย',need:[N.white,['ใช้แคคตัสขนขาว 2 ชนิดขึ้นไป',i=>new Set(i.map(x=>x.k).filter(k=>['silver','oldman','hahn','plum','grac','silverb'].includes(k))).size>1],['มีหิน 2 ก้อนขึ้นไป',i=>cnt(i,p=>p.role=='หิน')>1]]}
];
// ถาดตัวอย่าง จัดตามแนวหินเด่นกลางถาด เนินทรายสองฝั่ง [รหัส, x, y, ขนาด 0–1, หมุน]
const SAMPLE=[['petri',0,-6,.85,0],['krabong',-6,-10,.05,0],['krabong',6.4,-10.2,.05,0],['pilo',5.6,-5.4,0,0],['graftR',-7.6,-5.2,.4,0],['hahn',-4.8,-1.2,.3,0],['graftP',9.8,-4.8,.3,0],['crest',11.4,-.6,.1,0],['zebra',-.9,1,.1,0],
['mRB',-7.8,4,.72,172],['mRB',8,4.2,.76,6],['sRed',.6,11.6,.1,0],
['gymO',-11.4,.6,.6,0],['gymK',-8,2.4,.5,0],['grac',-10.6,5.2,.2,0],['gymV',-5.6,5.6,.5,0],['gymY',4.4,.8,.3,0],['gymO',5.4,4.4,.8,0],['grac',9.2,5.8,.5,0],['gymR',12,3.2,.5,0],['gymR',-.4,11.2,.5,0],['rockY',2.6,12,.1,0],['rockY',-2.8,3.6,.4,0]];
