/* ===================== v214: «запечка» города (чат №6) =====================
   1) Земля (дороги, трава, рельсы, камни — ~1600 деталей SVG) превращается в готовые картинки-плитки.
      Сначала одна мелкая картинка на весь город, затем чёткие плитки 4×3 — только там, куда смотрит камера.
      Одинаковая земля не запекается заново (кэш по содержимому).
   2) Постройки, деревья, жители и пузыри вне экрана скрываются (display:none) — телефон рисует только видимое.
   Логика игры, уроки, задания и голоса не меняются. Вставлять ПОСЛЕ grid.js. */
(function(){
var NX=4,NY=3,HI=Math.min(2,Math.max(1.25,(window.devicePixelRatio||1)*.75)),LO=.4,ZLO=.55;
var cache={key:null,W:0,H:0,lo:null,hi:{},busy:{}},imgData={},bakeGen=0;
function hash(s){var h=5381,i=s.length;while(i)h=(h*33)^s.charCodeAt(--i);return (h>>>0).toString(36)+'_'+s.length}
function toDataURL(u){if(imgData[u])return imgData[u];imgData[u]=fetch(u).then(function(r){return r.blob()}).then(function(b){return new Promise(function(res){var f=new FileReader();f.onload=function(){res(f.result)};f.onerror=function(){res(null)};f.readAsDataURL(b)})}).catch(function(){return null});return imgData[u]}
function svgSource(svg){var cl=svg.cloneNode(true);cl.setAttribute('xmlns','http://www.w3.org/2000/svg');cl.setAttribute('xmlns:xlink','http://www.w3.org/1999/xlink');cl.removeAttribute('style');
  var ims=[].slice.call(cl.querySelectorAll('image'));
  return Promise.all(ims.map(function(im){var h=im.getAttribute('href')||im.getAttribute('xlink:href');if(!h||/^data:/.test(h))return null;return toDataURL(h).then(function(d){if(!d){delete imgData[h];throw new Error('img '+h)}im.setAttribute('href',d);im.removeAttribute('xlink:href')})})).then(function(){return new XMLSerializer().serializeToString(cl)})}
/* растр: кусок мира (x,y,w,h) в масштабе s → blob-картинка */
function raster(src,x,y,w,h,s){var t=src.replace(/<svg([^>]*)>/,function(m,a){a=a.replace(/\s(width|height|viewBox)="[^"]*"/g,'');return '<svg'+a+' width="'+Math.round(w*s)+'" height="'+Math.round(h*s)+'" viewBox="'+x+' '+y+' '+w+' '+h+'" preserveAspectRatio="none">'});
  return new Promise(function(res){var u=URL.createObjectURL(new Blob([t],{type:'image/svg+xml'})),im=new Image();
    im.onload=function(){var c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
      c.toBlob(function(b){c.width=c.height=0;res(b?URL.createObjectURL(b):null)},'image/webp',.92)};
    im.onerror=function(){URL.revokeObjectURL(u);res(null)};im.src=u})}
function host(){return document.querySelector('#cworld .csvg')}
function layer(){var h=host();if(!h)return null;var L=h.querySelector('.gbake');if(!L){L=document.createElement('div');L.className='gbake';L.style.cssText='position:absolute;left:0;top:0;pointer-events:auto';h.insertBefore(L,h.firstChild)}return L}
function tileBox(i,j){var tw=cache.W/NX,th=cache.H/NY;return [Math.round(i*tw),Math.round(j*th),Math.round((i+1)*tw)-Math.round(i*tw),Math.round((j+1)*th)-Math.round(j*th)]}
function place(){var L=layer();if(!L||!cache.lo)return;var h=host(),svg=h&&h.querySelector('svg');
  if(!L.querySelector('.glo')){var im=document.createElement('img');im.className='glo';im.alt='';im.draggable=false;im.src=cache.lo;im.style.cssText='position:absolute;left:0;top:0;width:'+cache.W+'px;height:'+cache.H+'px;display:block';L.appendChild(im)}
  Object.keys(cache.hi).forEach(function(k){if(!cache.hi[k]||L.querySelector('[data-t="'+k+'"]'))return;var b=k.split(',').map(Number),t=tileBox(b[0],b[1]),im=document.createElement('img');im.dataset.t=k;im.alt='';im.draggable=false;im.src=cache.hi[k];
    im.style.cssText='position:absolute;left:'+t[0]+'px;top:'+t[1]+'px;width:'+t[2]+'px;height:'+t[3]+'px;display:none';L.appendChild(im)});
  if(svg)svg.style.display='none';cull()}
var srcNow=null;
function bake(){var h=host(),svg=h&&h.querySelector('svg');if(!svg)return;
  var key=hash(svg.outerHTML);if(key===cache.key){if(cache.lo)place();return}
  var gen=++bakeGen,W=+svg.getAttribute('width')||svg.viewBox.baseVal.width,H=+svg.getAttribute('height')||svg.viewBox.baseVal.height;
  svgSource(svg).then(function(src){if(gen!==bakeGen)return;srcNow=src;return raster(src,0,0,W,H,LO).then(function(lo){if(gen!==bakeGen||!lo)return;
    var old=cache;cache={key:key,W:W,H:H,lo:lo,hi:{},busy:{}};
    var L=layer();if(L)L.innerHTML='';place();
    setTimeout(function(){[old.lo].concat(Object.keys(old.hi).map(function(k){return old.hi[k]})).forEach(function(u){if(u)URL.revokeObjectURL(u)})},3000)})}).catch(function(e){console.log('bake',e)})}
/* чёткие плитки — по требованию, по одной */
var queue=[],working=false;
function needHi(i,j){var k=i+','+j;if(cache.hi[k]||cache.busy[k]||!srcNow)return;cache.busy[k]=1;queue.push([i,j,cache.key]);pump()}
function pump(){if(working||!queue.length)return;working=true;var q=queue.shift(),t=tileBox(q[0],q[1]);
  raster(srcNow,t[0],t[1],t[2],t[3],HI).then(function(u){working=false;if(q[2]!==cache.key){if(u)URL.revokeObjectURL(u)}else{cache.hi[q[0]+','+q[1]]=u;place()}setTimeout(pump,30)})}
/* что видно: окно камеры в мировых координатах */
function viewRect(m){var v=document.getElementById('cview');if(!v)return null;var Z=CAM.z||1,vw=v.clientWidth,vh=v.clientHeight;m=m||0;
  return [(-CAM.x)/Z-m,(-CAM.y)/Z-m,(vw-CAM.x)/Z+m,(vh-CAM.y)/Z+m]}
var boxes=[];
function measure(){boxes=[];var w=document.getElementById('cworld');if(!w)return;var wr=w.getBoundingClientRect(),Z=CAM.z||1;
  var els=[].slice.call(w.querySelectorAll('#csprites>*, .cbubs>*'));
  els.forEach(function(e){e.classList.remove('pcull')});
  els.forEach(function(e){var r=e.getBoundingClientRect();if(!r.width&&!r.height)return;boxes.push({e:e,x0:(r.left-wr.left)/Z,y0:(r.top-wr.top)/Z,x1:(r.right-wr.left)/Z,y1:(r.bottom-wr.top)/Z,on:true})})}
function cull(){var R=viewRect(0);if(!R)return;var v=document.getElementById('cview'),Z=CAM.z||1,M=Math.max(v.clientWidth,v.clientHeight)*.6/Z+160;
  var A=[R[0]-M,R[1]-M,R[2]+M,R[3]+M];
  for(var n=0;n<boxes.length;n++){var b=boxes[n],on=b.x1>A[0]&&b.x0<A[2]&&b.y1>A[1]&&b.y0<A[3];if(on!==b.on){b.on=on;b.e.classList.toggle('pcull',!on)}}
  var L=host()&&host().querySelector('.gbake');if(!L||!cache.lo)return;
  var hi=(CAM.z||1)>=ZLO,tw=cache.W/NX,th=cache.H/NY,m=150;
  for(var j=0;j<NY;j++)for(var i=0;i<NX;i++){var k=i+','+j,vis=hi&&(i+1)*tw>R[0]-m&&i*tw<R[2]+m&&(j+1)*th>R[1]-m&&j*th<R[3]+m;
    if(vis)needHi(i,j);var im=L.querySelector('[data-t="'+k+'"]');if(im){var d=vis?'block':'none';if(im.style.display!==d)im.style.display=d}}}
var cs=document.createElement('style');cs.textContent='.pcull{display:none!important}.gbake img{max-width:none!important;max-height:none!important;min-width:0;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}';document.head.appendChild(cs);
var cr0=cityRender;cityRender=function(){var r=cr0.apply(this,arguments);try{measure();bake();cull()}catch(e){console.log('perf',e)}return r};
var ca0=camApply;camApply=function(){var r=ca0.apply(this,arguments);try{cull()}catch(e){}return r};
window.__perf={measure:measure,cull:cull,bake:bake,cache:function(){return cache},boxes:function(){return boxes}};
})();
