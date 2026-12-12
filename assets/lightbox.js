/* Lightbox carousel: click any img[data-zoom] to view it full screen and page through the rest. */
(function () {
  var imgs = [].slice.call(document.querySelectorAll('img[data-zoom]'));
  if (!imgs.length) return;

  var css = '' +
    'img[data-zoom]{cursor:zoom-in}' +
    '.lb{position:fixed;inset:0;z-index:1000;display:none;flex-direction:column;background:#0A0A0B;color:#fff;font-family:"Instrument Sans",system-ui,sans-serif}' +
    '.lb.open{display:flex}' +
    '.lb-top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 20px}' +
    '.lb-count{font-size:14px;font-weight:600;letter-spacing:.08em;color:#BDBDBD}' +
    '.lb-btn{display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:999px;border:1.5px solid rgba(255,255,255,.35);background:rgba(255,255,255,.06);color:#fff;cursor:pointer;padding:0;transition:background .15s,border-color .15s}' +
    '.lb-btn:hover{background:rgba(255,255,255,.16);border-color:#fff}' +
    '.lb-btn:focus-visible{outline:3px solid #20D1EE;outline-offset:2px}' +
    '.lb-btn[disabled]{opacity:.25;cursor:default}' +
    '.lb-stage{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:0 84px}' +
    '.lb-stage.tall{display:block;overflow-y:auto;padding:0 84px 24px;-webkit-overflow-scrolling:touch}' +
    '.lb-stage.tall .lb-img{display:block;max-height:none;width:min(100%,1200px);height:auto;margin:0 auto}' +
    '.lb-stage.tall .lb-prev,.lb-stage.tall .lb-next{position:fixed}' +
    '.lb-img{max-width:100%;max-height:100%;object-fit:contain;border-radius:10px;box-shadow:0 30px 80px rgba(0,0,0,.5);user-select:none;-webkit-user-drag:none}' +
    '.lb-prev,.lb-next{position:absolute;top:50%;transform:translateY(-50%)}' +
    '.lb-prev{left:20px}.lb-next{right:20px}' +
    '.lb-cap{padding:16px 20px 24px;text-align:center;max-width:820px;margin:0 auto;min-height:24px}' +
    '.lb-cap strong{display:block;font-family:"Geologica",sans-serif;font-size:18px}' +
    '.lb-cap span{display:block;margin-top:4px;font-size:15px;line-height:1.5;color:#D6D6D6}' +
    '@media (max-width:700px){.lb-stage{padding:0 12px}.lb-prev,.lb-next{top:auto;bottom:-64px;transform:none}.lb-prev{left:auto;right:76px}.lb-next{right:12px}.lb-cap{padding-right:140px;text-align:left}}' +
    '@media (prefers-reduced-motion:no-preference){.lb.open .lb-img{animation:lbIn .25s ease-out}}' +
    '@keyframes lbIn{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var arrow = function (d) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var box = document.createElement('div');
  box.className = 'lb'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Image viewer');
  box.innerHTML =
    '<div class="lb-top"><div class="lb-count" aria-live="polite"></div>' +
    '<button type="button" class="lb-btn lb-close" aria-label="Close">' + arrow('M6 6l12 12M18 6L6 18') + '</button></div>' +
    '<div class="lb-stage"><button type="button" class="lb-btn lb-prev" aria-label="Previous image">' + arrow('M15 5l-7 7 7 7') + '</button>' +
    '<img class="lb-img" alt="">' +
    '<button type="button" class="lb-btn lb-next" aria-label="Next image">' + arrow('M9 5l7 7-7 7') + '</button></div>' +
    '<div class="lb-cap"></div>';
  document.body.appendChild(box);
  var big = box.querySelector('.lb-img'), count = box.querySelector('.lb-count'), cap = box.querySelector('.lb-cap'),
      prev = box.querySelector('.lb-prev'), next = box.querySelector('.lb-next'), close = box.querySelector('.lb-close');
  var i = 0, opener = null, lastOverflow = '', stage = box.querySelector('.lb-stage');
  big.addEventListener('load', function () { var r = big.naturalHeight / Math.max(big.naturalWidth, 1), sr = stage.clientHeight / Math.max(stage.clientWidth, 1); stage.classList.toggle('tall', r > Math.max(sr * 1.6, 1.4)); stage.scrollTop = 0; });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function captionFor(img) {
    var t = img.getAttribute('data-zoom-title'), d = img.getAttribute('data-zoom-caption');
    if (!t) { var fig = img.closest('figure'); var fc = fig && fig.querySelector('figcaption');
      if (fc) { var h = fc.querySelector('div:nth-of-type(2)'), p = fc.querySelector('p'); t = h ? h.textContent : ''; d = p ? p.textContent : ''; } }
    if (!t && !d) d = img.alt || '';
    return (t ? '<strong>' + esc(t) + '</strong>' : '') + (d ? '<span>' + esc(d) + '</span>' : '');
  }
  function show(n) {
    i = (n + imgs.length) % imgs.length;
    var src = imgs[i].currentSrc || imgs[i].src;
    stage.classList.remove('tall'); big.src = src; big.alt = imgs[i].alt || '';
    count.textContent = (i + 1) + ' / ' + imgs.length;
    cap.innerHTML = captionFor(imgs[i]);
    var single = imgs.length < 2; prev.hidden = single; next.hidden = single;
    [i - 1, i + 1].forEach(function (k) { var im = imgs[(k + imgs.length) % imgs.length]; var pre = new Image(); pre.src = im.currentSrc || im.src; });
  }
  function open(n) {
    opener = document.activeElement; show(n);
    box.classList.add('open'); lastOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    close.focus();
  }
  function shut() {
    box.classList.remove('open'); document.documentElement.style.overflow = lastOverflow; big.removeAttribute('src');
    if (opener && opener.focus) opener.focus();
  }

  imgs.forEach(function (img, n) {
    img.setAttribute('tabindex', '0'); img.setAttribute('role', 'button');
    if (!img.getAttribute('aria-label')) img.setAttribute('aria-label', 'View larger: ' + (img.alt || 'image ' + (n + 1)));
    img.addEventListener('click', function (e) { e.preventDefault(); open(n); });
    img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(n); } });
  });
  prev.addEventListener('click', function () { show(i - 1); });
  next.addEventListener('click', function () { show(i + 1); });
  close.addEventListener('click', shut);
  box.addEventListener('click', function (e) { if (e.target === box || (e.target.classList.contains('lb-stage') && !e.target.classList.contains('tall')) || e.target.classList.contains('lb-cap')) shut(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') shut();
    else if (e.key === 'ArrowLeft') show(i - 1);
    else if (e.key === 'ArrowRight') show(i + 1);
    else if (e.key === 'Tab') { var f = [close, prev, next].filter(function (b) { return !b.hidden; }); var k = f.indexOf(document.activeElement);
      e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });
  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
})();
