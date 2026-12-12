/* Role skill rose: petal length = skills listed for this role in each area. Data: window.ROLE_ROSE */
(function(){
  var cfg=window.ROLE_ROSE, svg=document.getElementById('role-rose');
  if(!cfg||!svg)return;
  var areas=cfg.areas, cx=260, cy=210, r0=8, R=124, n=areas.length, step=2*Math.PI/n, gap=0.1;
  var max=Math.max.apply(null,areas.map(function(a){return a.skills.length;}));
  var pal=['#20D1EE','#12A2BC','#7DE6F5','#0E8FA6','#B5F1FA','#18B8D5','#52C4D8'];
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function lum(h){var r=parseInt(h.substr(1,2),16),g=parseInt(h.substr(3,2),16),b=parseInt(h.substr(5,2),16);return (0.299*r+0.587*g+0.114*b)/255;}
  function petal(rad,a0,a1){var p=function(r,a){return (cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1);};
    return 'M'+p(r0,a0)+' L'+p(rad,a0)+' A'+rad+' '+rad+' 0 0 1 '+p(rad,a1)+' L'+p(r0,a1)+' Z';}
  var html='';
  areas.forEach(function(a,i){
    var col=a.color||pal[i%pal.length]; a.col=col;
    var k=a.skills.length, a0=-Math.PI/2+i*step+gap, a1=-Math.PI/2+(i+1)*step-gap, mid=(a0+a1)/2;
    var ri=r0+(R-r0)*(0.3+0.7*k/max);
    var tx=cx+(R+20)*Math.cos(mid), ty=cy+(R+20)*Math.sin(mid), c=Math.cos(mid);
    var anchor=Math.abs(c)<0.3?'middle':(c>0?'start':'end');
    var nx=cx+(ri-22)*Math.cos(mid), ny=cy+(ri-22)*Math.sin(mid);
    html+='<g class="rr-petal" style="--i:'+i+'" data-i="'+i+'" tabindex="0" role="button" aria-pressed="false" aria-label="'+esc(a.name)+': '+k+' skills">'+
      '<title>'+esc(a.name)+'</title>'+
      '<path class="outer" d="'+petal(R,a0,a1)+'" fill="'+col+'" stroke="'+col+'" stroke-width="14" stroke-linejoin="round" opacity=".14"></path>'+
      '<path class="inner" d="'+petal(ri,a0,a1)+'" fill="'+col+'" stroke="'+col+'" stroke-width="12" stroke-linejoin="round"></path>'+
      '<text x="'+nx.toFixed(1)+'" y="'+ny.toFixed(1)+'" text-anchor="middle" dominant-baseline="central" fill="'+(lum(col)>0.55?'#050505':'#FFFFFF')+'" style="font-size:14px;font-weight:600;pointer-events:none">'+k+'</text></g>'+
      '<text class="rr-label" style="--i:'+i+'" data-i="'+i+'" x="'+tx.toFixed(1)+'" y="'+ty.toFixed(1)+'" text-anchor="'+anchor+'" dominant-baseline="central">'+esc(a.short||a.name)+'</text>';
  });
  html+='<circle class="rr-hub" cx="'+cx+'" cy="'+cy+'" r="'+(r0+6)+'" fill="#0B0B0C"></circle>';
  svg.innerHTML=html;
  if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))svg.classList.add('rr-anim');
  var box=document.getElementById('role-rose-detail');
  function show(i){
    var a=areas[i];
    [].forEach.call(svg.querySelectorAll('.rr-petal'),function(p){var on=+p.dataset.i===i;p.classList.toggle('dim',!on);p.setAttribute('aria-pressed',String(on));});
    [].forEach.call(svg.querySelectorAll('.rr-label'),function(l){l.classList.toggle('on',+l.dataset.i===i);});
    if(box)box.innerHTML='<div class="rr-name"><i style="background:'+a.col+'"></i>'+esc(a.name)+'</div><ul>'+a.skills.map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ul>';
  }
  svg.addEventListener('click',function(e){var g=e.target.closest('.rr-petal');if(g)show(+g.dataset.i);});
  svg.addEventListener('mouseover',function(e){var g=e.target.closest('.rr-petal');if(g&&window.matchMedia('(hover:hover)').matches)show(+g.dataset.i);});
  svg.addEventListener('keydown',function(e){var g=e.target.closest('.rr-petal');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();show(+g.dataset.i);}});
  show(0);
})();
