/* ===================== v212-тест: город-сетка 3×4 из редактора (чат №5) =====================
   Кварталы, постройки, деревья, жители и дорожки — из базы редактора (layouts/<id>).
   Логика уроков, прогресса и монет не меняется: задания (CTASK) остаются, меняются их места и рисунки.
   Вставлять ПОСЛЕ блока v206 (art_layer), ПЕРЕД window.__c.showCity=showCity;showCity(); */
(function(){
var GL=__LAYOUTS__,ASP=__ASP__,AP='art/',BV='?v=5';

/* голоса жителей v4: свой голос каждому, rv4.mp3 */
var VV=__VV__,RS4=__RS4__,RVP4=null;Object.keys(VV).forEach(function(k){if(CMAN[k])CMAN[k].vv=VV[k]});RSND=RS4;
loadRV=function(){if(RVP4)return RVP4;RVP4=fetch('rv4.mp3').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return new Promise(function(res,rej){AC.decodeAudioData(b,res,rej)})}).catch(function(){RVP4=null;return null});return RVP4};


/* футбол: Санжар бьёт (нога на шарнирах бедро+колено), Әли на воротах ловит */
var FB={kx:205,kb:668,kw:42,gx:290,gb:652,T:3,W0:1033,H0:1324,HIP:[480,830],KN:[652,858],TOE:[945,975],kxw:40};
FB.kx=205;FB.kw=38;FB.kb=668;FB.kx2=FB.gx;
function fbPts(A){var px=A.x+FB.kx,py=A.y+FB.kb,w=resW('fb_kick_body',FB.kw),s=w/FB.W0,X0=px-w/2,Y0=py-FB.H0*s,hx=X0+FB.HIP[0]*s,hy=Y0+FB.HIP[1]*s,tx=X0+FB.TOE[0]*s,ty=Y0+FB.TOE[1]*s,a=-8*Math.PI/180,
  F=[hx+(tx-hx)*Math.cos(a)-(ty-hy)*Math.sin(a),hy+(tx-hx)*Math.sin(a)+(ty-hy)*Math.cos(a)];
  var KW2=resW('fb_keep',FB.kw2),gs=KW2/997,gx=A.x+FB.gx,gb=A.y+FB.gb,G=[gx-KW2/2+300*gs,gb-1347*gs+600*gs];
  return {F:F,Fg:[F[0]+2,py-1],G:G}}
FB.kw2=40;
function ballSVG(x,y){y-=4;return '<ellipse cx="'+x+'" cy="'+(y+8)+'" rx="7" ry="2.2" fill="#000" opacity=".15"/><circle cx="'+x+'" cy="'+y+'" r="8" fill="#fff" stroke="#14222c" stroke-width="1.3"/><path d="M'+x+' '+(y-3.2)+'l3 2.2-1.2 3.4h-3.6l-1.2-3.4z" fill="#14222c"/><path d="M'+x+' '+(y-3.2)+'V'+(y-8)+'M'+(x+3)+' '+(y-1)+'l4.4-1.4M'+(x+1.8)+' '+(y+2.4)+'l2.6 3.6M'+(x-1.8)+' '+(y+2.4)+'l-2.6 3.6M'+(x-3)+' '+(y-1)+'l-4.4-1.4" stroke="#14222c" stroke-width="1.1"/>'}
/* все жители одного роста — по врачу */
function resW(n,w){var a=hgt(n,1);if(!a)return w;var T=hgt('doctor',27);return T/a}
function kickSVG(px,py,w){var s=w/FB.W0,X0=px-w/2,Y0=py-FB.H0*s,hx=f1(X0+FB.HIP[0]*s),hy=f1(Y0+FB.HIP[1]*s),kx=f1(X0+FB.KN[0]*s),ky=f1(Y0+FB.KN[1]*s),T=FB.T+'s',kt='0;.22;.3;.36;.55;1';
  var rv=function(a){return a.map(function(v){return v+' '}).join('').trim()};
  var th=[28,42,-8,-8,28,28].map(function(v){return v+' '+hx+' '+hy}).join(';'),sh=[22,40,0,0,22,22].map(function(v){return v+' '+kx+' '+ky}).join(';');
  return '<g>'+'<g>'+img('fb_kick_thigh',px,py,w,0)+'<g>'+img('fb_kick_shin',px,py,w,0)+'<animateTransform attributeName="transform" type="rotate" values="'+sh+'" keyTimes="'+kt+'" dur="'+T+'" repeatCount="indefinite"/></g><animateTransform attributeName="transform" type="rotate" values="'+th+'" keyTimes="'+kt+'" dur="'+T+'" repeatCount="indefinite"/></g>'+img('fb_kick_body',px,py,w,0)+'<animateTransform attributeName="transform" type="translate" values="0 0;-2 0;4 -1.5;5 0;4 0;4 0;1.5 -4;-1 0;0 0" keyTimes="0;.2;.3;.36;.5;.8;.86;.93;1" dur="'+T+'" repeatCount="indefinite"/></g>'}
/* нажатие по жителю, даже если сверху прозрачный край чужой картинки */
function resAt(e){if(!e||e.clientX==null)return null;var best=null,bd=1e9;document.querySelectorAll('#cview .resident > rect').forEach(function(r){var R=r.getBoundingClientRect();if(e.clientX>=R.left&&e.clientX<=R.right&&e.clientY>=R.top&&e.clientY<=R.bottom){var d=Math.hypot(e.clientX-(R.left+R.right)/2,e.clientY-(R.top+R.bottom)/2);if(d<bd){bd=d;best=r.parentNode}}});return best}
window.resAt=resAt;
/* второй футболист (stad2) */
var ST2=null;CMAN.stad2={nm:'Әли',vv:'b2',v:'kb',lines:[['Сәлем!','привет',0],['Мен көңілдімін!','я весёлый',0],['Жарайсың!','молодец!',0]],dx:0,dy:0};
(function(){var _rs=residentSay;residentSay=function(id,k){if(id!=='stad2')return _rs(id,k);var m=CMAN.stad2,w=RES.stad2||(RES.stad2={dx:0,dy:0,tx:0,ty:0,wait:1e9,k:0}),L=m.lines[w.k%m.lines.length];w.k++;
  var b=document.getElementById('crsay');if(!b||!ST2)return;b.innerHTML='<b>'+L[0]+'</b> <small>— '+L[1]+'</small>';b.style.left=cclampX(ST2[0])+'px';b.style.top=(ST2[1]-30)+'px';b.classList.remove('on');void b.offsetWidth;b.classList.add('on');
  var g=document.querySelector('.resident[data-r="stad2"] .rb');if(g){g.classList.remove('hop');void g.getBoundingClientRect();g.classList.add('hop')}
  clearTimeout(residentSay.t);residentSay.t=setTimeout(function(){b.classList.remove('on')},3000);if(!sayR('b2',L[0]))say(L[0])}})();
var Q=832,O=56,B=720,MG=60,RV=150;
var QS=[['aina',0,0,1],['yarmarka',1,0,2],['sayabaq',2,0,3],['uyler',3,0,4],['mektep',3,1,5],['kitaphana',2,1,6],['stadion',1,1,7],['vokzal',0,1,8],['poshta',0,2,9],['avtobeket',1,2,10],['zoo',2,2,11],['bazar',3,2,12]];
var QNM={aina:'Айнаның үйі',yarmarka:'Жәрмеңке',sayabaq:'Саябақ',uyler:'Үйлер',mektep:'Мектеп',kitaphana:'Кітапхана',stadion:'Стадион',vokzal:'Вокзал',poshta:'Пошта',avtobeket:'Автобекет',zoo:'Хайуанаттар бағы',bazar:'Базар'};
var QEM={aina:'🏠',yarmarka:'🎪',sayabaq:'🌳',uyler:'🏡',mektep:'🏫',kitaphana:'📚',stadion:'⚽',vokzal:'🚂',poshta:'✉️',avtobeket:'🚌',zoo:'🦁',bazar:'🍎'};
/* прогресс в нижней полоске: [слот темы, поле заданий, значок] */
var QZ={aina:[0,'cl','🏠'],yarmarka:[1,'lv','🎪'],sayabaq:[4,'pl','🌳'],uyler:[7,'hl','🏡'],mektep:[5,'ml','🏫'],kitaphana:[9,'gl','📚'],stadion:[6,'kl','⚽'],vokzal:[8,'vl','🚂'],poshta:[10,'tl','✉️'],avtobeket:[11,'xl','🚌'],zoo:[2,'zl','🦁'],bazar:[3,'bl','🍎']};
var QI={};function QX(c){return MG+c*(Q-O)}function QY(r){return r===0?MG:r===1?MG+Q+RV:MG+2*Q+RV-O}
QS.forEach(function(q){QI[q[0]]={id:q[0],c:q[1],r:q[2],th:q[3],x:QX(q[1]),y:QY(q[2])}});
CW=QX(3)+Q+MG;CH=QY(2)+Q+MG;
var RIVY0=QY(0)+Q,RIVY1=QY(1);
var LAY={};GL.forEach(function(l){LAY[l.id]=l});
window.GRIDQ=QI;
function qOpen(id){try{switch(id){case 'aina':return true;case 'yarmarka':return yArea();case 'sayabaq':return pArea();case 'uyler':return hArea();case 'mektep':return mArea();
  case 'kitaphana':return (st.d10||[]).length>0||themeDone(5);case 'stadion':return kArea();case 'vokzal':return vArea();case 'poshta':return (st.d11||[]).length>0||themeDone(8);
  case 'avtobeket':return (st.d12||[]).length>0||themeDone(10);case 'zoo':return zArea();case 'bazar':return bArea()}}catch(e){}return false}
window.qOpen=qOpen;
/* в каком квартале точка (вместе с его дорогами) */
function qAt(x,y){var best=null,bd=1e9;QS.forEach(function(q){var o=QI[q[0]];if(x>=o.x-4&&x<=o.x+Q+4&&y>=o.y-4&&y<=o.y+Q+4){var d=Math.hypot(x-o.x-Q/2,y-o.y-Q/2);if(d<bd){bd=d;best=o.id}}});return best}
window.qAt=qAt;
function qOpenAt(x,y){var ok=false;QS.forEach(function(q){var o=QI[q[0]];if(x>=o.x-4&&x<=o.x+Q+4&&y>=o.y-4&&y<=o.y+Q+4&&qOpen(o.id))ok=true});return ok}
function hgt(n,w){return w*(ASP[n]||1)}

/* ---------- задания: старые места → постройки из редактора ---------- */
var DROP={fence:1,park:1,house2:1,library:1,chai:1,alley:1,dry:1,play:1,pond:1,dump:1,bridge:1,orchard:1,green:1,duken:1,yplaza:1,ypath:1};
/* Тема 1 (7 уроков: 0–4, 5 «Живые фразы», 6 «Проверка») — задания на объектах квартала Айны */
var ANEW=[['lamp','Починить фонарь',1,0,'lamp',358,750],['a_lamp2','Починить фонарь',1,0,'lamp',471,750],['a_flow1','Посадить клумбу',1,0,'flowers',265,377],
 ['bench','Починить скамейку',1,1,'bench',290,516],['a_bench2','Починить скамейку',1,1,'bench',527,521],
 ['a_birch1','Посадить берёзу',1,2,'tree_birch',322,171],['a_flow2','Посадить клумбу',1,2,'flowers',587,375],
 ['a_tree1','Посадить дерево',2,3,'tree1',502,166],['a_tree2','Посадить дерево',2,3,'tree2',702,543],
 ['a_bush1','Посадить куст с цветами',1,4,'bush_flowers',488,580],['a_bush2','Посадить куст',1,4,'bush',733,756],
 ['a_tree3','Посадить дерево',2,5,'tree1',126,369],['a_birch2','Посадить берёзу',2,5,'tree_birch',721,351],
 ['a_tree4','Посадить дерево',2,6,'tree2',143,561],['a_flow3','Посадить клумбу',1,6,'flowers',610,497]];
/* на дорогах: мусор, бревно, яма; флаг у фонтана (локальные координаты квартала Айны) */
var AROAD={trash:[416,150],log:[190,418],pit:[560,806],flag:[228,468]};
/* «расчистить дорогу» каждого района — завал на дороге у входа в квартал */
var CLR={yclear:['yarmarka','L',0],zclear:['zoo','L',0],bclear:['bazar','L',0],pclear:['sayabaq','L',0],mclear:['mektep','T',0],kclear:['stadion','R',-1],kroad:['stadion','R',1],
 hclear:['uyler','L',-1],hpath:['uyler','L',1],vclear:['vokzal','R',-1],vrail:['vokzal','R',1]};
var TI={};
function tFind(id){return CTASK.filter(function(t){return t.id===id})[0]}
(function remap(){
  var aina=LAY.aina;
  ANEW.forEach(function(a){var it=aina.items.filter(function(i){return !i.t&&i.n===a[4]&&i.x===a[5]&&i.b===a[6]})[0];if(!it)return;it.t=a[0];
    var t=tFind(a[0]);if(!t){t={id:a[0],b:'ad_'+a[4]};CTASK.push(t)}t.name=a[1];t.cost=a[2];t.cl=a[3];delete t.req});
  /* задания, которых нет в редакторе и которые не переносим */
  for(var i=CTASK.length-1;i>=0;i--){var t=CTASK[i];if(DROP[t.id]||t.dl!=null)CTASK.splice(i,1)}
  /* почта и остановка (были в Теме 1) — теперь в своих кварталах и открываются с ними */
  var p=tFind('post');if(p){delete p.cl;p.tl=3}var b=tFind('bus');if(b){delete b.cl;b.xl=1}
  var y=tFind('yurt');if(y){delete y.cl;y.lv=4}
  /* предметы из редактора: где стоит задание */
  GL.forEach(function(L){var q=QI[L.id];if(!q)return;L.items.forEach(function(it){if(!it.t)return;var t=tFind(it.t);if(!t){delete it.t;return}
    var w=it.w,h=hgt(it.n,w);t.x=q.x+it.x;t.y=q.y+it.b;t.q=L.id;t.it=it;t.top=t.y-h;t.box={x1:t.x-w*.42,x2:t.x+w*.42,y1:t.y-Math.min(h*.55,140),y2:t.y+4};TI[t.id]=1})});
  var A=QI.aina;Object.keys(AROAD).forEach(function(id){var t=tFind(id);if(!t)return;t.x=A.x+AROAD[id][0];t.y=A.y+AROAD[id][1];t.q='aina';t.road=id!=='flag';t.top=t.y-(id==='flag'?130:40);
    t.box=id==='flag'?{x1:t.x-26,x2:t.x+26,y1:t.y-30,y2:t.y+20}:{x1:t.x-30,x2:t.x+30,y1:t.y-24,y2:t.y+16};TI[id]=1});
  var tf=tFind('trash'),tl=tFind('log'),tp=tFind('pit'),tg=tFind('flag');if(tf)tf.cl=-1;if(tl)tl.cl=-1;if(tp)tp.cl=0;if(tg)tg.cl=2;
  Object.keys(CLR).forEach(function(id){var t=tFind(id);if(!t)return;var c=CLR[id],q=QI[c[0]],lx,ly;
    if(c[1]==='L'){lx=28;ly=416+c[2]*130}else if(c[1]==='R'){lx=Q-28;ly=416+c[2]*130}else{lx=416+c[2]*130;ly=28}
    t.x=q.x+lx;t.y=q.y+ly+10;t.q=c[0];t.road=1;t.top=t.y-50;t.box={x1:t.x-34,x2:t.x+34,y1:t.y-26,y2:t.y+14};TI[id]=1});
  /* задания без места (на всякий случай) — убрать, чтобы не висели в старых координатах */
  for(i=CTASK.length-1;i>=0;i--)if(!TI[CTASK[i].id])CTASK.splice(i,1);
})();
var RN={a_lamp2:'Фонарь горит — светло! 💡',lamp:'Фонарь горит — светло! 💡',a_flow1:'Клумба цветёт! 🌷',a_flow2:'Клумба цветёт! 🌷',a_flow3:'Клумба цветёт! 🌷',bench:'Скамейка целая — есть где посидеть! 🪑',a_bench2:'Скамейка целая — есть где посидеть! 🪑',
 a_birch1:'Берёза выросла! 🌳',a_birch2:'Берёза выросла! 🌳',a_tree1:'Дерево выросло — тень и прохлада! 🌳',a_tree2:'Дерево выросло — тень и прохлада! 🌳',a_tree3:'Дерево выросло — тень и прохлада! 🌳',a_tree4:'Дерево выросло — тень и прохлада! 🌳',
 a_bush1:'Куст расцвёл! 🌺',a_bush2:'Куст посажен — зелено! 🌿'};
try{Object.keys(RN).forEach(function(k){RESULT[k]=RN[k]})}catch(e){}
/* жители: тот, кого Ерлан поставил рядом с постройкой, и говорит за неё */
var PERS={postman:1,zookeeper:1,fruit_seller:1,bus_driver:1,erlan:1,pkeeper:1,dancer_g:1,rope_g:1,kid_b2:1,kid_b3:1,kid_b4:1,kid_b5:1,kid_g2:1,kid_g3:1,kid_g4:1,apa2:1,ata2:1,aga:1,apa:1,artist:1,ata:1,baker:1,cashier:1,cook:1,doctor:1,guard:1,guest:1,kid_boy:1,kid_girl:1,magician:1,man_taqiya:1,seller:1,sport_boy:1,sport_girl:1,taxi_driver:1,teacher:1};
var RBIND={},RVIRT=[];
/* кто каким голосом говорит → какие картинки людей ему подходят */
var VIMG={m:['aga','man_taqiya','guard','guest','baker','cook','taxi_driver','magician'],w:['teacher','seller','cashier','doctor'],g:['apa'],a:['ata'],kb:['kid_boy','sport_boy'],kg:['kid_girl','sport_girl','artist']};
var NOV={mektep:'kb',aurukhana:'w',stadion:'kb',studia:'kg',sakhna:'kg',fontan:'m',sayabaq:'m'};
var VDEF={m:'aga',w:'teacher',g:'apa',a:'ata',kb:'kid_boy',kg:'kid_girl'};
/* квартал Айны: жители у входов своих зданий (как в старом Центре) */
var ARES={school:['kid_boy',150,272,25],hosp:['doctor',716,240,27],stad:['fb_kick_body',205,668,38],fount:['guest',484,470,27],studio:['artist',642,352,28],stage:['star',624,666,30],a_bench2:['man_taqiya',572,530,27]};
(function(){var L=LAY.aina,q=QI.aina;var tb=tFind('a_bench2');if(tb&&CMAN.sayabaq){tb.b='nurlan';CMAN.nurlan=CMAN.sayabaq;CMAN.nurlan.v=CMAN.nurlan.v||'m'}
  Object.keys(ARES).forEach(function(id){var t=tFind(id),r=ARES[id];if(!t||!CMAN[t.b])return;L.items.push({n:r[0],x:r[1],b:r[2],w:r[3],f:0,res:id,z:id==='stad'?110:id==='stage'?90:id==='school'?130:8})});
  L.items=L.items.filter(function(it){return !(PERS[it.n]&&!it.t&&!it.res)});})();
/* Ярмарка: каждый житель у своей постройки, картинка по возрасту/полу (как в старом приложении) */
var YRES={ytoys:['kid_b3',232,198],ymagic:['magician',378,222],ycar:['kid_b2',700,392],ytir:['kid_b4',640,218],yyurt:['apa2',572,505],ywheel:['aga',287,497],yurt:['apa',228,509],yswing:['sport_girl',373,617],ytramp:['kid_b5',499,563],yvata:['kid_g4',236,752],yice:['kid_g2',730,752]};
(function(){var L=LAY.yarmarka;if(!L)return;
  L.items=L.items.filter(function(it){return !(PERS[it.n]&&!it.t&&!it.res)&&!(!it.t&&/^(pt_|bush|tree)/.test(it.n))});/* без деревьев и кустов — просторнее (решение Ерлана 26.11, можно вернуть) */
  L.items.forEach(function(it){if(it.t==='yfount'&&it.n==='ata'){it.n='drink_fount';it.w=40}if(it.t==='ystage'&&it.n==='star')it.selfres=1});
  Object.keys(YRES).forEach(function(id){var t=tFind(id),r=YRES[id];if(!t||!CMAN[t.b])return;L.items.push({n:r[0],x:r[1],b:r[2],w:26,f:0,res:id,z:id==='ytramp'?70:8})});})();
;(function(){var st=document.createElement('style');st.textContent='svg.res[data-r="ytramp"]{animation:yjump 1s cubic-bezier(.3,0,.7,1) infinite}@keyframes yjump{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}.obj.built[data-t="yballs"]{transform-box:fill-box;animation:ybob 2.6s ease-in-out infinite alternate}@keyframes ybob{from{transform:translateY(0)}to{transform:translateY(-4px)}}svg.res[data-r=\"pdance\"]{transform-box:fill-box;transform-origin:50% 100%;animation:pdsw 1.6s ease-in-out infinite alternate}@keyframes pdsw{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}.cview.mv svg.res[data-r=\"pdance\"]{animation-play-state:paused}.cview.mv svg.res[data-r="ytramp"],.cview.mv .obj.built[data-t="yballs"]{animation-play-state:paused}';document.head.appendChild(st)})();
try{RESULT.vkassa='Перрон готов! Бұл кімнің? 🚉';RESULT.vflag='Скамейка с фонарём готова! 🪑';var t1=tFind('vkassa');if(t1)t1.name='Перрон';var t2=tFind('vflag');if(t2)t2.name='Скамейка с фонарём'}catch(e){}
try{RESULT.pwheel='Детская площадка готова! Парк готов! 🎉';var tw=tFind('pwheel');if(tw)tw.name='Детская площадка'}catch(e){}
try{CMAN.mpool.nm='Інкәр';CMAN.mpool.girl=1;CMAN.mpool.lines=[['Сәлем!','привет',-1],['Мен бассейнде жүземін!','я плаваю в бассейне',-1]]}catch(e){}
var BRES={bgate:['guard',470,490],bnan:['baker',285,385],bveg:['fruit_seller',425,357],balma:['apa',548,386],bfruit:['seller',715,402],bkurt:['cashier',633,209],bshay:['ata',462,209]};
(function(){var L=LAY.bazar;if(!L)return;Object.keys(BRES).forEach(function(id){var t=tFind(id),r=BRES[id];if(!t||!CMAN[t.b])return;var e=null;L.items.forEach(function(it){if(!e&&it.n===r[0]&&!it.t&&!it.res&&!it._ed)e=it});if(e){e.res=id;e._ed=1;e.w=26;e.z=e.z||8;return}L.items.push({n:r[0],x:r[1],b:r[2],w:26,f:0,res:id,z:8})});L.items=L.items.filter(function(it){return !(PERS[it.n]&&!it.t&&!it.res)});})();
try{CMAN.zgate.girl=1;CMAN.zgate.hat=null;CMAN.zgate.vv='w4'}catch(e){}
var ZRES={zgate:['zookeeper',478,205],zfish:['kid_b2',352,262],zcamels:['kid_g2',377,412],zmonk:['kid_b3',380,566],zbears:['kid_b5',114,621],zbutter:['kid_g4',470,262],zeleph:['sport_girl',515,412],zlions:['sport_boy',515,556],zcarou:['kid_g3',727,606],ztigers:['kid_boy',525,575],zbirds:['kid_girl',375,488]};
(function(){var L=LAY.zoo;if(!L)return;Object.keys(ZRES).forEach(function(id){var t=tFind(id),r=ZRES[id];if(!t||!CMAN[t.b])return;var e=null;L.items.forEach(function(it){if(!e&&it.n===r[0]&&!it.t&&!it.res&&!it._ed)e=it});if(e){e.res=id;e._ed=1;e.w=26;e.z=e.z||8;return}L.items.push({n:r[0],x:r[1],b:r[2],w:26,f:0,res:id,z:8})});L.items=L.items.filter(function(it){return !(PERS[it.n]&&!it.t&&!it.res)});})();
try{CMAN.vbus={nm:'Жүргізуші',th:10,hat:'cap',lines:[['Сәлем!','привет',-1],['Мен жүргізушімін!','я водитель',-1]],shirt:'#9cc8ef',dx:-90,dy:20,v:'m',vv:'m2'};CMAN.busstop={nm:'Айша',th:10,girl:1,lines:[['Сәлем!','привет',-1],['Мен қалаға барамын!','я еду в город',-1]],shirt:'#e05a9c',dx:90,dy:20,v:'kg',vv:'g4'}}catch(e){}
var ARES={vcafe:['cook',276,353],vbus:['bus_driver',468,370],bus:['kid_girl',262,528]};
(function(){var L=LAY.avtobeket;if(!L)return;Object.keys(ARES).forEach(function(id){var t=tFind(id),r=ARES[id];if(!t||!CMAN[t.b])return;var e=null;L.items.forEach(function(it){if(!e&&it.n===r[0]&&!it.t&&!it.res&&!it._ed)e=it});if(e){e.res=id;e._ed=1;e.w=26;e.z=e.z||8;return}L.items.push({n:r[0],x:r[1],b:r[2],w:26,f:0,res:id,z:8})});L.items=L.items.filter(function(it){return !(PERS[it.n]&&!it.t&&!it.res)});})();
try{CMAN.post={nm:'Пошташы',th:1,hat:'cap',lines:[['Сәлем!','привет',-1],['Мен пошташымын!','я почтальон',-1]],shirt:'#2a3f7a',dx:110,dy:20,v:'m',vv:'m2'}}catch(e){}
var ORES={post:['postman',420,330],vkiosk:['seller',275,445],vbench:['ata',233,551]};
(function(){var L=LAY.poshta;if(!L)return;Object.keys(ORES).forEach(function(id){var t=tFind(id),r=ORES[id];if(!t||!CMAN[t.b])return;var e=null;L.items.forEach(function(it){if(!e&&it.n===r[0]&&!it.t&&!it.res&&!it._ed)e=it});if(e){e.res=id;e._ed=1;e.w=26;e.z=e.z||8;return}L.items.push({n:r[0],x:r[1],b:r[2],w:26,f:0,res:id,z:8})});L.items=L.items.filter(function(it){return !(PERS[it.n]&&!it.t&&!it.res)});})();
var VRES={vkassa:['cashier',640,505],vbags:['kid_b4',560,740],vtrain:['kid_g3',300,740]};
(function(){var L=LAY.vokzal;if(!L)return;Object.keys(VRES).forEach(function(id){var t=tFind(id),r=VRES[id];if(!t||!CMAN[t.b])return;var e=null;L.items.forEach(function(it){if(!e&&it.n===r[0]&&!it.t&&!it.res&&!it._ed)e=it});if(e){e.res=id;e._ed=1;e.w=26;e.z=e.z||8;return}L.items.push({n:r[0],x:r[1],b:r[2],w:26,f:0,res:id,z:8})});L.items=L.items.filter(function(it){return !(PERS[it.n]&&!it.t&&!it.res)});})();
var SRES={kstad:['sport_boy',470,382],kgym:['sport_girl',255,772],ktaxi:['taxi_driver',525,100],kshop:['seller',299,670],kbakery:['ata',786,782]};
(function(){var L=LAY.stadion;if(!L)return;Object.keys(SRES).forEach(function(id){var t=tFind(id),r=SRES[id];if(!t||!CMAN[t.b])return;var e=null;L.items.forEach(function(it){if(!e&&it.n===r[0]&&!it.t&&!it.res&&!it._ed)e=it});if(e){e.res=id;e._ed=1;e.w=26;e.z=e.z||8;return}L.items.push({n:r[0],x:r[1],b:r[2],w:26,f:0,res:id,z:8})});L.items=L.items.filter(function(it){return !(PERS[it.n]&&!it.t&&!it.res)});})();
var KRES={mlib:['kid_g3',470,372],mbench:['ata',372,470]};
(function(){var L=LAY.kitaphana;if(!L)return;Object.keys(KRES).forEach(function(id){var t=tFind(id),r=KRES[id];if(!t||!CMAN[t.b])return;var e=null;L.items.forEach(function(it){if(!e&&it.n===r[0]&&!it.t&&!it.res&&!it._ed)e=it});if(e){e.res=id;e._ed=1;e.w=26;e.z=e.z||8;return}L.items.push({n:r[0],x:r[1],b:r[2],w:26,f:0,res:id,z:8})});L.items=L.items.filter(function(it){return !(PERS[it.n]&&!it.t&&!it.res)});})();
var MRES={mgate:['teacher',345,668],mbus:['kid_boy',118,640],mpool:['kid_girl',364,574]};
(function(){var L=LAY.mektep;if(!L)return;Object.keys(MRES).forEach(function(id){var t=tFind(id),r=MRES[id];if(!t||!CMAN[t.b])return;var e=null;L.items.forEach(function(it){if(!e&&it.n===r[0]&&!it.t&&!it.res&&!it._ed)e=it});if(e){e.res=id;e._ed=1;e.w=26;e.z=e.z||8;return}L.items.push({n:r[0],x:r[1],b:r[2],w:26,f:0,res:id,z:8})});L.items=L.items.filter(function(it){return !(PERS[it.n]&&!it.t&&!it.res)});})();
var URES={hhome1:['apa2',252,226],hhome2:['kid_boy',598,262],hgarden:['ata2',648,746],hcat:['kid_girl',195,540],hbench:['erlan',392,228]};
(function(){var L=LAY.uyler;if(!L)return;Object.keys(URES).forEach(function(id){var t=tFind(id),r=URES[id];if(!t||!CMAN[t.b])return;var e=null;L.items.forEach(function(it){if(!e&&it.n===r[0]&&!it.t&&!it.res&&!it._ed)e=it});if(e){e.res=id;e._ed=1;e.w=26;e.z=e.z||8;return}L.items.push({n:r[0],x:r[1],b:r[2],w:26,f:0,res:id,z:8})});L.items=L.items.filter(function(it){return !(PERS[it.n]&&!it.t&&!it.res)});})();
var PRES={pgate:['pkeeper',487,455],ptrack:['sport_boy',637,178],pbooks:['kid_g3',207,262],pdance:['dancer_g',640,760],pcafe:['ata',268,194],pbench:['apa',530,135]};
(function(){var L=LAY.sayabaq;if(!L)return;Object.keys(PRES).forEach(function(id){var t=tFind(id),r=PRES[id];if(!t||!CMAN[t.b])return;var e=null;L.items.forEach(function(it){if(!e&&it.n===r[0]&&!it.t&&!it.res&&!it._ed)e=it});if(e){e.res=id;e._ed=1;e.w=26;e.z=e.z||8;return}L.items.push({n:r[0],x:r[1],b:r[2],w:26,f:0,res:id,z:8})});L.items=L.items.filter(function(it){return !((PERS[it.n]||it.n==='star')&&!it.t&&!it.res)});})();
(function bindRes(){Object.keys(NOV).forEach(function(b){if(CMAN[b]&&!CMAN[b].v)CMAN[b].v=NOV[b]});
  GL.forEach(function(L){var q=QI[L.id];if(!q)return;var used={};
  L.items.forEach(function(it,k){if(it.selfres){var ts=tFind(it.t);if(ts&&CMAN[ts.b]){used[k]=1;RBIND[L.id+':'+k]=ts.id;CMAN[ts.b].dx=q.x+it.x-ts.x;CMAN[ts.b].dy=q.y+it.b-ts.y;CMAN[ts.b].still=1;ts.rbound=1;ts.selfres=1}return}if(!it.res)return;var t=tFind(it.res);if(!t)return;used[k]=1;RBIND[L.id+':'+k]=t.id;var m=CMAN[t.b];m.dx=q.x+it.x-t.x;m.dy=q.y+it.b-t.y;m.still=1;t.rbound=1});
  CTASK.filter(function(t){return t.q===L.id&&t.it&&!t.rbound&&CMAN[t.b]&&!CMAN[t.b].aina}).forEach(function(t){var m=CMAN[t.b],ok=VIMG[m.v]||(m.girl?VIMG.kg:VIMG.kb),best=-1,bd=1e9;
    L.items.forEach(function(it,k){if(it.t||!PERS[it.n]||used[k]||ok.indexOf(it.n)<0)return;var d=Math.hypot(q.x+it.x-t.x,q.y+it.b-t.y);if(d<bd){bd=d;best=k}});
    if(best>=0&&bd<380){used[best]=1;var it=L.items[best];RBIND[L.id+':'+best]=t.id;m.dx=q.x+it.x-t.x;m.dy=q.y+it.b-t.y;m.still=1;return}
    /* подходящего человека рядом нет — ставим своего у постройки */
    var n=VDEF[m.v]||(m.girl?'kid_girl':'kid_boy'),w=26,px=t.x+Math.min(t.it.w/2+18,110),py=t.y+6;
    var vi={n:n,w:w,x:px-q.x,b:py-q.y,f:1};L.items.push(vi);var k2=L.items.length-1;RBIND[L.id+':'+k2]=t.id;m.dx=px-t.x;m.dy=py-t.y;m.still=1})})})();
/* сдвиги жителей, которых закрывали деревья/заборы/постройки (проверка occ.py) */
var RMOVE={mpool:[-70,70],ztigers:[0,70],zcarou:[25,25],zfish:[25,25],zbutter:[45,0],zmonk:[-25,25],hcat:[-25,0]};
function rmoveApply(){GL.forEach(function(L){var q=QI[L.id];if(!q)return;L.items.forEach(function(it,k){var id=RBIND[L.id+':'+k];if(!id||!RMOVE[id]||it._mv)return;var t=tFind(id),m=t&&CMAN[t.b];if(!m)return;it._mv=1;it.x+=RMOVE[id][0];it.b+=RMOVE[id][1];m.dx=q.x+it.x-t.x;m.dy=q.y+it.b-t.y})})}
rmoveApply();
window.__rmove=function(id,dx,dy){GL.forEach(function(L){L.items.forEach(function(it,k){if(RBIND[L.id+':'+k]===id){var o=it._o||[it.x,it.b];it._o=o;it.x=o[0]+dx;it.b=o[1]+dy}})});try{showCity()}catch(e){}};


/* ---------- рисование ---------- */
function f1(v){return Math.round(v*10)/10}
function img(n,cx,bot,w,f,ex){var h=hgt(n,w),x=cx-w/2,y=bot-h;return '<image href="'+AP+n+'.webp'+BV+'" x="'+f1(x)+'" y="'+f1(y)+'" width="'+f1(w)+'" height="'+f1(h)+'" preserveAspectRatio="none"'+(f?' transform="matrix(-1 0 0 1 '+f1(2*cx)+' 0)"':'')+(ex||'')+'/>'}
var COL={grass:['#99bc65','#86a957'],tile:['#ddd6c3','#c4bba3'],tile_grey:['#c9cbcc','#a9adb0'],tile_terra:['#d9a27e','#b9805c'],stones:['#d9d2bf','#b3aa92'],brick:['#c0634a','#9a4a35'],gravel:['#e3dccb','#c7bea8'],wood:['#c99a62','#9c7444'],rub_g:['#5fa35a','#467d42'],rub_r:['#c9574b','#9c3f35'],asph:['#7d8288','#62666b'],asph_l:['#7d8288','#62666b']};
function patDefs(){return '<defs><pattern id="p_brick" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#c0634a"/><path d="M0 6H24M12 0V6M0 6V12M24 6V12" stroke="#e8c9b0" stroke-width="1.5"/></pattern>'+
 '<pattern id="p_gravel" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#e3dccb"/><circle cx="3" cy="4" r="1.4" fill="#b9af97"/><circle cx="10" cy="9" r="1.2" fill="#a89f88"/><circle cx="7" cy="2" r=".9" fill="#cfc6b0"/><circle cx="12" cy="3" r="1" fill="#bdb49c"/><circle cx="4" cy="11" r="1.1" fill="#c3baa3"/></pattern>'+
 '<pattern id="p_wood" width="14" height="40" patternUnits="userSpaceOnUse"><rect width="14" height="40" fill="#c99a62"/><path d="M0 0V40M14 0V40" stroke="#8f683c" stroke-width="1.5"/><path d="M0 22H14" stroke="#a87b48" stroke-width="1"/></pattern>'+
 '<pattern id="p_tile" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#ddd6c3"/><path d="M0 0H16M0 0V16" stroke="#cbc2aa" stroke-width="1"/></pattern>'+
 '<pattern id="p_tile_grey" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#c9cbcc"/><path d="M0 0H16M0 0V16" stroke="#b2b5b8" stroke-width="1"/></pattern>'+
 '<pattern id="p_tile_terra" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#d9a27e"/><path d="M0 0H16M0 0V16" stroke="#c2896a" stroke-width="1"/></pattern></defs>'}
function fillOf(s){return s==='rub_g'||s==='rub_r'||s==='grass'||s==='asph'||s==='asph_l'?COL[s][0]:'url(#p_'+s+')'}
function stonesAlong(p,col){var s='',step=Math.max(18,p.w*.85),acc=step/2;
 for(var i=1;i<p.pts.length;i++){var a=p.pts[i-1],b=p.pts[i],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(!L)continue;var ang=(Math.atan2(dy,dx)*180/Math.PI+90).toFixed(0);
  while(acc<=L){var x=(a[0]+dx*acc/L).toFixed(1),y=(a[1]+dy*acc/L).toFixed(1),rw=(p.w*.42).toFixed(1),rh=(p.w*.30).toFixed(1),tr=' transform="rotate('+ang+' '+x+' '+y+')"';
   s+='<ellipse cx="'+x+'" cy="'+(+y+2)+'" rx="'+rw+'" ry="'+rh+'"'+tr+' fill="'+col[1]+'"/><ellipse cx="'+x+'" cy="'+y+'" rx="'+rw+'" ry="'+rh+'"'+tr+' fill="'+col[0]+'"/>';acc+=step}
  acc-=L}return s}
function pathSVG(p){var c=COL[p.st]||COL.tile;
 if(p.ell){var e=p.ell;if(p.st==='stones'){var s='';for(var k=0;k<14;k++){var a=k/14*2*Math.PI,x=(e[0]+Math.cos(a)*e[2]*.72).toFixed(1),y=(e[1]+Math.sin(a)*e[3]*.72).toFixed(1);s+='<ellipse cx="'+x+'" cy="'+(+y+2)+'" rx="15" ry="11" fill="'+c[1]+'"/><ellipse cx="'+x+'" cy="'+y+'" rx="15" ry="11" fill="'+c[0]+'"/>'}return s}
  return '<ellipse cx="'+e[0]+'" cy="'+(e[1]+3)+'" rx="'+e[2]+'" ry="'+e[3]+'" fill="'+c[1]+'"/><ellipse cx="'+e[0]+'" cy="'+e[1]+'" rx="'+e[2]+'" ry="'+e[3]+'" fill="'+fillOf(p.st)+'"/>'}
 if(p.st==='stones')return stonesAlong(p,c);
 var d='M'+p.pts.map(function(q){return q[0]+' '+q[1]}).join('L'),cap=p.pts.length===2?'butt':'round';
 return '<path d="'+d+'" fill="none" stroke="'+c[1]+'" stroke-width="'+(p.w+5)+'" stroke-linecap="'+cap+'" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="'+fillOf(p.st)+'" stroke-width="'+p.w+'" stroke-linecap="'+cap+'" stroke-linejoin="round"/>'+(p.st==='asph_l'?'<path d="'+d+'" fill="none" stroke="#f4f1e6" stroke-width="3" stroke-dasharray="16 12" stroke-linejoin="round"/>':'')}
function railSVG(x0,y0,w,h){var g='<rect x="'+x0+'" y="'+y0+'" width="'+w+'" height="'+h+'" fill="#bdb39b"/>';
 for(var x=x0+4;x<x0+w;x+=16)g+='<rect x="'+x+'" y="'+(y0+h*0.18)+'" width="8" height="'+(h*0.64)+'" fill="#7a5a3a" rx="1"/>';
 return g+'<rect x="'+x0+'" y="'+(y0+h*0.3)+'" width="'+w+'" height="4" fill="#5d6570"/><rect x="'+x0+'" y="'+(y0+h*0.66)+'" width="'+w+'" height="4" fill="#5d6570"/>'}
var ROAD='#7f858c';
function quarterGround(L){var q=QI[L.id],g='<g transform="translate('+q.x+' '+q.y+')">';
 g+='<rect width="'+Q+'" height="'+Q+'" fill="'+ROAD+'"/><rect x="'+O+'" y="'+O+'" width="'+B+'" height="'+B+'" fill="#99bc65" stroke="#c9c2b0" stroke-width="5"/>';
 if(L.ground&&L.ground!=='grass')g+='<rect x="'+(O+3)+'" y="'+(O+3)+'" width="'+(B-6)+'" height="'+(B-6)+'" fill="'+fillOf(L.ground)+'"/>';
 if(L.bg)g+='<image href="'+L.bg+BV+'" x="'+O+'" y="'+O+'" width="'+B+'" height="'+B+'" preserveAspectRatio="none"/>';
 for(var x=0;x<Q;x+=40){if(q.r!==0)g+='';g+='<line x1="'+x+'" y1="28" x2="'+(x+20)+'" y2="28" stroke="#fff" stroke-width="3"/><line x1="'+x+'" y1="804" x2="'+(x+20)+'" y2="804" stroke="#fff" stroke-width="3"/><line x1="28" y1="'+x+'" x2="28" y2="'+(x+20)+'" stroke="#fff" stroke-width="3"/><line x1="804" y1="'+x+'" x2="804" y2="'+(x+20)+'" stroke="#fff" stroke-width="3"/>'}
 (L.paths||[]).forEach(function(p){g+=pathSVG(p)});
 return g+'</g>'}
groundSVG=function(){var s='<svg class="cworld" width="'+CW+'" height="'+CH+'" viewBox="0 0 '+CW+' '+CH+'">'+patDefs()+'<rect width="'+CW+'" height="'+CH+'" fill="#8fbf5c"/>';
  for(var i=0;i<140;i++)s+='<ellipse cx="'+((i*67)%CW)+'" cy="'+((i*131)%CH)+'" rx="'+(10+i%5*4)+'" ry="'+(5+i%3*2)+'" fill="#86b555" opacity=".7"/>';
  /* дорога по краю города */
  GL.forEach(function(L){if(QI[L.id])s+=quarterGround(L)});
  /* верхняя дорога уходит влево за край — перекрёсток, оттуда будут ехать машины */
  HROADS().forEach(function(ty){var tx=QX(0),tr=QX(3)+Q;
    [[0,tx],[tr,CW]].forEach(function(seg){var a=seg[0],b=seg[1];s+='<rect x="'+a+'" y="'+(ty-6)+'" width="'+(b-a)+'" height="'+(O+12)+'" fill="#e8dcc4"/>'});
    s+='<rect x="0" y="'+ty+'" width="'+(tx+O)+'" height="'+O+'" fill="'+ROAD+'"/><rect x="'+(tr-O)+'" y="'+ty+'" width="'+(CW-tr+O)+'" height="'+O+'" fill="'+ROAD+'"/>';
    for(var xx=-10;xx<tx-10;xx+=40)s+='<line x1="'+xx+'" y1="'+(ty+28)+'" x2="'+(xx+20)+'" y2="'+(ty+28)+'" stroke="#fff" stroke-width="3"/>';
    for(xx=tr+10;xx<CW;xx+=40)s+='<line x1="'+xx+'" y1="'+(ty+28)+'" x2="'+(xx+20)+'" y2="'+(ty+28)+'" stroke="#fff" stroke-width="3"/>'});
  /* речка между 1-м и 2-м рядом, мосты на дорогах */
  var y0=RIVY0,y1=RIVY1;s+='<rect x="0" y="'+y0+'" width="'+CW+'" height="'+(y1-y0)+'" fill="#a8c77a"/>';
  s+='<path d="M0 '+(y0+30)+' Q'+(CW*.25)+' '+(y0+14)+' '+(CW*.5)+' '+(y0+32)+' T'+CW+' '+(y0+26)+' V'+(y1-28)+' Q'+(CW*.75)+' '+(y1-12)+' '+(CW*.5)+' '+(y1-30)+' T0 '+(y1-24)+'Z" fill="#5fc3db" stroke="#c9b38a" stroke-width="6"/>';
  for(var k=0;k<40;k++)s+='<path d="M'+(30+k*85)+' '+(y0+60+(k%3)*18)+' q8 -5 16 0 t16 0" stroke="#bfe9f2" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  for(var c=0;c<=4;c++){var bx=c===0?QX(0):c===4?QX(3)+Q-O:QX(c);s+='<rect x="'+(bx-4)+'" y="'+(y0-4)+'" width="'+(O+8)+'" height="'+(y1-y0+8)+'" fill="#b9a37a"/><rect x="'+bx+'" y="'+(y0-4)+'" width="'+O+'" height="'+(y1-y0+8)+'" fill="'+ROAD+'"/>';
    for(var yy=y0+6;yy<y1-10;yy+=40)s+='<line x1="'+(bx+28)+'" y1="'+yy+'" x2="'+(bx+28)+'" y2="'+(yy+20)+'" stroke="#fff" stroke-width="3"/>';
    s+='<rect x="'+(bx-6)+'" y="'+(y0-4)+'" width="6" height="'+(y1-y0+8)+'" fill="#e8dcc4"/><rect x="'+(bx+O)+'" y="'+(y0-4)+'" width="6" height="'+(y1-y0+8)+'" fill="#e8dcc4"/>'}
  /* железная дорога между 2-м и 3-м рядом — через весь город */
  var ry=QY(2);s+=railSVG(0,ry,CW,O);
  return s+'</svg>'};

/* машины по горизонтальным дорогам: вправо — нижняя полоса, влево — верхняя */
var CARS=[['car_side',86],['car2_side',86],['taxi_side',86],['truck_side',112],['bus_side',120],['bus_white',134],['bus_yellow',134]];
function HROADS(){return [QY(0),QY(0)+Q-O,QY(1),QY(2)+Q-O]}

/* поезд: собран (vtrain+vbags) — приезжает справа, стоит у вокзала, уезжает влево */
var TRAIN=['loco_s','wagon_yellow','wagon_blue','wagon_tail'];
window.trainOn=function(){try{return cdone('vtrain')&&cdone('vbags')}catch(e){return false}}

/* речка: рыбак качается, лодка с детьми и парусник плывут, утки плывут; между мостами */

/* лёгкая анимация: маленькие блоки, двигает видеокарта (transform); при движении карты — пауза */
;(function(){var st=document.createElement('style');st.textContent=
'.mvo{position:absolute;will-change:transform;pointer-events:none;animation-timing-function:linear;animation-iteration-count:infinite}'+
'.mvo img{position:absolute;left:0;bottom:0;width:100%;height:auto;display:block}'+
'.mvo .fl{transform:scaleX(-1)}.mvo .sh{position:absolute;left:10%;right:10%;bottom:-3px;height:6px;border-radius:50%;background:rgba(0,0,0,.18)}'+
'.cview.mv .mvo,.cview.mv .mvo *{animation-play-state:paused!important}'+
'@keyframes mvx{from{transform:translate3d(0,0,0)}to{transform:translate3d(var(--dx),0,0)}}'+
'@keyframes mvf{0%{transform:translate3d(0,0,0);opacity:0}8%{opacity:1}92%{opacity:1}100%{transform:translate3d(var(--dx),0,0);opacity:0}}'+
'@keyframes bob{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-1.5px) rotate(1.5deg)}}'+
'@keyframes trn{0%,8%{transform:translate3d(var(--x),0,0);animation-timing-function:cubic-bezier(0,0,.35,1)}40%,58%{transform:translate3d(0,0,0);animation-timing-function:cubic-bezier(.65,0,1,1)}90%,100%{transform:translate3d(calc(-1*var(--x)),0,0)}}';
document.head.appendChild(st)})();
function mvImg(n,flip){return '<img src="'+AP+n+'.webp'+BV+'"'+(flip?' class="fl"':'')+' alt="">'}
window.carsHTML=function(){var h='',x1=CW+20;
  HROADS().forEach(function(y,ri){[1,-1].forEach(function(dir){
    var ly=dir>0?y+O-6:y+O/2-3,n=3,x0=-80,L=x1-x0+120;
    for(var i=0;i<n;i++){var c=CARS[(ri*5+i*3+(dir>0?0:2))%CARS.length],w=c[1],hh=w*(ASP[c[0]]||.48),sp=55+((ri*7+i*13+(dir>0?0:5))%5)*9,dur=(L/sp).toFixed(1),beg=-(dur*(i/n+(dir>0?0:.17))).toFixed(1);
      var xs=dir>0?x0-60-w/2:x1+60-w/2,dx=dir>0?L:-L;
      h+='<div class="mvo" style="left:'+f1(xs)+'px;top:'+f1(ly-hh)+'px;width:'+w+'px;height:'+f1(hh)+'px;z-index:'+Math.round(ly)+';--dx:'+dx+'px;animation-name:mvx;animation-duration:'+dur+'s;animation-delay:'+beg+'s"><div class="sh"></div>'+mvImg(c[0],dir<0)+'</div>'}})});
  return h};
window.trainHTML=function(){if(!trainOn())return '';var L=null;GL.forEach(function(l){if(l.id==='vokzal')L=l});var q=QI.vokzal;if(!L||!q)return '';
  var it=L.items.filter(function(i){return TRAIN.indexOf(i.n)>=0});if(!it.length)return '';
  var x0=1e9,x1=-1e9,yb=0,top=1e9;it.forEach(function(i){var h=hgt(i.n,i.w);x0=Math.min(x0,q.x+i.x-i.w/2);x1=Math.max(x1,q.x+i.x+i.w/2);yb=Math.max(yb,q.y+i.b);top=Math.min(top,q.y+i.b-h)});
  var parts='';it.forEach(function(i){var h=hgt(i.n,i.w);parts+='<img src="'+AP+i.n+'.webp'+BV+'"'+(i.f?' class="fl"':'')+' alt="" style="left:'+f1(q.x+i.x-i.w/2-x0)+'px;top:'+f1(q.y+i.b-h-top)+'px;bottom:auto;width:'+i.w+'px;height:'+f1(h)+'px">'});
  return '<div class="mvo" style="left:'+f1(x0)+'px;top:'+f1(top)+'px;width:'+f1(x1-x0)+'px;height:'+f1(yb-top)+'px;z-index:'+(yb+1)+';--x:'+(CW+200)+'px;animation-name:trn;animation-duration:36s">'+parts+'</div>'};
window.boatsHTML=function(){var h='',wl=RIVY0+(RIVY1-RIVY0)*.62,segs=[];
  for(var c=0;c<4;c++){var a=(c===0?QX(0):QX(c))+O+14,b=(c===3?QX(3)+Q-O:QX(c+1))-14;segs.push([a,b])}
  var one=function(n,w,x0,x1,dur,beg,flip,yo){var hh=hgt(n,w),y=wl+(yo||0),mv=x0!==x1;
    h+='<div class="mvo" style="left:'+f1(x0-w/2)+'px;top:'+f1(y-hh)+'px;width:'+w+'px;height:'+f1(hh)+'px;z-index:'+Math.round(y)+';--dx:'+f1(x1-x0)+'px;'+(mv?'animation-name:mvf;animation-duration:'+dur+'s;animation-delay:'+beg+'s':'')+'">'+
      '<div style="position:absolute;inset:0;animation:bob 3s ease-in-out infinite">'+mvImg(n,flip)+'</div></div>'};
  var s=segs;
  one('ducks',46,s[0][0]+20,s[0][1]-20,40,-6,0,-6);
  one('boat_fish',62,(s[1][0]+s[1][1])/2,(s[1][0]+s[1][1])/2,0,0,0,0);
  one('boat_kids',62,s[2][0]+30,s[2][1]-30,30,-11,0,4);
  one('boat_sail',52,s[3][1]-30,s[3][0]+30,34,-4,1,2);
  return h};

/* полоса деревьев вдоль шва с горами (над верхней дорогой) — разбавить */
/* зебра на левой дороге у школы (напротив бассейна) */
try{Object.assign(SIGNS,{b_et:['ЕТ','Ет','мясо'],b_sut:['СҮТ','Сүт','молоко'],b_bal:['БАЛ','Бал','мёд'],b_gul:['ГҮЛ','Гүл','цветы'],bsamo:['САМАУЫР','Самауыр','самовар']})}catch(e){}
window.decoSignHTML=function(){var h='';try{GL.forEach(function(L){var q=QI[L.id];if(!q)return;L.items.forEach(function(it){if(it.t||!SIGNS[it.n]||!/^b_(et|sut|bal|gul)$/.test(it.n))return;var top=q.y+it.b-hgt(it.n,it.w)-6;h+=vsign(q.x+it.x,top,it.n)})})}catch(e){}if(!h)return'';return '<svg class="spr dsg" style="left:0;top:0;width:'+CW+'px;height:'+CH+'px;z-index:4000;pointer-events:none" viewBox="0 0 '+CW+' '+CH+'">'+h+'</svg>'};
(function(){var st=document.createElement('style');st.textContent='svg.dsg .sign{pointer-events:auto;cursor:pointer}';document.head.appendChild(st)})();
window.zebraHTML=function(){var q=GRIDQ&&GRIDQ.mektep;if(!q)return'';var y=q.y+620,h='';for(var i=0;i<5;i++)h+='<rect x="'+(q.x+7+i*9)+'" y="'+y+'" width="6" height="36" rx="1" fill="#f4f4f0" opacity=".92"/>';
  return '<svg class="spr" style="left:0;top:0;width:'+CW+'px;height:'+CH+'px;z-index:2;pointer-events:none" viewBox="0 0 '+CW+' '+CH+'">'+h+'</svg>'};
window.treelineHTML=function(){var T=[['tree2',44],['tree2',52],['tree2',38],['tree2',48],['tree2',56],['tree2',42]],h='',x=-20,i=0,yb=QY(0)-8,top=yb-140;
  while(x<CW+40){var t=T[(i*7+3)%T.length],w=t[1]*1.35*(0.85+((i*37)%30)/100),b=yb-((i*13)%3)*6;h+=img(t[0],x,b,w,(i%3)===1);x+=w*0.55+((i*29)%24);i++}
  return '<svg class="spr" style="left:0;top:'+top+'px;width:'+CW+'px;height:'+(yb-top+4)+'px;z-index:6" viewBox="0 '+top+' '+CW+' '+(yb-top+4)+'">'+h+'</svg>'};

/* жители квартала Айны гуляют около своих зданий (CSS, легко); при движении карты — пауза */
var WALK={bfruit:[32,12,-4],bkurt:[-30,13,-6],zfish:[30,12,-3],zcamels:[-30,13,-6],zlions:[32,11,-4],zcarou:[-34,12,-7],vcafe:[34,12,-5],vkiosk:[36,13,-6],vbags:[45,11,-2],vtrain:[-45,12,-5],kstad:[40,11,-2],kgym:[-35,12,-5],kshop:[30,13,-7],mlib:[40,11,-2],mbus:[-92,12,-3],mpool:[-28,12,-6],ptrack:[-70,6,-1],pbooks:[30,11,-3],pcafe:[-28,14,-7],hhome2:[-35,11,-2],hcat:[34,12,-5],hbench:[-30,13,-8],yvata:[40,11,-2],yurt:[34,13,-6],ytir:[38,10,-4],yice:[-38,12,-8],school:[-38,11,-1],hosp:[-42,13,-5],fount:[40,12,-3],studio:[30,10,-7],a_bench2:[36,14,-9]};
;(function(){/* v219: ходьба — только у .walker (раньше стоящие жители один раз «проезжали» вбок после каждой перерисовки) */
  var css='.walker{animation-timing-function:linear;animation-iteration-count:infinite;will-change:transform}.walker .rf{transform-box:fill-box;transform-origin:50% 100%;animation-iteration-count:infinite;animation-timing-function:steps(1,end)}.cview.mv .walker,.cview.mv .walker *{animation-play-state:paused!important}';
  Object.keys(WALK).forEach(function(id){var dx=WALK[id][0],k='',st=8,f='';
    var at=function(p,x,y){k+=p.toFixed(1)+'%{transform:translate('+x.toFixed(1)+'px,'+y+'px)}'};
    at(0,0,0);at(15,0,0);for(var i=1;i<=st;i++)at(15+25*i/st,dx*i/st,i%2?-1.5:0);at(55,dx,0);for(i=1;i<=st;i++)at(55+25*i/st,dx*(1-i/st),i%2?-1.5:0);at(100,0,0);
    var so=dx<0?1:-1,sb=-so,fk=function(p,v){return p+'%{transform:scaleX('+v+')}'};/* все картинки смотрят чуть влево: идёт вправо — зеркалим */
    css+='@keyframes wk_'+id+'{'+k+'}@keyframes wf_'+id+'{'+fk(0,1)+fk(14,so)+fk(54,sb)+fk(81,1)+fk(100,1)+'}';
    css+='svg.res.walker[data-r="'+id+'"] .rf{animation-name:wf_'+id+';animation-duration:'+WALK[id][1]+'s;animation-delay:'+WALK[id][2]+'s}';
    css+='svg.res.walker[data-r="'+id+'"]{animation-name:wk_'+id+';animation-duration:'+WALK[id][1]+'s;animation-delay:'+WALK[id][2]+'s}';
  });
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();
/* старые слои (машины, облака, тени, птицы) в тесте не нужны */
cloudsHTML=function(){return ''};updateClouds=function(){};try{clDraw=function(){}}catch(e){}
carStart=function(){};birdStart=function(){};shadesHTML=function(){return ''};try{PARKED.length=0}catch(e){}try{BGTREES.length=0}catch(e){}
try{MONX=QI.aina.x+416;MONY=QI.aina.y+700}catch(e){}
/* клады — в квартале Айны */
try{CGIFT.length=0;[[95,455,6],[560,452,6],[770,470,8]].forEach(function(p,i){CGIFT.push({id:'g'+(i+1),x:QI.aina.x+p[0],y:QI.aina.y+p[1],c:p[2]})})}catch(e){}

function vsg(t){try{var S=SIGNS[t.b];if(!S||!t.it)return '';return vsign(t.x,t.top-24,t.b)}catch(e){return ''}}
function taskSVG(t){var done=cdone(t.id);
  if(t.road){if(done)return '';if(CLR[t.id]){var dn=['debris1','debris2','debris3'][(t.id.length+t.id.charCodeAt(0))%3],dw=86,dh=dw*({debris1:.632,debris2:.644,debris3:.671}[dn]);return '<image href="'+AP+dn+'.webp" x="'+f1(t.x-dw/2)+'" y="'+f1(t.y-dh+8)+'" width="'+dw+'" height="'+f1(dh)+'"/>'}return vbefore(t)}
  if(t.id==='flag')return done?vbuild(t):vbefore(t);
  var it=t.it,s=img(it.n,t.x,t.y,it.w,it.f);
  if(done)return s+vsg(t);
  var h=hgt(it.n,it.w);
  return '<g opacity=".38" style="filter:grayscale(1) brightness(1.15)">'+s+'</g>'+(it.w<110?'':'<rect x="'+f1(t.x-it.w/2)+'" y="'+f1(t.y-h)+'" width="'+f1(it.w)+'" height="'+f1(h)+'" rx="10" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 8" opacity=".9"/>')}
function boxOf(t){if(t.it){var w=t.it.w,h=hgt(t.it.n,w);return [t.x-w/2-30,t.y-h-60,w+60,h+80]}var b=OBOX[t.b]||[60,60,60,40];return [t.x-b[0]-60,t.y-b[2]-150,b[0]+b[1]+120,b[2]+b[3]+200]}
function zOf(L,it){return Math.round(QI[L.id].y+it.b+(it.z||0))}
spritesHTML=function(){var c=cst(),h='';
  GL.forEach(function(L){var q=QI[L.id];if(!q)return;L.items.forEach(function(it,k){if(it.t&&TI[it.t])return;if(RBIND[L.id+':'+k])return;if(it.need&&!cdone(it.need))return;
    var w=it.w,hh=hgt(it.n,w),x=q.x+it.x,b=q.y+it.b;h+=spr(zOf(L,it),[x-w/2-2,b-hh-2,w+4,hh+4],img(it.n,x,b,w,it.f))})});
  CTASK.forEach(function(t){if(t.selfres&&cdone(t.id))return;var bx=boxOf(t);h+=spr(t.road?t.y-30:(t.it?Math.round(t.y+(t.it.z||0)):t.y),bx,'<g class="obj'+(cdone(t.id)?' built':'')+'" data-t="'+t.id+'">'+taskSVG(t)+'</g>')});
  /* жители: свой человек из редактора; до постройки — просто стоит, после — говорит (💬) */
  GL.forEach(function(L){var q=QI[L.id];if(!q)return;L.items.forEach(function(it,k){var id=RBIND[L.id+':'+k];if(!id)return;var t=tFind(id);if(!t)return;if(!cdone(t.id))return;/* v226: житель появляется только после постройки (раньше стоял у недостроенной) */var m=CMAN[t.b],w=resW(it.n,it.w),hh=hgt(it.n,w),px=q.x+it.x,py=q.y+it.b,on=cdone(t.id);
    RES[t.id]=RES[t.id]||{dx:0,dy:0,tx:0,ty:0,wait:1e9,k:0};
    h+='<svg class="spr res'+(on&&WALK[t.id]?' walker':'')+'" data-r="'+t.id+'" data-by="'+py+'" style="left:'+(px-w/2-20)+'px;top:'+(py-hh-40)+'px;width:'+(w+40)+'px;height:'+(hh+50)+'px;z-index:'+Math.round(py+(it.z||0))+'" viewBox="'+(px-w/2-20)+' '+(py-hh-40)+' '+(w+40)+' '+(hh+50)+'">'+
     (on?'<g class="resident" data-r="'+t.id+'">':'<g>')+'<g class="rb"><g class="rf">'+(t.id==='stad'?kickSVG(px,py,w):img(it.n,px,py,w,it.f))+'</g></g>'+(on&&rnew(t.id,m)?'<g class="rnew"><circle cx="'+(px+w/2)+'" cy="'+(py-hh-6)+'" r="12" fill="#fff" stroke="#ffd200" stroke-width="3"/><text x="'+(px+w/2)+'" y="'+(py-hh-1)+'" font-size="14" text-anchor="middle">💬</text></g>':'')+
     (on?'<rect x="'+(px-w/2-8)+'" y="'+(py-hh-8)+'" width="'+(w+16)+'" height="'+(hh+12)+'" fill="transparent"/>':'')+'</g></svg>'})});
  /* второй футболист — тоже житель, говорит своим голосом */
  try{if(cdone('stad')){var A2=QI.aina,sx=A2.x+FB.gx,sy=A2.y+FB.gb,sw=resW('fb_keep',FB.kw2),sh=hgt('fb_keep',sw);ST2=[sx,sy-sh];RES.stad2=RES.stad2||{dx:0,dy:0,tx:0,ty:0,wait:1e9,k:0};
    h+='<svg class="spr res" data-r="stad2" style="left:'+(sx-sw/2-20)+'px;top:'+(sy-sh-40)+'px;width:'+(sw+40)+'px;height:'+(sh+50)+'px;z-index:'+(sy+105)+'" viewBox="'+(sx-sw/2-20)+' '+(sy-sh-40)+' '+(sw+40)+' '+(sh+50)+'"><g class="resident" data-r="stad2"><g class="rb">'+'<g>'+img('fb_keep',sx,sy,sw,0)+'<animateTransform attributeName="transform" type="translate" values="0 0;0 0;-2.5 -1;0 0;0 0;2.5 -1;0 0;0 0" keyTimes="0;.48;.53;.6;.68;.72;.78;1" dur="'+FB.T+'s" repeatCount="indefinite"/></g>'+'</g><rect x="'+(sx-sw/2-8)+'" y="'+(sy-sh-8)+'" width="'+(sw+16)+'" height="'+(sh+12)+'" fill="transparent"/></g></svg>'}}catch(e){}
  /* стадион построен — два футболиста пасуют мяч */
  try{if(cdone('stad')){var A=QI.aina,P=fbPts(A),F=P.F,Fg=P.Fg,G=P.G;
    var vals=[Fg,Fg,F,[ (F[0]+G[0])/2,Math.min(F[1],G[1])-16],G,G,[(G[0]+Fg[0])/2,Fg[1]-10],Fg,Fg].map(function(p){return f1(p[0]-Fg[0])+' '+f1(p[1]-Fg[1])}).join(';');
    var x0=Math.min(F[0],Fg[0])-16,y0=Math.min(F[1],G[1])-40,x1=G[0]+16,y1=Fg[1]+12;
    h+='<svg class="spr" style="left:'+x0+'px;top:'+y0+'px;width:'+(x1-x0)+'px;height:'+(y1-y0)+'px;z-index:'+(Fg[1]+120)+'" viewBox="'+x0+' '+y0+' '+(x1-x0)+' '+(y1-y0)+'"><g>'+ballSVG(Fg[0],Fg[1]-4)+'<animateTransform attributeName="transform" type="translate" values="'+vals+'" keyTimes="0;.28;.3;.41;.52;.7;.81;.92;1" dur="'+FB.T+'s" repeatCount="indefinite"/></g></svg>'}}catch(e){}
  if(typeof decoSprites==='function')try{h+=decoSprites()}catch(e){}
  if(typeof monSprite==='function')try{var ms=monSprite(),K=.55;if(ms)h+=ms.replace(/left:[^;]+;top:[^;]+;width:180px;height:220px/,'left:'+f1(MONX-90*K)+'px;top:'+f1(MONY+20-220*K)+'px;width:'+f1(180*K)+'px;height:'+f1(220*K)+'px')}catch(e){}
  /* туман над закрытыми кварталами */
  /* v219: над закрытыми кварталами верхнего ряда — туман и на горах с ёлками */
  try{var ytop=Math.min.apply(0,QS.map(function(qq){return QI[qq[0]].y})),ph=(typeof PH==='number'?PH:600);
    QS.forEach(function(qq){var q=QI[qq[0]];if(q.y!==ytop||qOpen(q.id))return;
      h+='<div class="qfog qsky" style="left:'+(q.x+20)+'px;top:'+(-ph-40)+'px;width:'+(Q-40)+'px;height:'+(ph+q.y+80)+'px"><i></i><i></i><i></i><i></i><i></i></div>'})}catch(e){}
  QS.forEach(function(qq){var q=QI[qq[0]];if(qOpen(q.id))return;
    h+='<div class="qfog" style="left:'+(q.x+20)+'px;top:'+(q.y+20)+'px;width:'+(Q-40)+'px;height:'+(Q-40)+'px"><i></i><i></i><i></i><i></i><i></i><b>'+QEM[q.id]+'</b><span>'+QNM[q.id]+'</span><small>🔒 Тема '+q.th+'</small></div>'});
  return h};
/* туман — облачная пелена */
var css=document.createElement('style');
css.textContent='.qfog{position:absolute;z-index:3900;pointer-events:none;border-radius:60px;background:rgba(244,248,251,.86);box-shadow:0 0 60px 40px rgba(244,248,251,.86);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-family:Rubik,sans-serif;color:#6b8193;overflow:visible}'+
 '.qfog i{position:absolute;width:300px;height:190px;border-radius:50%;background:radial-gradient(circle at 50% 45%,#fff 0 45%,rgba(255,255,255,.85) 58%,rgba(255,255,255,0) 72%)}'+
 '.qfog i:nth-child(1){left:-40px;top:-30px}.qfog i:nth-child(2){right:-40px;top:40px}.qfog i:nth-child(3){left:60px;bottom:-30px}.qfog i:nth-child(4){right:80px;bottom:60px}.qfog i:nth-child(5){left:250px;top:250px;width:340px}'+
 '.qfog b{position:relative;font-size:96px;opacity:.55;filter:grayscale(.5)}.qfog span{position:relative;font-size:46px;font-weight:800}.qfog small{position:relative;font-size:34px;font-weight:700;opacity:.8}'+
 '.cityscr:has(#cintro) .czone2{display:none!important}'+  /* v218: на заставке и знакомстве с Айной «Кварталы» не показываем */
  '.czone2{position:absolute;right:10px;top:64px;z-index:30;border:0;border-radius:14px;padding:8px 12px;background:#fff;box-shadow:0 3px 0 rgba(0,0,0,.15);font:800 14px Rubik,sans-serif;color:#14222c}'+
 '.qmap{position:absolute;inset:0;z-index:60;background:rgba(20,34,44,.45);display:flex;align-items:center;justify-content:center}.qmap .qm{background:#fffaf0;border-radius:22px;padding:14px;width:min(360px,92vw);box-shadow:0 8px 30px rgba(0,0,0,.25)}'+
 '.qmap h3{margin:0 0 10px;font:800 18px Rubik,sans-serif;text-align:center;color:#14222c}.qmap .qg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.qmap .qg .rv{grid-column:1/-1;height:8px;border-radius:4px;background:#5fc3db}.qmap .qg .rl{grid-column:1/-1;height:6px;border-radius:3px;background:repeating-linear-gradient(90deg,#7a5a3a 0 4px,#bdb39b 4px 10px)}'+
 '.qmap .qg button{border:0;border-radius:12px;padding:8px 2px;background:#e9f5dc;font:700 11px/1.2 Rubik,sans-serif;color:#14222c;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:64px}.qmap .qg button b{font-size:22px}.qmap .qg button.off{background:#eceff1;color:#90a0ab}.qmap .qg button.off b{filter:grayscale(1);opacity:.5}.qmap .qg button.qcur{outline:3px solid #ff8a3d}'+
 '.qmap .qx{display:block;margin:12px auto 0;border:0;border-radius:12px;padding:8px 18px;background:#14222c;color:#fff;font:800 14px Rubik,sans-serif}';
document.head.appendChild(css);

/* ---------- кто где, видимость, камера ---------- */
objRect=function(t){if(t.box)return t.box;var b=OBOX[t.b]||[60,60,60,40];return {x1:t.x-b[0],x2:t.x+b[1],y1:t.y-b[2],y2:t.y+b[3]}};
/* большие постройки-декор тоже не даём Айне загораживать */
var DECB=[];GL.forEach(function(L){var q=QI[L.id];if(!q)return;L.items.forEach(function(it){if(it.t||PERS[it.n]||it.w<90)return;var h=hgt(it.n,it.w);DECB.push({x1:q.x+it.x-it.w*.42,x2:q.x+it.x+it.w*.42,y1:q.y+it.b-Math.min(h*.5,120),y2:q.y+it.b+4})})});
/* дороги, по которым Айна не ходит: река и рельсы */
ROADS=[{x1:0,x2:CW,y1:RIVY0+20,y2:RIVY1-20},{x1:0,x2:CW,y1:QY(2)+4,y2:QY(2)+O-4}];
function hitB(a,b){return a.x1<b.x2&&a.x2>b.x1&&a.y1<b.y2&&a.y2>b.y1}
spotOK=function(x,y){var me={x1:x-22,x2:x+22,y1:y-62,y2:y};if(x<MG+30||x>CW-MG-30||y<MG+90||y>CH-MG-20)return false;
  if(ROADS.some(function(r){return hitB(me,r)}))return false;if(CTASK.some(function(t){return hitB(me,objRect(t))}))return false;if(DECB.some(function(r){return hitB(me,r)}))return false;
  return qOpenAt(x,y-30)};
spotFree=function(x,y){var me={x1:x-22,x2:x+22,y1:y-62,y2:y};if(x<MG+30||x>CW-MG-30||y<MG+90||y>CH-MG-20)return false;
  if(ROADS.some(function(r){return hitB(me,r)}))return false;return !CTASK.some(function(t){return hitB(me,objRect(t))})};
cvisible=function(x,y,pad){return qOpenAt(x,y)};
crevealPts=function(){var p=[];QS.forEach(function(qq){var q=QI[qq[0]];p.push({x:q.x+Q/2,y:q.y+Q/2,r:Q/2})});return p};
var PH=380;
function pano(){var w=document.getElementById('cworld');if(!w)return;var d=document.getElementById('cpano');
  if(!d){d=document.createElement('div');d.id='cpano';w.insertBefore(d,w.firstChild)}
  /* v216: горы назначаем один раз (раньше — при каждом сдвиге камеры, и на телефоне небо мигало) */
  var cs='position:absolute;left:0;top:-'+PH+'px;width:'+CW+'px;height:'+(PH+4)+'px;background:url('+AP+'panorama_strip.webp) 0 0/auto 100% repeat-x;pointer-events:none;z-index:0';
  if(d.__cs!==cs){d.style.cssText=cs;d.__cs=cs}}
camApply=function(){var w=document.getElementById('cworld'),v=document.getElementById('cview');if(!w||!v)return;pano();
  var vw=v.clientWidth,vh=v.clientHeight,Z=CAM.z||1;
  /* v222: камера — только в пределах открытых кварталов (во время подлёта границ нет) */
  if(!window.__flyFree){var B=openBounds(),bw=B.x1-B.x0,bh=B.y1-B.y0,zmin=Math.min(1.2,Math.max(vw/bw,(vh-60)/bh));
    if(Z<zmin){var cx=(vw/2-CAM.x)/Z,cy=(vh/2-CAM.y)/Z;Z=CAM.z=zmin;CAM.x=vw/2-cx*Z;CAM.y=vh/2-cy*Z}
    var lo=-(B.x1*Z-vw),hi=-B.x0*Z;if(lo>hi){var m=(lo+hi)/2;lo=hi=m}CAM.x=Math.max(lo,Math.min(hi,CAM.x));
    var PB=60;try{var cb=document.querySelector('.cityscr .cbot');if(cb&&cb.offsetParent){var rr=cb.getBoundingClientRect();PB=Math.max(60,innerHeight-rr.top+20)}}catch(_){}lo=-(B.y1*Z-vh)-PB;hi=-B.y0*Z;if(lo>hi){m=(lo+hi)/2;lo=hi=m}CAM.y=Math.max(lo,Math.min(hi,CAM.y))}
  w.style.transformOrigin='0 0';w.style.transform='translate('+CAM.x+'px,'+CAM.y+'px) scale('+Z+')';
  try{var qc=qAt((vw/2-CAM.x)/Z,(vh/2-CAM.y)/Z);if(qc&&qc!==camApply.q){camApply.q=qc;var n=document.querySelector('.cname');if(n)n.textContent=(st.city_name||'Мой город')+' · '+QNM[qc]}}catch(e){}};
cityRender=function(){var w=document.getElementById('cworld');if(!w)return;
  w.querySelector('.csvg').innerHTML=groundSVG();var sp=document.getElementById('csprites');if(sp)sp.innerHTML=spritesHTML();try{calmAnims()}catch(e){}
  w.querySelector('.cbubs').innerHTML=bubblesHTML();fixBubs();cityHud();try{tutApply()}catch(e){}try{pinCount()}catch(e){}pano();
  try{var b=document.querySelector('.cbot.nb');if(b){var s=b.querySelector('.nbi[data-a=shop] small');if(s)s.textContent='🪙 '+st.coins}}catch(e){}};
/* пузырь «⚡ задание» — над картинкой постройки */
function fixBubs(){document.querySelectorAll('.cbubs [data-v]').forEach(function(el){var t=tFind(el.dataset.v);if(!t||t.top==null)return;el.style.left=t.x+'px';el.style.top=Math.round(t.top+(t.road?6:16))+'px'})}
window.gridFixBubs=fixBubs;


/* стройка: два строителя-картинки (каска, жилет, молоток), пыль, леса, стук */
buildShow=function(t){var w=document.getElementById('cworld');if(!w)return null;var d=document.createElement('div');d.className='cbuild';d.style.left=t.x+'px';d.style.top=(t.y+6)+'px';
  var bimg=function(x,f,dl){var h=72,w=h*275/340,x0=x-w*.655,ex=f1(x0+w*.484),ey=f1(-h+h*.463),im=function(n){return '<image href="'+AP+n+'.webp" x="'+f1(x0)+'" y="'+(-h)+'" width="'+f1(w)+'" height="'+h+'"/>'};
    return '<g'+(f?' transform="matrix(-1 0 0 1 '+f1(2*x)+' 0)"':'')+'>'+im('builder_base')+'<g>'+im('builder_arm')+'<animateTransform attributeName="transform" type="rotate" values="0 '+ex+' '+ey+';-40 '+ex+' '+ey+';0 '+ex+' '+ey+'" keyTimes="0;.3;1" dur=".56s" begin="'+dl+'s" repeatCount="indefinite"/></g></g>'};
  var puffs='';[[-40,-8,18],[38,-6,17],[-18,-30,20],[22,-34,19],[0,-12,22],[-50,-40,14],[50,-42,14],[0,-58,16]].forEach(function(p,i){puffs+='<circle class="pf" cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'" fill="#f3e9d6" style="animation-delay:'+(i*.15)+'s"/>'});
  var sc='<g class="sc" stroke="#b07a43" stroke-width="3" fill="none" stroke-linecap="round"><path d="M-30 -4 V-80 M30 -4 V-80 M-34 -80 H34 M-30 -28 H30 M-30 -54 H30 M-30 -4 L30 -54 M-30 -54 L30 -80"/></g>';
  d.innerHTML='<svg viewBox="-95 -140 190 160">'+sc+puffs+'<g class="bl">'+bimg(-60,1,0)+'</g><g class="br">'+bimg(60,0,.28)+'</g></svg>';w.appendChild(d);
  var n=0,iv=setInterval(function(){n++;if(n>2)tone(n%2?190:240,.05,0,'square',.025)},280);
  return {done:function(){clearInterval(iv);d.classList.add('bye');setTimeout(function(){d.remove()},1400)},kill:function(){clearInterval(iv);d.remove()}}};

/* ---------- районы: где Айна, перелёты, прилёты ---------- */
function qOfAina(){var c=cst();return qAt(c.ax||0,c.ay||0)||'aina'}
function goQ(id){var c=cst(),q=QI[id];if(!q)return;var s=freeSpot(q.x+Q/2,q.y+Q/2+120);c.ax=s.x;c.ay=s.y;save()}
window.goQ=goQ;
centrGo=function(){goQ('aina')};yarmGo=function(){goQ('yarmarka')};zooGo=function(){goQ('zoo')};bazGo=function(){goQ('bazar')};parkGo=function(){goQ('sayabaq')};
schoolGo=function(){goQ('mektep')};shopGo=function(){goQ('stadion')};homeGo=function(){goQ('uyler')};vokGo=function(){goQ('vokzal')};
inYarm=function(){return qOfAina()==='yarmarka'};inZoo=function(){return qOfAina()==='zoo'};inBaz=function(){return qOfAina()==='bazar'};inPark=function(){return qOfAina()==='sayabaq'};
inSchool=function(){var q=qOfAina();return q==='mektep'||q==='kitaphana'};inShop=function(){return qOfAina()==='stadion'};inHome=function(){return qOfAina()==='uyler'};
inVok=function(){var q=qOfAina();return q==='vokzal'||q==='poshta'||q==='avtobeket'};try{inDay=function(){return false}}catch(e){}
zoneName=function(){return QNM[qOfAina()]};
nbZone=function(){var z=QZ[qOfAina()]||QZ.aina;return z};
nbZonesCount=function(){return QS.filter(function(q){return qOpen(q[0])}).length};
function flyTo(id){var c=cst(),a=document.getElementById('caina');goQ(id);c=cst();if(a){a.style.left=c.ax+'px';a.style.top=c.ay+'px';a.style.zIndex=Math.round(c.ay)}camTo(c.ax,c.ay-60,900);
  var n=document.querySelector('.cname');if(n)n.textContent=(st.city_name||'Мой город')+' · '+QNM[id];var zb=document.querySelector('.czone2');if(zb)zb.innerHTML=QEM[id]+' Кварталы';try{nbProgRefresh()}catch(e){}}
function qMap(){var scr=document.querySelector('.cityscr');if(!scr)return;var cur=qOfAina(),o=document.createElement('div');o.className='qmap';
  var row=function(r){return QS.filter(function(q){return q[2]===r}).sort(function(a,b){return a[1]-b[1]}).map(function(q){var on=qOpen(q[0]);return '<button class="'+(on?'':'off')+(q[0]===cur?' qcur':'')+'" data-q="'+q[0]+'"><b>'+QEM[q[0]]+'</b>'+QNM[q[0]]+(on?'':'<br>🔒 Тема '+q[3])+'</button>'}).join('')};
  o.innerHTML='<div class="qm"><h3>🗺 Город</h3><div class="qg">'+row(0)+'<div class="rv"></div>'+row(1)+'<div class="rl"></div>'+row(2)+'</div><button class="qx">Закрыть</button></div>';
  o.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest('button');if(!b){if(e.target===o)o.remove();return}if(b.classList.contains('qx')){o.remove();return}
    var id=b.dataset.q;if(!qOpen(id)){sNo();try{ainaSay('Этот квартал ещё в облаке ☁️ Он откроется с Темой '+QI[id].th+' 📚',3000)}catch(_){}o.remove();return}sTap();o.remove();flyTo(id)});
  scr.appendChild(o)}
window.qMap=qMap;
yZoneBtn=function(){var scr=document.querySelector('.cityscr');if(!scr)return;var old=scr.querySelectorAll('.czone,.czone2');old.forEach(function(e){e.remove()});
  var b=document.createElement('button');b.className='czone2';b.type='button';b.innerHTML=QEM[qOfAina()]+' Кварталы';
  b.addEventListener('click',function(e){e.stopPropagation();if(CBUSY)return;sTap();qMap()});scr.appendChild(b);
  var n=document.querySelector('.cname');if(n)n.textContent=(st.city_name||'Мой город')+' · '+zoneName()};
nbZones=function(){qMap()};
/* прилёт в новый квартал: облака над ним расходятся */
function qArrive(id,g,o){var w=document.getElementById('cworld');if(!w)return;CBUSY=true;YARRIVING=1;var q=QI[id];
  var cov=document.createElement('div');cov.className='ycov';var h='';for(var i=0;i<4;i++)for(var j=0;j<4;j++){var px=q.x+110+i*205,py=q.y+120+j*195;h+='<i class="'+(i<2?'l':'r')+'" style="left:'+(px-120)+'px;top:'+(py-90)+'px;animation-delay:'+((i+j)%5)*.05+'s"></i>'}
  cov.innerHTML=h;w.appendChild(cov);if(o.pre){o.pre();var c0=cst(),a0=document.getElementById('caina');if(a0){a0.style.left=c0.ax+'px';a0.style.top=c0.ay+'px';a0.style.zIndex=Math.round(c0.ay)}camTo(c0.ax,c0.ay-60,600)}
  var bb=w.querySelector('.cbubs');if(bb){bb.style.transition='opacity .6s';bb.style.opacity=0}
  setTimeout(function(){ainaMood('wow');ainaSay(o.s1,2900)},500);
  setTimeout(function(){camTo(q.x+Q/2,q.y+Q/2,1900)},2500);
  setTimeout(function(){sWhoosh();cov.classList.add('part');setTimeout(function(){var bb=w.querySelector('.cbubs');if(bb)bb.style.opacity=1},1200);setTimeout(function(){cov.remove()},1500)},4500);
  setTimeout(function(){goQ(id);var c=cst(),a=document.getElementById('caina');if(a){a.style.left=c.ax+'px';a.style.top=c.ay+'px';a.style.zIndex=Math.round(c.ay)}
    sWinBig();try{yBalloons(w)}catch(e){}fxBurst(q.x+Q/2,q.y+Q/2,18,'🎉');fxBurst(c.ax,c.ay-30,10,'✨');if(g)fxText(c.ax,c.ay-90,'+'+g+' ⚡');yZoneBtn();try{nbProgRefresh()}catch(e){}},5100);
  setTimeout(function(){ainaMood('laugh');ainaSay(o.s2,7000)},6000);
  setTimeout(function(){CBUSY=false;YARRIVING=0;try{nextTarget()}catch(e){}try{if(o.ch!=null&&CHTXT[o.ch])chapterCard(o.ch)}catch(e){}},9200)}
window.qArrive=qArrive;
yarmArrive=function(g){qArrive('yarmarka',g,{s1:'Ой! Смотри, рядом с моим домом что-то есть… 👀',s2:'<b>Жәрмеңке</b> — ярмарка! 🎪 Её засыпало облаком. Расчистим? Жми на задания ⚡',ch:1})};
parkArrive=function(g){qArrive('sayabaq',g,{pre:yarmGo,s1:'Ой! Слышишь? Справа от ярмарки кто-то кричит: «Жүр! Тез!» 🏃👀',s2:'<b>Саябақ</b> — парк! 🌳 Облако его заморозило: все замерли, как статуи. Расчистим? Жми на задания ⚡',ch:4})};
homeArrive=function(g){qArrive('uyler',g,{pre:parkGo,s1:'Слышишь? 🏠 Справа от парка кто-то спорит: «Это моё!» — «Нет, моё!» Облако перепутало все вещи… 🤔',s2:'<b>Үйлер</b> — улица домов! 🏠 Облако перепутало, где чьё. Вернём деталь «ЧЕЙ?» — жми на задания ⚡',ch:7})};
schoolArrive=function(g){qArrive('mektep',g,{pre:homeGo,s1:'Слышишь? 🔔 За речкой звенит школьный звонок! Но все стоят и не знают, куда идти… 🤔',s2:'<b>Мектеп</b> — школа! 🏫 Облако стёрло стрелки: никто не знает, куда идти. Расчистим? Жми на задания ⚡',ch:5})};
stadArrive=function(g){qArrive('stadion',g,{pre:schoolGo,s1:'Слышишь? ⚽ Недалеко от школы кто-то кричит: «Гол!» Но все потерялись и не могут вернуться домой… 🤔',s2:'<b>Стадион</b> и магазины! ⚽🛒 Облако спрятало стрелку «откуда» — никто не может вернуться домой. Расчистим? Жми на задания ⚡',ch:6})};
vokArrive=function(g){qArrive('vokzal',g,{pre:shopGo,s1:'🚂 Слышишь? Ту-тууу! Это вокзал. Только поезд стоит: облако стёрло сцепки между вагонами. И между словами тоже!',s2:'<b>Вокзал</b>! 🚂 Чемоданы без хозяев, никто не знает, чьё что… Поможешь сцепить? Жми на задания ⚡',ch:8})};
zooArrive=function(g){qArrive('zoo',g,{pre:function(){goQ('avtobeket')},s1:'Ой! Слышишь? Кто-то рычит за железной дорогой… 🦁👀',s2:'<b>Хайуанаттар бағы</b> — зоопарк! 🦁 Облако его засыпало, и все звери спрятались. Расчистим? Жми на задания ⚡',ch:2})};
bazArrive=function(g){qArrive('bazar',g,{pre:zooGo,s1:'Ой! Слышишь? Рядом с зоопарком кто-то кричит: «Алма! Нан!» 🍎👀',s2:'<b>Базар</b>! 🍎 Облако его засыпало, и продавцы забыли все числа. Расчистим? Жми на задания ⚡',ch:3})};
/* новые кварталы без своего прилёта раньше: Кітапхана, Пошта, Автобекет */
var NEWQ=[['kitaphana','garr','Слышишь? 📚 Рядом со школой кто-то шепчет: «Тише, тут читают…» Облако закрыло библиотеку!','<b>Кітапхана</b> — библиотека! 📚 Здесь учимся говорить «где»: үйде, мектепте. Жми на задания ⚡',schoolGo],
 ['poshta','tarr','Слышишь? ✉️ За рельсами кто-то ищет посылку: «Что? Кого?» Облако спрятало почту!','<b>Пошта</b> — почта! ✉️ Здесь учимся говорить «что? кого?». Жми на задания ⚡',vokGo],
 ['avtobeket','xarr','Слышишь? 🚌 Рядом с почтой гудит автобус: «С кем едешь?» Облако закрыло автовокзал!','<b>Автобекет</b> — автовокзал! 🚌 Здесь учимся говорить «с кем? чем?». Жми на задания ⚡',function(){goQ('poshta')}]];
(function(){var _sc=showCity;showCity=function(o){o=o||{};var c=cst();
  for(var i=0;i<NEWQ.length;i++){var n=NEWQ[i];if(qOpen(n[0])&&!c[n[1]]&&!window.NOARRIVE&&!arrivalPending()){c[n[1]]=1;save();var g=o.gain;_sc({});if(document.querySelector('.cityscr'))qArrive(n[0],g,{pre:n[4],s1:n[2],s2:n[3]});return}}
  _sc(o);try{yZoneBtn()}catch(e){}}})();
/* первый вход в новый тест: Айна стоит в своём квартале */
(function(){try{var c=cst();if(!qAt(c.ax||0,c.ay||0)||!qOpen(qAt(c.ax,c.ay))){c.ax=QI.aina.x+520;c.ay=QI.aina.y+640}}catch(e){}})();
ainaFix=function(c){var x=c.ax,y=c.ay;if(!x||!qAt(x,y)||!qOpen(qAt(x,y))){x=QI.aina.x+520;y=QI.aina.y+640}if(!spotOK(x,y)){var s=freeSpot(x,y);x=s.x;y=s.y}c.ax=x;c.ay=y};
/* ===================== v220: постепенное открытие внутри открытых кварталов =====================
   Как в старой игре: открыт круг вокруг домика Айны, каждая готовая постройка открывает круг вокруг себя.
   Один слой-холст тумана с «дырками» (не тысячи облаков). Пузыри заданий (z 5000) — поверх тумана.
   Жители в тумане скрыты и не нажимаются. Закрытые кварталы — как раньше (свой туман с названием). */
var RV_R=300,RV_S=.4;
function rvPts(){var p=[];try{var h=tFind('house');if(h){var r=objRect(h);p.push({x:(r.x1+r.x2)/2,y:(r.y1+r.y2)/2-20,r:175})}
  CTASK.forEach(function(t){if(!cdone(t.id))return;var r=objRect(t);p.push({x:(r.x1+r.x2)/2,y:(r.y1+r.y2)/2,r:Math.max(200,Math.min(300,Math.max(r.x2-r.x1,r.y2-r.y1)*.75))})})}catch(e){}/* v241: окно у цели с пальцем, если она под облаками */
  try{var TG=pickT();if(TG){var rT=objRect(TG);p.push({x:(rT.x1+rT.x2)/2,y:(rT.y1+rT.y2)/2,r:150})}}catch(e){}
  /* v240: в новом квартале, где ещё ничего не построено, открыт круг у первой постройки */
  try{QS.forEach(function(qq){var q=QI[qq[0]];if(!qOpen(q.id)||q.id==='aina'||qFull(q))return;var any=false,first=null;
    CTASK.forEach(function(t){var r=objRect(t),cx=(r.x1+r.x2)/2,cy=(r.y1+r.y2)/2;if(qAt(cx,cy)!==q.id)return;if(cdone(t.id))any=true;
      if(cavail(t)&&(!first||(t.cl||0)<(first.cl||0)))first=t});
    if(!any&&first){var r=objRect(first);p.push({x:(r.x1+r.x2)/2,y:(r.y1+r.y2)/2,r:230})}})}catch(e){}
  return p}
/* v241: одна цель — палец 👇 над объектом, который чинить следующим; подписи-облачки убраны */
function pickT(){try{var c=cst(),ax=c.ax||440,ay=c.ay||565,L=CTASK.filter(function(t){if(!cavail(t)||cdone(t.id)||!qOpenAt(t.x,t.y))return false;try{if(!tOpen(t))return false;if((c.tut||9)<4&&t.id!=='house'&&t.id!=='trash'&&!(DN().length>0))return false;if(c.tut===1&&t.id!=='house')return false}catch(e){}var b=document.querySelector('.cbubs .cbub[data-v="'+t.id+'"]');return !(b&&b.classList.contains('lock'))});
  L.sort(function(a,b){var ea=st.energy>=a.cost?0:1,eb=st.energy>=b.cost?0:1;return ea-eb||(a.cl||0)-(b.cl||0)||Math.hypot(a.x-ax,a.y-ay)-Math.hypot(b.x-ax,b.y-ay)});return L[0]||null}catch(e){return null}}
window.__pickT=pickT;window.__inCloud=function(x,y){try{if(!qOpenAt(x,y))return true;var id=qAt(x,y),q=id&&QI[id];if(q&&qFull(q))return false;return !rvIn(x,y,rvPts())}catch(e){return false}};window.__objRect=function(t){try{return objRect(t)}catch(e){return null}};try{window.__reveal=function(){try{reveal()}catch(e){}}}catch(e){}
function rvIn(x,y,P){for(var i=0;i<P.length;i++){if(Math.hypot(P[i].x-x,P[i].y-y)<P[i].r*.8)return true}return false}
function reveal(){var sp=document.getElementById('csprites');if(!sp)return;var P=rvPts();
  var OY=(typeof PH==='number'?PH:380)+420,c=document.createElement('canvas'),W=CW,H=CH+OY;c.className='rvfog';c.width=Math.round(W*RV_S);c.height=Math.round(H*RV_S);
  c.style.cssText='position:absolute;left:0;top:'+(-OY)+'px;width:'+W+'px;height:'+H+'px;z-index:3800;pointer-events:none';
  var x=c.getContext('2d');x.scale(RV_S,RV_S);x.translate(0,OY);/* v221: холст начинается выше карты — чтобы закрывать горы */
  /* v221: пушистые облака как у закрытых кварталов; квартал построен целиком — облаков нет, и небо над ним открыто */
  var ytop=Math.min.apply(0,QS.map(function(qq){return QI[qq[0]].y})),ph=(typeof PH==='number'?PH:380);
  /* v222: всё закрытое — сплошное белое; открытые кварталы вырезаны с мягким краем */
  /* v238: мультяшные облака (эскиз Ерлана ref/clouds_sketch.jpg): белые клубы с чётким синим контуром, тень снизу, дуги внутри.
     Горы открыты всегда. Облака: закрытые кварталы + недостроенный квартал вне окон вокруг домика Айны и готовых построек. */
  var OPEN=QS.map(function(qq){return QI[qq[0]]}).filter(function(q){return qOpen(q.id)});
  var FOGQ=OPEN.filter(function(q){return !qFull(q)});
  var inQ=function(q,px,py){return px>=q.x-40&&px<=q.x+Q+40&&py>=q.y-40&&py<=q.y+Q+40};
  var clear=function(px,py){if(py<ytop-30)return true;
    for(var i=0;i<OPEN.length;i++){var q=OPEN[i];if(!inQ(q,px,py))continue;
      if(FOGQ.indexOf(q)<0)return true;
      for(var j=0;j<P.length;j++)if(Math.hypot(P[j].x-px,P[j].y-py)<P[j].r)return true}
    return false};
  /* v239: только домик Айны открыт (круг меньше), остальное в облаках; край окна — ровный венок облачных клубов */
  var hard=function(px,py){if(py<ytop-30){for(var i=0;i<OPEN.length;i++){var q=OPEN[i];if(q.y===ytop&&FOGQ.indexOf(q)<0&&px>=q.x-40&&px<=q.x+Q+40)return true}return false}for(var i=0;i<OPEN.length;i++){var q=OPEN[i];if(inQ(q,px,py)&&FOGQ.indexOf(q)<0)return true}return false};
  var holeD=function(px,py){var m=1e9;for(var j=0;j<P.length;j++){var d=Math.hypot(P[j].x-px,P[j].y-py)-P[j].r;if(d<m)m=d}return m};
  var C=[],k=0,SP=112;
  for(var yy=-ph-90;yy<CH+160;yy+=SP*.82){var row=Math.round((yy+ph)/SP);for(var xx=-120;xx<CW+160;xx+=SP){k++;
    var cx=xx+((k*37)%41)-20+(row%2?SP/2:0),cy=yy+((k*53)%37)-18,r=82+((k*29)%50),ok=!hard(cx,cy)&&holeD(cx,cy)>r*.55;
    if(ok)for(var a2=0;a2<8&&ok;a2++){var an=a2*Math.PI/4;if(hard(cx+Math.cos(an)*r*.4,cy+Math.sin(an)*r*.4))ok=false}
    if(ok)C.push([cx,cy,r])}}
  P.forEach(function(p,pi){var n=Math.max(8,Math.ceil(2*Math.PI*(p.r+50)/88));for(var i=0;i<n;i++){var an=i*2*Math.PI/n+pi*.3,r=72+((i*31+pi*7)%34),d=p.r+r*.62,
    cx=p.x+Math.cos(an)*d,cy=p.y+Math.sin(an)*d;if(!hard(cx,cy)&&holeD(cx,cy)>r*.5)C.push([cx,cy,r])}});
  C.sort(function(a,b){return a[1]-b[1]});
  x.fillStyle='#6082ac';C.forEach(function(p){x.beginPath();x.arc(p[0],p[1],p[2]+8,0,7);x.fill()});
  x.fillStyle='#cddef2';C.forEach(function(p){x.beginPath();x.arc(p[0],p[1],p[2],0,7);x.fill()});
  x.fillStyle='#fbfdff';C.forEach(function(p){x.beginPath();x.arc(p[0],p[1]-p[2]*.12,p[2]*.86,0,7);x.fill()});
  x.strokeStyle='#dbe6f3';x.lineWidth=5;x.lineCap='round';C.forEach(function(p,i){if(p[2]>118&&i%2){x.beginPath();x.arc(p[0],p[1]-p[2]*.05,p[2]*.62,.35,2.8);x.stroke()}});
  var old=sp.querySelector('.rvfog');if(old)old.remove();sp.appendChild(c);
  /* жители в тумане — не видны и не нажимаются */
  [].forEach.call(sp.querySelectorAll('svg.res'),function(e){var L=parseFloat(e.style.left),T=parseFloat(e.style.top),w=parseFloat(e.style.width),hh=parseFloat(e.style.height),cx=L+w/2,cy=T+hh*.75;
    var qq=qAt(cx,cy),inF=qq&&FOGQ.some(function(q){return q.id===qq})&&!rvIn(cx,cy,P);e.style.visibility=(qOpenAt(cx,cy)&&!inF)?'':'hidden'})}
var cr1=cityRender;cityRender=function(){var r=cr1.apply(this,arguments);try{reveal()}catch(e){console.log('reveal',e)}try{window.__near&&__near()}catch(e){}return r};
/* ===================== v222: открытое — рамка камеры; закрытое — сплошное белое; подлёт сквозь облака ===================== */
function qFull(q){var all=true;CTASK.forEach(function(t){if(!all)return;var r=objRect(t),cx=(r.x1+r.x2)/2,cy=(r.y1+r.y2)/2;if(qAt(cx,cy)===q.id&&!cdone(t.id))all=false});return all}
/* v225: рамка камеры — ровно открытые кварталы; небо — только над построенным целиком кварталом верхнего ряда */
function openBounds(){var ytop=Math.min.apply(0,QS.map(function(qq){return QI[qq[0]].y})),x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,ph=(typeof PH==='number'?PH:380);
  QS.forEach(function(qq){var q=QI[qq[0]];if(!qOpen(q.id))return;x0=Math.min(x0,q.x+10);x1=Math.max(x1,q.x+Q-10);y0=Math.min(y0,q.y===ytop?-ph+6:q.y-10);y1=Math.max(y1,q.y+Q+10)});
  if(x0>x1){var a=QI.aina;return {x0:a.x-30,x1:a.x+Q+30,y0:-ph,y1:a.y+Q+40}}return {x0:x0,x1:x1,y0:y0,y1:y1}}
(function(){var st=document.createElement('style');st.textContent='.qfog,.qsky{display:none!important}'+
  '.flyin{position:fixed;inset:0;z-index:9000;overflow:hidden;pointer-events:auto;background:linear-gradient(#4fa8e6 0%,#a9dcf6 55%,#e6f5fc 100%)}'+
  '.flyin .fm{position:absolute;left:-10%;right:-10%;top:26%;height:30%;background:url(art/panorama_strip.webp?v=5) 30% 0/auto 100% repeat-x;will-change:transform}'+
  '.flyin .fc{position:absolute;border-radius:50%;background:radial-gradient(circle at 50% 50%,#fff 0 42%,rgba(255,255,255,.92) 58%,rgba(255,255,255,0) 72%);will-change:transform}';
  document.head.appendChild(st)})();
function flyIn(){if(flyIn.done)return;var v=document.getElementById('cview'),scr=document.querySelector('.cityscr');if(!v||!scr)return;flyIn.done=1;
  var first=true;try{first=!st.flySeen;st.flySeen=1;save()}catch(e){}
  var dur=first?2600:1200,c=cst(),tx=c.ax||QI.aina.x+Q/2,ty=(c.ay||QI.aina.y+Q/2)-60,vw=v.clientWidth,vh=v.clientHeight,tz=Math.max(CAM.z||1,.9);
  /* v224: приземляемся на домик Айны, открытый круг — на весь экран */
  try{var hs=tFind('house');if(hs){var hr=objRect(hs);tx=(hr.x1+hr.x2)/2;ty=(hr.y1+hr.y2)/2+40;tz=Math.max(.55,Math.min(1.3,vw/(RV_R*2*.85)))}}catch(_){}
  /* v229: без полёта — камера сразу на домике, облака расходятся и тают (просьба Ерлана) */
  dur=first?2300:1100;CAM.z=tz;CAM.x=vw/2-tx*tz;CAM.y=vh/2-ty*tz;try{camApply()}catch(_){}
  var o=document.createElement('div');o.className='flyin';o.style.background='#f6f9fb';
  var C=[],els=[];for(var r=0;r<4;r++)for(var q=0;q<3;q++)C.push([(q+.5)/3+((r%2)?.08:-.08),(r+.5)/4,1+((r*3+q)%3)*.12]);
  els=C.map(function(p){var d=document.createElement('div');d.className='fc';var sz=vw*.95*p[2];d.style.cssText='width:'+sz+'px;height:'+(sz*.75)+'px;left:'+(p[0]*vw-sz/2)+'px;top:'+(p[1]*vh-sz*.375)+'px';o.appendChild(d);return d});
  document.body.appendChild(o);try{if(!st.pinchSeen)pinchQueue()}catch(_){}var ct=camTo;camTo=function(){};var skip=false;o.addEventListener('pointerdown',function(){skip=true});
  var ease=function(k){return 1-Math.pow(1-k,3)};
  var el=0,ln=null;(function step(n){if(!o.isConnected)document.body.appendChild(o);if(ln!==null)el+=Math.min(40,Math.max(0,n-ln));ln=n;var k=skip?1:Math.min(1,el/dur),e=ease(Math.max(0,(k-.18)/.82));o.style.opacity=k<.12?k/.12:1;CAM.z=tz;CAM.x=vw/2-tx*tz;CAM.y=vh/2-ty*tz;try{camApply()}catch(_){}
    els.forEach(function(d,i){var p=C[i],dx=(p[0]-.5)*vw*1.5*e,dy=(p[1]-.5)*vh*1.3*e;d.style.transform='translate('+dx+'px,'+dy+'px) scale('+(1+.5*e)+')';d.style.opacity=k<.6?1:Math.max(0,1-(k-.6)/.4)});
    o.style.background='rgba(246,249,251,'+(k<.25?1:Math.max(0,1-(k-.25)/.35))+')';
    if(k<1)requestAnimationFrame(step);else{o.remove();camTo=ct;try{camApply()}catch(_){}pinchHint()}})(performance.now())}
/* v224: подсказка про пальцы — один раз, сразу после приземления; слова Айны ждут, пока подсказка не уйдёт */
(function(){var st=document.createElement('style');st.textContent='.pinch{position:fixed;left:0;right:0;margin:0 auto;width:fit-content;max-width:calc(100vw - 32px);bottom:190px;z-index:8000;background:#fff;border-radius:18px;box-shadow:0 6px 24px rgba(20,34,44,.22);padding:12px 18px 12px 14px;display:flex;align-items:center;gap:12px;font:700 15px Rubik,sans-serif;color:#14222c;max-width:92vw;animation:pin .35s ease-out}'+
 '.pinch small{display:block;font-weight:600;font-size:13px;color:#5d7282;margin-top:3px}.pinch .ph{position:relative;width:62px;height:46px;flex:none}.pinch .ph i{position:absolute;top:8px;font-style:normal;font-size:28px;line-height:1}'+
 '.pinch .ph{width:58px;height:58px}.pinch .pe{position:absolute;left:0;top:0;width:58px;height:58px;display:flex;align-items:center;justify-content:center;font-size:36px;line-height:1;animation:pzz 1.6s ease-in-out infinite}.pinch .ar2{position:absolute;left:0;top:0;animation:aro 1.6s ease-in-out infinite}'+'@keyframes pzz{0%,12%{transform:scale(.94)}50%,62%{transform:scale(1.06)}100%{transform:scale(.94)}}.pinch .pe img{position:absolute;left:50%;top:50%;height:58px;width:auto;max-width:none!important;transform:translate(-50%,-50%)}.pinch .pe .h2{animation:ph2 1.6s ease-in-out infinite}.pinch .pe .h1{animation:ph1 1.6s ease-in-out infinite}@keyframes ph2{0%,22%{opacity:0}42%,68%{opacity:1}88%,100%{opacity:0}}@keyframes ph1{0%,22%{opacity:1}42%,68%{opacity:0}88%,100%{opacity:1}}'+'@keyframes fio{0%,12%{transform:rotate(-58deg)}50%,62%{transform:rotate(-30deg)}100%{transform:rotate(-58deg)}}@keyframes tho{0%,12%{transform:rotate(38deg)}50%,62%{transform:rotate(0deg)}100%{transform:rotate(38deg)}}@keyframes aro{0%,30%{opacity:0}50%,62%{opacity:1}80%,100%{opacity:0}}'+
 '@keyframes pl{0%,15%{transform:translate(0,0) rotate(-20deg)}55%,70%{transform:translate(-14px,6px) rotate(-30deg)}100%{transform:translate(0,0) rotate(-20deg)}}'+
 '@keyframes pr{0%,15%{transform:translate(0,0) rotate(20deg)}55%,70%{transform:translate(14px,-6px) rotate(30deg)}100%{transform:translate(0,0) rotate(20deg)}}'+
 '@keyframes pin{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}.pinch>div:last-child{white-space:nowrap;line-height:1.25}';document.head.appendChild(st)})();
var PQ=null,SA=null;
function pinchQueue(){if(PQ)return;PQ=[];SA=ainaSay;ainaSay=function(){PQ?PQ.push(arguments):SA.apply(this,arguments)}}
function pinchRelease(){if(!PQ)return;ainaSay=SA;var q=PQ;PQ=null;q.forEach(function(a){SA.apply(null,a)})}
/* v232: отметка «видел подсказку» — в прогрессе игрока (новый игрок увидит снова) */
function pinchHint(){try{if(st.pinchSeen){pinchRelease();return}st.pinchSeen=1;save()}catch(e){pinchRelease();return}
  var d=document.createElement('div');d.className='pinch';d.innerHTML='<div class="ph"><span class=\"pe\"><img class=\"h1\" src=\"data:image/webp;base64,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\"><img class=\"h2\" src=\"data:image/webp;base64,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\"></span><svg class=\"ar2\" viewBox=\"0 0 64 64\" width=\"58\" height=\"58\"><g fill=\"none\" stroke=\"#2f9be0\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M44 14 l10 -10 M54 4 l0 8 M54 4 l-8 0\"/><path d=\"M20 50 l-10 10 M10 60 l0 -8 M10 60 l8 0\"/></g></svg></div><div>Двумя пальцами —<br>приблизить и отдалить<small>Одним пальцем — двигать карту</small></div>';document.body.appendChild(d);
  pinchQueue();
  var done=false,end=function(){if(done)return;done=true;d.style.transition='opacity .3s';d.style.opacity=0;setTimeout(function(){d.remove()},320);pinchRelease();
    ['touchstart','pointerdown','wheel'].forEach(function(ev){document.removeEventListener(ev,end,true)})};
  setTimeout(function(){['touchstart','pointerdown','wheel'].forEach(function(ev){document.addEventListener(ev,end,true)})},400);setTimeout(end,6000)}
/* v227: молоточек при нехватке энергии — сразу в следующий урок (энергию даёт урок) */
(function(){var _n=nextTarget;nextTarget=function(){try{var can=CTASK.some(function(t){return cavail(t)&&qOpenAt(t.x,t.y)&&st.energy>=t.cost});
  if(!can){var go=[].filter.call(document.querySelectorAll('.cityscr [data-a="go"], .cityscr [data-a="boss"]'),function(e){return e.offsetParent})[0];
    if(go){ainaSay('⚡ Энергия кончилась — урок её даст! ▶',2200);setTimeout(function(){try{go.click()}catch(_){}},900);return}
    ainaSay('⚡ Энергия кончилась. Все уроки пройдены — повтори любой урок, и будет энергия 📚',5000);return}}catch(e){}
  /* v237: молоточек сам едет к ближайшей доступной постройке и строит её */
  try{var T=window.__pickT&&window.__pickT();if(T){camTo(T.x,T.y,600);setTimeout(function(){if(window.__tgtGo)window.__tgtGo()},750);return}}catch(e){}
  return _n.apply(this,arguments)}})();
/* облака наплывают прямо по «Полетели!» */
document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-a="iend"]');if(b&&!flyIn.done)setTimeout(flyIn,0)},true);
/* подлёт — когда закрылась заставка/знакомство (один раз за запуск) */
(function(){var seen=false;new MutationObserver(function(){var ci=document.getElementById('cintro');if(ci){seen=true;return}if(seen&&!flyIn.done&&document.getElementById('cview'))flyIn()}).observe(document.body,{childList:true,subtree:true})})();
window.__flyIn=function(){flyIn.done=0;flyIn()};
/* v223: значки 💬 пульсируют только у жителей рядом с Айной (остальные стоят — меньше нагрузки) */
window.__ob=openBounds;
(function(){var st=document.createElement('style');st.textContent='svg.res.rfar .rnew,svg.res.rfar .rnew *{animation:none!important}';document.head.appendChild(st);
  function near(){try{var c=cst(),ax=c.ax,ay=c.ay;[].forEach.call(document.querySelectorAll('#csprites svg.res'),function(e){var L=parseFloat(e.style.left)+parseFloat(e.style.width)/2,T=parseFloat(e.style.top)+parseFloat(e.style.height);e.classList.toggle('rfar',Math.hypot(L-ax,T-ay)>450)})}catch(_){}}
  window.__near=near;setInterval(near,2000)})();window.__flyDone=function(){return !!flyIn.done};
/* возвращающийся игрок: заставки нет — короткий подлёт сразу при открытии города */
(function(){var n=0,ok=0,iv=setInterval(function(){n++;if(flyIn.done||n>50){clearInterval(iv);return}if(document.getElementById('cintro')){ok=0;return}if(document.getElementById('cview')){ok++;if(ok>=2){clearInterval(iv);flyIn()}}else ok=0},150)})();
})();
/* подключить машины/поезд/лодки к отрисовке (после определения spritesHTML) */
(function(){var _sp=spritesHTML;spritesHTML=function(){var b=_sp();if(window.trainOn&&trainOn())b=b.replace(/<image href="art\/(loco_s|wagon_yellow|wagon_blue|wagon_tail)\.webp\?v=5"[^>]*\/>/g,'');return b+(window.treelineHTML?treelineHTML():'')+(window.carsHTML?carsHTML():'')+(window.trainHTML?trainHTML():'')+(window.boatsHTML?boatsHTML():'')+(window.zebraHTML?zebraHTML():'')+(window.decoSignHTML?decoSignHTML():'')};var st=document.createElement('style');st.textContent='.ccars{display:none!important}';document.head.appendChild(st)})();

/* v223: закрытые кварталы не рисуем вообще (они под белым) — только то, что в пределах открытого */
(function(){var _sp=spritesHTML;spritesHTML=function(){var h=_sp();try{var B=window.__ob&&__ob();if(!B)return h;var t=document.createElement('template');t.innerHTML=h;var M=150;
  [].slice.call(t.content.children).forEach(function(e){var L=parseFloat(e.style&&e.style.left),T=parseFloat(e.style&&e.style.top),W=parseFloat(e.style&&e.style.width)||0,H=parseFloat(e.style&&e.style.height)||0;if(isNaN(L)||isNaN(T))return;
    if(L+W<B.x0-M||L>B.x1+M||T+H<B.y0-M||T>B.y1+M)e.remove()});return t.innerHTML}catch(e){return h}}})();
/* v241: палец на цели (вне области grid.js — через window) */
(function(){var css=document.createElement('style');css.textContent=
 '.cityscr .cbubs .cbub{display:none!important}'+
 '.cityscr .cbubs .cbub.tgt{display:block!important;font-size:0!important;background:transparent!important;box-shadow:none!important;border:0!important;padding:46px 56px 10px!important;color:transparent!important;z-index:5200}'+
 '.cityscr .cbubs .cbub.tgt small{display:none!important}'+
 '.cityscr .cbubs .cbub.tgt::before,.cityscr .cbubs .cbub.tgt::after{display:none!important}'+
 '.cityscr .cbubs .cbub.tgt .tgf{color:#000!important;position:absolute;left:50%;bottom:6px;font-size:54px;line-height:1;transform:translateX(-50%);animation:tgb 1s ease-in-out infinite;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35));pointer-events:none}'+
 '#tgtlab{position:absolute;z-index:5160;transform:translate(-50%,-100%);background:#fff;color:#1f3b57;font:800 15px/1.2 Nunito,system-ui,sans-serif;padding:6px 12px;border-radius:14px;white-space:nowrap;box-shadow:0 3px 0 rgba(0,0,0,.12),0 2px 8px rgba(0,0,0,.15);pointer-events:none}'+
 '#tgtfing{position:absolute;z-index:5150;font-size:54px;line-height:1;color:#000;pointer-events:none;transform:translate(-50%,-100%);animation:tgb2 1s ease-in-out infinite;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}@keyframes tgb2{0%,100%{transform:translate(-50%,-100%)}50%{transform:translate(-50%,calc(-100% + 14px))}}.cityscr .cbubs .cbub.tgt .tgf{display:none!important}'+
 '@keyframes tgb{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,14px)}}';
 document.head.appendChild(css);
 var lastT=null;function mark(){try{if(window.__inCloud){var gs=document.querySelectorAll('.cityscr .cgift');for(var gi=0;gi<gs.length;gi++){var ge=gs[gi],gx=parseFloat(ge.style.left),gy=parseFloat(ge.style.top);ge.style.visibility=window.__inCloud(gx,gy)?'hidden':''}}}catch(e){}try{var T=window.__pickT&&window.__pickT();var tid=T?T.id:null;if(tid!==lastT){lastT=tid;if(window.__reveal)setTimeout(window.__reveal,60);if(T&&!CBUSY)setTimeout(function(){try{if(document.querySelector('.cityscr')&&!document.getElementById('cintro'))camTo(T.x,T.y,700)}catch(_){}},250)}
   var lay=document.querySelector('.cityscr .cbubs');if(lay){var h=document.getElementById('tgthit');
     if(T&&window.__objRect){var R=window.__objRect(T);if(R){if(!h){h=document.createElement('button');h.id='tgthit';h.setAttribute('aria-label','Цель');
         h.style.cssText='position:absolute;z-index:5100;cursor:pointer;background:transparent;border:0;padding:0;margin:0;-webkit-tap-highlight-color:transparent';
         h.addEventListener('click',function(ev){ev.stopPropagation();tgtGo()})}
       if(h.parentNode!==lay)lay.appendChild(h);var fe=document.getElementById('tgtfing');if(!fe){fe=document.createElement('span');fe.id='tgtfing';fe.className='tgf2';fe.textContent='👇'}if(fe.parentNode!==lay)lay.appendChild(fe);fe.style.left=((R.x1+R.x2)/2)+'px';fe.style.top=(R.y1-8)+'px';fe.style.display='';var lb=document.getElementById('tgtlab');if(!lb){lb=document.createElement('span');lb.id='tgtlab'}if(lb.parentNode!==lay)lay.appendChild(lb);var txt='⚡'+T.cost+' '+T.name;if(lb.textContent!==txt)lb.textContent=txt;lb.style.left=((R.x1+R.x2)/2)+'px';lb.style.top=(R.y1-72)+'px';lb.style.display='';var cxh=(R.x1+R.x2)/2,cyh=(R.y1+R.y2)/2,ww=Math.max(130,R.x2-R.x1+20),hh=Math.max(130,R.y2-R.y1+20);h.style.left=(cxh-ww/2)+'px';h.style.top=(cyh-hh/2-20)+'px';h.style.width=ww+'px';h.style.height=hh+'px';h.style.display=''}}
     else{if(h)h.style.display='none';var fe2=document.getElementById('tgtfing');if(fe2)fe2.style.display='none';var lb2=document.getElementById('tgtlab');if(lb2)lb2.style.display='none'}}var bs=document.querySelectorAll('.cityscr .cbubs .cbub');
   for(var i=0;i<bs.length;i++){var b=bs[i],on=T&&b.getAttribute('data-v')===T.id;
     if(on){b.classList.add('tgt');if(!b.querySelector('.tgf')){var f=document.createElement('span');f.className='tgf';f.textContent='👇';b.appendChild(f)}}
     else if(!on&&b.classList.contains('tgt')){b.classList.remove('tgt');var f2=b.querySelector('.tgf');if(f2)f2.remove()}}}catch(e){}}
 function tgtGo(){try{var T=window.__pickT&&window.__pickT();if(!T)return;
   if(st.energy>=T.cost){var bb=document.querySelector('.cbub[data-v="'+T.id+'"]');if(bb&&bb.classList.contains('can'))bb.click();else doTask(T.id);return}
   var go=[].filter.call(document.querySelectorAll('.cityscr [data-a="go"], .cityscr [data-a="boss"]'),function(x){return x.offsetParent})[0];
   try{ainaSay('⚡ Нужна энергия — пройдём урок! ▶',2200)}catch(_){}if(go)setTimeout(function(){try{go.click()}catch(_){}},900)}catch(e){}}
 window.__tgtGo=tgtGo;
 setInterval(function(){try{var c=cst();if(c&&(c.tut||9)<9&&cdone('house')&&!CBUSY){c.tut=9;save();var s=document.querySelector('.cityscr');if(s)s.classList.remove('tl');document.querySelectorAll('.chand').forEach(function(h){h.remove()})}}catch(e){}},800);
 setInterval(function(){try{if(st.autoL1||!cdone('house')||DN().length>0||CBUSY)return;if(!document.querySelector('.cityscr'))return;
   var go=[].filter.call(document.querySelectorAll('.cityscr [data-a="go"]'),function(x){return x.offsetParent})[0];if(!go)return;
   st.autoL1=1;save();setTimeout(function(){try{ainaSay('Домик готов! 🎉 Теперь первый урок — он даст энергию ⚡',2600)}catch(_){}setTimeout(function(){try{if(document.querySelector('.cityscr'))go.click()}catch(_){}},2600)},1500)}catch(e){}},700);
 setInterval(mark,300);
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.cbub.tgt');if(!b||b.classList.contains('can'))return;
   e.preventDefault();e.stopPropagation();
   var go=[].filter.call(document.querySelectorAll('.cityscr [data-a="go"], .cityscr [data-a="boss"]'),function(x){return x.offsetParent})[0];
   try{ainaSay('⚡ Нужна энергия — пройдём урок! ▶',2200)}catch(_){}
   if(go)setTimeout(function(){try{go.click()}catch(_){}},900)},true);
})();

/* v248: настоящий флаг Казахстана (картинка от Ерлана) вместо рисованного */
function kzflag(x,y,w){var h=w/2;return '<g class="kzf"><image href="data:image/webp;base64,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" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none"/></g>'}
