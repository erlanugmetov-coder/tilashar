/* ===================== v215: запечка всей карты (чат №6) =====================
   Всё неподвижное — земля, дома, деревья, лавки, фонари — рисуется в готовые картинки-куски (4×3).
   Отдельно живут только движущиеся: жители, Айна, машины, лодки, колесо, футбол, пузыри заданий.
   Нажимаемые постройки (задания, вывески) остаются невидимыми кнопками на своих местах.
   Куски показываются всегда (ничего не прячется при прокрутке). Мелкая копия — под ними, для отдаления.
   Город изменился (построил, расчистил) → до готовности новой запечки показывается обычная карта, затем запечка.
   Если что-то не удалось (картинка не прочиталась) — остаётся обычная карта. Вставлять ПОСЛЕ grid.js. */
(function(){
var NX=4,NY=3,LO=.4,HI=1.25,ZLO=.55;
var cs=document.createElement('style');
cs.textContent='.spr.res:not(.walker){will-change:auto!important}.pbk{display:none!important}.pbi{visibility:hidden!important}.gbake{position:absolute;left:0;top:0;pointer-events:auto}.gbake img{position:absolute;max-width:none!important;max-height:none!important;min-width:0;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;pointer-events:auto}';
document.head.appendChild(cs);
var cache={key:null},gen=0,IMG={},DATA={},BOX=[];
function hash(s){var h=5381,i=s.length;while(i)h=(h*33)^s.charCodeAt(--i);return (h>>>0).toString(36)+'_'+s.length}
function loadImg(u){if(IMG[u])return IMG[u];IMG[u]=new Promise(function(res,rej){var im=new Image();im.decoding='async';im.onload=function(){res(im)};im.onerror=function(){delete IMG[u];rej(new Error('img '+u))};im.src=u});return IMG[u]}
function dataURL(u){if(DATA[u])return DATA[u];DATA[u]=fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return new Promise(function(res,rej){var f=new FileReader();f.onload=function(){res(f.result)};f.onerror=rej;f.readAsDataURL(b)})}).catch(function(e){delete DATA[u];throw new Error('data '+u)});return DATA[u]}
function animated(e){if(e.querySelector('animate,animateTransform,animateMotion,set'))return true;
  var all=[e].concat([].slice.call(e.querySelectorAll('*')));for(var i=0;i<all.length;i++){var c=getComputedStyle(all[i]);if(c.animationName&&c.animationName!=='none')return true}return false}
function ikey(it){return it.h+'@'+it.x+','+it.y+','+it.w+','+it.h2+'/'+it.M.toString()}
/* какие объекты запекаем */
function collect(){var sp=document.getElementById('csprites');if(!sp)return null;var out=[],ord=0;
  [].forEach.call(sp.children,function(s){ord++;if(s.tagName.toLowerCase()!=='svg')return;var cls=s.getAttribute('class')||'';
    if(/\b(res|walker|mov)\b/.test(cls)||s.querySelector('.resident,.ccar,foreignObject')||animated(s))return;
    if(s.querySelector('[opacity],[style*="opacity"],[filter],[clip-path],[mask],svg'))return;
    var ims=[].slice.call(s.querySelectorAll('image'));if(!ims.length)return;var L=[],ok=true;
    ims.forEach(function(im){if(!ok)return;var h=im.getAttribute('href')||im.getAttribute('xlink:href');if(!h||im.getAttribute('style')){ok=false;return}
      var M=new DOMMatrix(),n=im;while(n&&n!==s){var tl=n.transform&&n.transform.baseVal;if(tl&&tl.numberOfItems){var m=tl.consolidate().matrix;M=new DOMMatrix([m.a,m.b,m.c,m.d,m.e,m.f]).multiply(M)}n=n.parentNode}
      if(!n){ok=false;return}
      L.push({el:im,h:h,x:+im.getAttribute('x')||0,y:+im.getAttribute('y')||0,w:+im.getAttribute('width'),h2:+im.getAttribute('height'),par:im.getAttribute('preserveAspectRatio')||'xMidYMid meet',M:M})});
    if(!ok||!L.length)return;
    var only=!s.querySelector(':not(g):not(image)'),tap=!!s.querySelector('.obj,.sign,.deco,[data-t]')||/\b(obj|sign|deco)\b/.test(cls);
    out.push({s:s,L:L,z:parseFloat(s.style.zIndex)||0,o:ord,whole:only&&!tap})});
  out.sort(function(a,b){return a.z-b.z||a.o-b.o});return out}
function fit(par,nw,nh,x,y,w,h){if(/none/.test(par))return [x,y,w,h,0];var m=/x(Min|Mid|Max)Y(Min|Mid|Max)/.exec(par)||[0,'Mid','Mid'],sl=/slice/.test(par),
  s=sl?Math.max(w/nw,h/nh):Math.min(w/nw,h/nh),dw=nw*s,dh=nh*s,k={Min:0,Mid:.5,Max:1};return [x+(w-dw)*k[m[1]],y+(h-dh)*k[m[2]],dw,dh,sl]}
/* мировая рамка картинки (для «травы» и кусков) */
function wbox(it,im){var r=fit(it.par,im.naturalWidth,im.naturalHeight,it.x,it.y,it.w,it.h2),p=[[r[0],r[1]],[r[0]+r[2],r[1]],[r[0],r[1]+r[3]],[r[0]+r[2],r[1]+r[3]]].map(function(q){return it.M.transformPoint(new DOMPoint(q[0],q[1]))});
  return {x1:Math.min.apply(0,p.map(function(q){return q.x})),x2:Math.max.apply(0,p.map(function(q){return q.x})),y1:Math.min.apply(0,p.map(function(q){return q.y})),y2:Math.max.apply(0,p.map(function(q){return q.y}))}}
function groundSrc(svg){var cl=svg.cloneNode(true);cl.setAttribute('xmlns','http://www.w3.org/2000/svg');cl.removeAttribute('style');
  return Promise.all([].map.call(cl.querySelectorAll('image'),function(im){var h=im.getAttribute('href')||im.getAttribute('xlink:href');if(!h||/^data:/.test(h))return 0;return dataURL(h).then(function(d){im.setAttribute('href',d);im.removeAttribute('xlink:href')})}))
   .then(function(){return new XMLSerializer().serializeToString(cl)})}
function groundImg(src,x,y,w,h,s){var t=src.replace(/<svg([^>]*)>/,function(m,a){a=a.replace(/\s(width|height|viewBox|preserveAspectRatio)="[^"]*"/g,'');return '<svg'+a+' width="'+Math.round(w*s)+'" height="'+Math.round(h*s)+'" viewBox="'+x+' '+y+' '+w+' '+h+'" preserveAspectRatio="none">'});
  return new Promise(function(res,rej){var u=URL.createObjectURL(new Blob([t],{type:'image/svg+xml'})),im=new Image();im.onload=function(){res(im);setTimeout(function(){URL.revokeObjectURL(u)},0)};im.onerror=function(){URL.revokeObjectURL(u);rej(new Error('ground'))};im.src=u})}
/* один кусок: земля + постройки → картинка */
function paint(job,x,y,w,h,s){return groundImg(job.src,x,y,w,h,s).then(function(g){
  var c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);var ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(g,0,0,c.width,c.height);
  job.items.forEach(function(e){e.L.forEach(function(it){var b=it.box;if(b.x2<x||b.x1>x+w||b.y2<y||b.y1>y+h)return;var im=job.imgs[it.h],r=fit(it.par,im.naturalWidth,im.naturalHeight,it.x,it.y,it.w,it.h2),M=it.M;
    ctx.save();ctx.setTransform(s,0,0,s,-x*s,-y*s);ctx.transform(M.a,M.b,M.c,M.d,M.e,M.f);if(r[4]){ctx.beginPath();ctx.rect(it.x,it.y,it.w,it.h2);ctx.clip()}ctx.drawImage(im,r[0],r[1],r[2],r[3]);ctx.restore()})});
  return new Promise(function(res){c.toBlob(function(b){c.width=c.height=0;res(b?URL.createObjectURL(b):null)},'image/webp',.9)})})}
function host(){return document.querySelector('#cworld .csvg')}
/* v217: что выходит за край карты (ёлки над верхней дорогой) — не запекаем, остаётся живым */
function inside(e,W,H){return e.L.every(function(it){var b=it.box;return b&&b.x1>=0&&b.y1>=0&&b.x2<=W&&b.y2<=H})}
function tileBox(W,H,i,j){var x0=Math.round(i*W/NX),y0=Math.round(j*H/NY);return [x0,y0,Math.round((i+1)*W/NX)-x0,Math.round((j+1)*H/NY)-y0]}
/* показать готовую запечку */
function apply(){var h=host(),svg=h&&h.querySelector('svg'),C=cache;if(!h||!C.lo)return;
  var L=h.querySelector('.gbake');if(!L){L=document.createElement('div');L.className='gbake';h.insertBefore(L,h.firstChild)}
  if(!L.querySelector('.glo')){var im=document.createElement('img');im.className='glo';im.alt='';im.draggable=false;im.src=C.lo;im.style.cssText='left:0;top:0;width:'+C.W+'px;height:'+C.H+'px';L.appendChild(im)}
  Object.keys(C.hi).forEach(function(k){if(L.querySelector('[data-t="'+k+'"]'))return;var b=k.split(',').map(Number),t=tileBox(C.W,C.H,b[0],b[1]),im=document.createElement('img');im.dataset.t=k;im.alt='';im.draggable=false;im.src=C.hi[k];
    im.style.cssText='left:'+t[0]+'px;top:'+t[1]+'px;width:'+t[2]+'px;height:'+t[3]+'px';L.appendChild(im)});
  zoomSwap.L=null;zoomSwap();
  if(!C.applied){C.applied=true;if(svg)svg.style.display='none';BOX=[];
    C.items.forEach(function(e){if(e.whole){e.s.classList.add('pbk');e.L.forEach(function(it){BOX.push(it.box)});return}
      e.L.forEach(function(it){it.el.classList.add('pbi');var r=document.createElementNS('http://www.w3.org/2000/svg','rect');
        r.setAttribute('x',it.x);r.setAttribute('y',it.y);r.setAttribute('width',it.w);r.setAttribute('height',it.h2);r.setAttribute('fill','transparent');r.setAttribute('class','phit');
        if(it.el.getAttribute('transform'))r.setAttribute('transform',it.el.getAttribute('transform'));it.el.parentNode.insertBefore(r,it.el.nextSibling)})})}}
function zoomSwap(){var L=host()&&host().querySelector('.gbake');if(!L)return;var on=(CAM.z||1)>=ZLO;if(zoomSwap.on===on&&zoomSwap.L===L)return;zoomSwap.on=on;zoomSwap.L=L;
  [].forEach.call(L.querySelectorAll('[data-t]'),function(im){im.style.visibility=on?'':'hidden'})}
function view(){var v=document.getElementById('cview'),Z=CAM.z||1;if(!v)return [0,0];return [(v.clientWidth/2-CAM.x)/Z,(v.clientHeight/2-CAM.y)/Z]}
function bake(){var h=host(),svg=h&&h.querySelector('svg');if(!svg)return;var items=collect();if(!items)return;
  var sig=svg.outerHTML+'|'+items.map(function(e){return e.z+':'+e.L.map(ikey).join(';')}).join('|');
  var key=hash(sig),W=+svg.getAttribute('width'),H=+svg.getAttribute('height');
  if(key===cache.key&&cache.lo){cache.items=items;cache.applied=false;items.forEach(function(e){e.L.forEach(function(it){it.box=cache.boxes[ikey(it)]})});cache.items=items.filter(function(e){return inside(e,W,H)});apply();return}
  var my=++gen,hrefs={};items.forEach(function(e){e.L.forEach(function(it){hrefs[it.h]=1})});
  Promise.all([groundSrc(svg)].concat(Object.keys(hrefs).map(function(u){return loadImg(u).then(function(im){return [u,im]})}))).then(function(r){if(my!==gen)throw 0;
    var job={src:r[0],imgs:{},items:items},boxes={};r.slice(1).forEach(function(p){job.imgs[p[0]]=p[1]});
    items.forEach(function(e){e.L.forEach(function(it){it.box=wbox(it,job.imgs[it.h]);boxes[ikey(it)]=it.box})});
    items=items.filter(function(e){return inside(e,W,H)});job.items=items;
    var T=[],R=view();for(var j=0;j<NY;j++)for(var i=0;i<NX;i++)T.push([i,j]);
    function dist(t){var b=tileBox(W,H,t[0],t[1]);return Math.hypot(b[0]+b[2]/2-R[0],b[1]+b[3]/2-R[1])}
    T.sort(function(a,b){return dist(a)-dist(b)});
    var next={key:key,W:W,H:H,lo:null,hi:{},items:items,boxes:boxes,applied:false};
    return paint(job,0,0,W,H,LO).then(function(lo){if(my!==gen||!lo)throw 0;next.lo=lo;
      var seq=Promise.resolve();T.forEach(function(t){seq=seq.then(function(){if(my!==gen)throw 0;var b=tileBox(W,H,t[0],t[1]);return paint(job,b[0],b[1],b[2],b[3],HI).then(function(u){if(!u)throw 0;next.hi[t[0]+','+t[1]]=u})})});return seq})
     .then(function(){if(my!==gen)throw 0;var old=cache;cache=next;var Lh=host()&&host().querySelector('.gbake');if(Lh)Lh.remove();apply();
       setTimeout(function(){if(old.lo){URL.revokeObjectURL(old.lo);Object.keys(old.hi).forEach(function(k){URL.revokeObjectURL(old.hi[k])})}},2000)})})
   .catch(function(e){if(e)console.log('bake: обычная карта',e&&e.message||e)})}
/* «травка» для посадки: запечённые постройки — не трава */
if(typeof grassFree==='function'){var gf0=grassFree;grassFree=function(x,y,r,Z){if(!gf0.apply(this,arguments))return false;if(!cache.applied)return true;
  return [[0,0],[0,-50],[-26,-25],[26,-25],[0,20]].every(function(d){var px=x+d[0]/Z,py=y+d[1]/Z;return !BOX.some(function(b){return px>=b.x1&&px<=b.x2&&py>=b.y1&&py<=b.y2})})}}
var cr0=cityRender;cityRender=function(){var r=cr0.apply(this,arguments);try{cache.applied=false;bake()}catch(e){console.log('perf',e)}return r};
var ca0=camApply;camApply=function(){var r=ca0.apply(this,arguments);try{zoomSwap()}catch(e){}return r};

window.__perf={bake:bake,cache:function(){return cache},box:function(){return BOX}};
})();
