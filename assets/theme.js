/* Role themes: Head of Design (default), Principal Designer, Design Engineer.
   Loaded in <head> on every page. Choice comes from ?for= or localStorage. */
(function(){
var KEY='mc_hiring_for',ROLES={head:1,principal:1,engineer:1};
var T={
 principal:{fonts:'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap',
  head:"'Montserrat',system-ui,sans-serif",num:"'Montserrat',system-ui,sans-serif",body:"'Montserrat',system-ui,sans-serif",mono:null,
  c:{'#20D1EE':'#8B6CFF','#0B7D93':'#6243E0','#C9F5FC':'#E6DFFF','32,209,238':'139,108,255','#12A2BC':'#6E4FF0','#7DE6F5':'#C2B4FF','#0E8FA6':'#5435C9','#B5F1FA':'#DCD3FF','#18B8D5':'#7A5CF8','#52C4D8':'#A390FF','#0A7F94':'#6243E0','#0AABC5':'#7A5CF8','#00788C':'#5435C9'},
  radius:null,photo:'assets/portrait-principal.webp'},
 engineer:{fonts:'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap',
  head:"'Space Grotesk',system-ui,sans-serif",num:"'Space Grotesk',system-ui,sans-serif",body:"'Space Grotesk',system-ui,sans-serif",mono:"'Space Mono',ui-monospace,monospace",
  c:{'#20D1EE':'#F25C22','#0B7D93':'#C2410C','#C9F5FC':'#FDDCCB','32,209,238':'242,92,34','#12A2BC':'#D94A14','#7DE6F5':'#F9A27F','#0E8FA6':'#B8400F','#B5F1FA':'#FCCBB5','#18B8D5':'#E8551C','#52C4D8':'#F47C4C','#0A7F94':'#C2410C','#0AABC5':'#E8551C','#00788C':'#B8400F',
     '#F5F5F5':'#F1F1EC','#DEDEDE':'#D6D6CE','#0B0B0C':'#131313','#050505':'#131313'},
  radius:0,photo:'assets/portrait-engineer.webp'}
};
function get(){var q=(location.search.match(/[?&]for=(head|principal|engineer)\b/)||[])[1];
 if(q){try{localStorage.setItem(KEY,q)}catch(e){}return q}
 try{var s=localStorage.getItem(KEY);if(ROLES[s])return s}catch(e){}return 'head'}
var role=get(),root=document.documentElement,orig=new Map(),fontLinks={};
root.setAttribute('data-role',role);
if(role!=='head'){var hs=document.createElement('style');hs.id='th-wait';hs.textContent='html{visibility:hidden}';document.head.appendChild(hs);setTimeout(reveal,1500);addFonts(role)}
function reveal(){var w=document.getElementById('th-wait');if(w)w.remove()}
function addFonts(r){var t=T[r];if(!t||fontLinks[r])return;var l=document.createElement('link');l.rel='stylesheet';l.href=t.fonts;document.head.appendChild(l);fontLinks[r]=l}
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function tx(s,t){
 s=s.replace(/['"]?Geologica['"]?/g,t.head).replace(/['"]?Rubik['"]?/g,t.num);
 if(t.body)s=s.replace(/['"]?Instrument Sans['"]?/g,t.body);
 Object.keys(t.c).forEach(function(k){var v=t.c[k];
  if(k.charAt(0)==='#'){var r=parseInt(k.substr(1,2),16),g=parseInt(k.substr(3,2),16),b=parseInt(k.substr(5,2),16);
   s=s.replace(new RegExp(esc(k),'gi'),v).replace(new RegExp('rgb\\(\\s*'+r+'\\s*,\\s*'+g+'\\s*,\\s*'+b+'\\s*\\)','g'),v);}
  else s=s.replace(new RegExp(k.split(',').join('\\s*,\\s*'),'g'),v.split(',').join(', '));});
 if(t.radius!==null)s=s.replace(/border-radius\s*:\s*(?!50%)([0-9.]+(px|em|rem)(\s+[0-9.]+(px|em|rem))*)/g,'border-radius:'+t.radius);
 if(t.mono)s=s.replace(/text-transform\s*:\s*uppercase/g,"text-transform:uppercase;font-family:"+t.mono+";letter-spacing:.02em");
 return s}
function each(fn){
 [].forEach.call(document.querySelectorAll('style:not(#th-wait)'),function(el){fn(el,'text')});
 [].forEach.call(document.querySelectorAll('[style]'),function(el){fn(el,'style')});
 [].forEach.call(document.querySelectorAll('[fill],[stroke]'),function(el){fn(el,'fill');fn(el,'stroke')});}
function restore(){orig.forEach(function(v,k){var el=k[0];if(k[1]==='text')el.textContent=v;else el.setAttribute(k[1],v)});}
var keys=new Map();
function key(el,a){var m=keys.get(el);if(!m){m={};keys.set(el,m)}if(!m[a])m[a]=[el,a];return m[a]}
function apply(r){
 // restore everything first
 orig.forEach(function(v,k){if(k[1]==='text')k[0].textContent=v;else k[0].setAttribute(k[1],v)});
 root.setAttribute('data-role',r);
 var t=T[r];swapPhoto(r);
 if(!t){reveal();return}
 addFonts(r);
 each(function(el,a){var v=a==='text'?el.textContent:el.getAttribute(a);if(v==null)return;var k=key(el,a);if(!orig.has(k))orig.set(k,v);var nv=tx(orig.get(k),t);if(nv!==v){if(a==='text')el.textContent=nv;else el.setAttribute(a,nv)}});
 reveal()}
function rolePhoto(r){var img=document.querySelector('img.hero-photo,img[data-th-src]');var base=img?(img.getAttribute('data-th-src')||img.getAttribute('src')):'assets/portrait-cutout.webp';
 if(img&&img.hasAttribute('data-th-head'))return T[r]&&T[r].photo?T[r].photo:img.getAttribute('data-th-head');
 if(!/portrait-cutout\.webp$/.test(base))base='assets/portrait-cutout.webp';
 return T[r]&&T[r].photo?base.replace(/portrait-cutout\.webp$/,T[r].photo.replace('assets/','')):base}
var cache={};
function preload(){Object.keys(T).forEach(function(r){var s=rolePhoto(r);if(!cache[s]){var i=new Image();i.src=s;cache[s]=i}})}
function swapPhoto(r){[].forEach.call(document.querySelectorAll('img[src$="portrait-cutout.webp"],img[data-th-src],img[data-th-head]'),function(img){
 if(!img.getAttribute('data-th-src'))img.setAttribute('data-th-src',img.getAttribute('src'));
 var base=img.getAttribute('data-th-src'),want=rolePhoto(r);
 if(window.__eggReset)window.__eggReset();
 if(img.getAttribute('src')===want)return;
 if(want===base){img.src=base;return}
 var c=cache[want];if(c&&c.complete&&c.naturalWidth){img.src=want;return}
 var test=new Image();test.onload=function(){if(root.getAttribute('data-role')===r&&!img.closest('[data-egg]'))img.src=want};test.src=want})}
function reduced(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function transition(run){
 if(reduced()){run();return}
 if(document.startViewTransition){try{document.startViewTransition(run);return}catch(e){}}
 var b=document.body;b.style.transition='opacity .22s ease';b.style.opacity='0';
 setTimeout(function(){run();requestAnimationFrame(function(){b.style.opacity='1';setTimeout(function(){b.style.transition='';b.style.opacity=''},260)})},220)}
window.mcTheme={get:function(){return root.getAttribute('data-role')},photo:function(){return rolePhoto(root.getAttribute('data-role'))},
 set:function(r,opts){if(!ROLES[r])return;opts=opts||{};try{localStorage.setItem(KEY,r)}catch(e){}
  var run=function(){if(opts.extra)opts.extra();apply(r);try{document.dispatchEvent(new CustomEvent('mc:role',{detail:r}))}catch(e){}};
  if(opts.instant)run();else transition(run)}};
var vt=document.createElement('style');vt.textContent='::view-transition-old(root),::view-transition-new(root){animation-duration:.45s;animation-timing-function:cubic-bezier(.2,.7,.2,1)}';document.head.appendChild(vt);
function boot(){apply(role);(window.requestIdleCallback||function(f){setTimeout(f,1200)})(preload)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
