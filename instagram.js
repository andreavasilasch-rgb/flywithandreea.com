/* Fly with Andreea: "As seen on Instagram" on every page, just above the footer.
   Written by self-host-instagram.py: the pictures are on this website, no outside feed. */
(function(){
  if (window.__fwaInstagram) return; window.__fwaInstagram = 1;
  var FEED = '', KEY = 'fwaInsta:' + FEED, KEEP = 12*3600*1000, MAX = 21;
  var SAVED = [{"permalink":"https://www.instagram.com/p/DhYfDs3iFaN/","sizes":{"medium":{"mediaUrl":"/instagram/ig-8e131ad24f.jpg","width":560}},"prunedCaption":"Merry Christmas and a Happy New Year. Clear skies in 2027.","altText":""},{"permalink":"https://www.instagram.com/p/DhTulynJD2G/","sizes":{"medium":{"mediaUrl":"/instagram/ig-274fbee11c.jpg","width":560}},"prunedCaption":"Still need a gift? For your loved ones, give a journey.","altText":""},{"permalink":"https://www.instagram.com/p/DhTnnQTCBbF/","sizes":{"medium":{"mediaUrl":"/instagram/ig-5b2d6f61e3.jpg","width":560}},"prunedCaption":"Lunch is served, at 41,000 feet.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/p/DhBfquiJDxR/","sizes":{"medium":{"mediaUrl":"/instagram/ig-2fa50fbf07.jpg","width":560}},"prunedCaption":"Pilatus PC-12. The aircraft that lands where jets cannot.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/p/DhBYe2dCBlI/","sizes":{"medium":{"mediaUrl":"/instagram/ig-eb90dfd4c7.jpg","width":560}},"prunedCaption":"Where do you ski this winter? 10 resorts, 10 personalities.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/reel/Dg-t9MkoPpw/","sizes":{"medium":{"mediaUrl":"/instagram/ig-ed60111fc4.jpg","width":560}},"prunedCaption":"Winter in St. Moritz.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/reel/Dg5AEc7oLh9/","sizes":{"medium":{"mediaUrl":"/instagram/ig-3df21df639.jpg","width":560}},"prunedCaption":"MEBAA 2026, day 3. One last walk on the ramp.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/reel/Dg4_rZMoDvC/","sizes":{"medium":{"mediaUrl":"/instagram/ig-95c8f2d5ef.jpg","width":560}},"prunedCaption":"MEBAA 2026, day 2. It starts with a view.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/reel/Dg4_WGyov6i/","sizes":{"medium":{"mediaUrl":"/instagram/ig-0c382ef281.jpg","width":560}},"prunedCaption":"MEBAA 2026, day 1. Aircraft, ideas and the people behind every journey.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/p/Dg1-kXQCIyS/","sizes":{"medium":{"mediaUrl":"/instagram/ig-a3422d2f13.jpg","width":560}},"prunedCaption":"Bombardier Challenger 650. Best selling, for a reason.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/reel/Dgzl3pfh5uM/","sizes":{"medium":{"mediaUrl":"/instagram/ig-923f6da533.jpg","width":560}},"prunedCaption":"Courchevel 1850. Lifts open from 4 December.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/p/DgcxV_2iOC5/","sizes":{"medium":{"mediaUrl":"/instagram/ig-499bb6ed7d.jpg","width":560}},"prunedCaption":"More than luxury, it's freedom. For those who value time, privacy, control.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/p/Dga1g_2iKO0/","sizes":{"medium":{"mediaUrl":"/instagram/ig-2851450d0f.jpg","width":560}},"prunedCaption":"Private jet to Nosy Be. Lagoons, lemurs and the scent of ylang-ylang, 8 km off the coast of...","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/p/DgYObj4CBnG/","sizes":{"medium":{"mediaUrl":"/instagram/ig-aeddca88a0.jpg","width":560}},"prunedCaption":"Dassault Falcon 7X. Geneva to Cape Town, without landing.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/p/DgYLDUDCDMr/","sizes":{"medium":{"mediaUrl":"/instagram/ig-983965ffa7.jpg","width":560}},"prunedCaption":"Dining at 41,000 ft. How to choose what to eat on a private jet.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/p/DgYGYseiGxD/","sizes":{"medium":{"mediaUrl":"/instagram/ig-6f73fc746e.jpg","width":560}},"prunedCaption":"Private jet charter in India. What an hour really costs, and where it takes you.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/reel/DgU8pbqo7Mk/","sizes":{"medium":{"mediaUrl":"/instagram/ig-f5ef843709.jpg","width":560}},"prunedCaption":"My definition of peace.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/reel/DgUTibkIDjp/","sizes":{"medium":{"mediaUrl":"/instagram/ig-77c703022e.jpg","width":560}},"prunedCaption":"Closer than you think. There is a kind of flight most people have never been shown.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/p/DgUSazqiIbF/","sizes":{"medium":{"mediaUrl":"/instagram/ig-d0c100e716.jpg","width":560}},"prunedCaption":"Departing from Paris. Eleven kinds of aircraft, and the flight each one is right for.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/p/DgSUtajiKlO/","sizes":{"medium":{"mediaUrl":"/instagram/ig-ae09d0e784.jpg","width":560}},"prunedCaption":"A delegation flight: what happens before take-off.","altText":""},{"permalink":"https://www.instagram.com/fly_with_andreea/p/DgSSWaziLqf/","sizes":{"medium":{"mediaUrl":"/instagram/ig-3b57e3430e.jpg","width":560}},"prunedCaption":"Charter: the smart luxury. Fly when you want.","altText":""}];
  var PROFILE = 'https://www.instagram.com/fly_with_andreea/', HANDLE = '@fly_with_andreea';
  var TEXT = {
    en: ['Follow the journey', 'As seen on', 'Instagram.'],
    it: ['Segui il viaggio', 'Come visto su', 'Instagram.'],
    fr: ['Suivez le voyage', 'Comme vu sur', 'Instagram.'],
    es: ['Sigue el viaje', 'Como se ve en', 'Instagram.'],
    ro: ['Urmărește călătoria', 'Așa cum apare pe', 'Instagram.']
  };
  var IMG = /^(\/instagram\/[A-Za-z0-9._-]+|data:image\/[a-z+]+;base64,[A-Za-z0-9+\/=]+)$/;
  var POST = /^https:\/\/(www\.)?instagram\.com\/[^\s"'<>]+$/;
  var ICON = '<span class="fwa-ig-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="white" stroke="none"/></svg></span>';
  var CSS = ".fwa-ig{background:#F5F5F7;padding:80px 0 80px 48px;overflow:hidden;text-align:left;color:#1D1D1F;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','SF Pro Display',sans-serif;clear:both}"
    + ".fwa-ig *{box-sizing:border-box}"
    + ".fwa-ig .fwa-ig-head{display:flex;align-items:flex-end;justify-content:space-between;padding-right:48px;margin:0 0 40px}"
    + ".fwa-ig .fwa-ig-eyebrow{font-size:11px;font-weight:400;letter-spacing:.22em;text-transform:uppercase;color:#CBAD91;margin:0 0 12px;line-height:1.4}"
    + ".fwa-ig .fwa-ig-title{font-family:'Cinzel',serif;font-size:clamp(22px,3vw,40px);font-weight:400;line-height:1.15;color:#1D1D1F;text-transform:uppercase;letter-spacing:normal;margin:0}"
    + ".fwa-ig .fwa-ig-title em{font-style:italic;color:#CBAD91}"
    + ".fwa-ig .fwa-ig-handle{display:inline-flex;align-items:center;gap:8px;font-size:13px;letter-spacing:-0.01em;text-transform:uppercase;color:#1D1D1F;text-decoration:none;border-bottom:.5px solid #CBAD91;padding-bottom:3px;transition:color .2s}"
    + ".fwa-ig .fwa-ig-handle:hover{color:#CBAD91}.fwa-ig .fwa-ig-handle svg{flex-shrink:0;width:14px;height:14px}"
    + ".fwa-ig .fwa-ig-wrap{overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;cursor:grab}"
    + ".fwa-ig .fwa-ig-wrap::-webkit-scrollbar{display:none}.fwa-ig .fwa-ig-wrap:active{cursor:grabbing}"
    + ".fwa-ig .fwa-ig-track{display:flex;gap:20px;width:max-content;padding-right:48px;margin:0}"
    + ".fwa-ig .fwa-ig-card{display:block;scroll-snap-align:start;width:280px;min-width:280px;text-decoration:none;color:inherit;-webkit-user-drag:none}"
    + ".fwa-ig .fwa-ig-img{display:block;position:relative;width:100%;height:350px;border-radius:20px;overflow:hidden;margin:0 0 16px;background:#E9E9ED}"
    + ".fwa-ig .fwa-ig-img img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;transition:transform .5s ease;border:0;margin:0}"
    + ".fwa-ig .fwa-ig-card:hover .fwa-ig-img img{transform:scale(1.04)}"
    + ".fwa-ig .fwa-ig-icon{position:absolute;top:12px;left:12px;width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.7);background:rgba(255,255,255,.15);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center}"
    + ".fwa-ig .fwa-ig-icon svg{width:15px;height:15px}"
    + ".fwa-ig .fwa-ig-cap{font-size:11px;font-weight:400;letter-spacing:.06em;color:#3A3A3C;line-height:1.65;text-transform:uppercase;margin:0}"
    + "@media (max-width:768px){.fwa-ig{padding:60px 0 60px 20px}.fwa-ig .fwa-ig-head{padding-right:20px;flex-direction:column;align-items:flex-start;gap:20px}.fwa-ig .fwa-ig-card{width:220px;min-width:220px}.fwa-ig .fwa-ig-img{height:275px}.fwa-ig .fwa-ig-track{padding-right:20px}}";

  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function short(c){
    var s = String(c || '').replace(/https?:\/\/\S+/g, ' ').replace(/#[^\s#]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (s.length <= 96) return s;
    s = s.slice(0, 97); var cut = s.lastIndexOf(' ');
    return s.slice(0, cut > 40 ? cut : 96).replace(/[\s.,;:!?]+$/, '') + '...';
  }
  function card(p){
    var z = p.sizes || {}, md = (z.medium || {}).mediaUrl || (z.small || {}).mediaUrl || '';
    if (!POST.test(p.permalink || '') || !IMG.test(md)) return '';
    var cap = short(p.prunedCaption || p.caption || ''), alt = p.altText || ('Fly with Andreea on Instagram' + (cap ? ': ' + cap : ''));
    var ws = [], seen = {};
    ['small', 'medium', 'large'].forEach(function(k){ var x = z[k] || {}; if (/^https:/.test(x.mediaUrl || '') && IMG.test(x.mediaUrl) && x.width > 0 && !seen[x.width]) { seen[x.width] = 1; ws.push(esc(x.mediaUrl) + ' ' + Math.round(x.width) + 'w'); } });
    var set = ws.length > 1 ? ' srcset="' + ws.join(', ') + '" sizes="(max-width: 768px) 220px, 280px"' : '';
    return '<a class="fwa-ig-card" href="' + esc(p.permalink) + '" target="_blank" rel="noopener"><span class="fwa-ig-img"><img src="' + esc(md) + '"' + set + ' alt="' + esc(alt) + '" loading="lazy" draggable="false">' + ICON + '</span>' + (cap ? '<p class="fwa-ig-cap">' + esc(cap) + '</p>' : '') + '</a>';
  }
  function cards(posts){
    var out = '', n = 0;
    for (var i = 0; i < (posts || []).length && n < MAX; i++) { var h = card(posts[i] || {}); if (h) { out += h; n++; } }
    return n ? out : '';
  }

  function start(){
    if (document.querySelector('.insta-section, .fwa-ig')) return;          /* the homepages have their own */
    var first = cards(SAVED); if (!first) return;
    var lang = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2).toLowerCase(), t = TEXT[lang] || TEXT.en;
    if (!document.getElementById('fwa-ig-css')) { var st = document.createElement('style'); st.id = 'fwa-ig-css'; st.textContent = CSS; document.head.appendChild(st); }
    if (!document.querySelector('link[href*="family=Cinzel"],link[href*="cinzel-latin"]')) { var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&display=swap'; document.head.appendChild(lk); }
    var sec = document.createElement('section');
    sec.className = 'fwa-ig'; sec.setAttribute('aria-label', 'Instagram'); sec.setAttribute('data-nosnippet', '');
    sec.innerHTML = '<div class="fwa-ig-head"><div><p class="fwa-ig-eyebrow">' + esc(t[0]) + '</p><div class="fwa-ig-title" role="heading" aria-level="2">' + esc(t[1]) + ' <em>' + esc(t[2]) + '</em></div></div>'
      + '<a class="fwa-ig-handle" href="' + PROFILE + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> ' + HANDLE + '</a></div>'
      + '<div class="fwa-ig-wrap"><div class="fwa-ig-track">' + first + '</div></div>';
    var foots = document.querySelectorAll('body > footer'), foot = foots[foots.length - 1];
    if (!foot) { var all = [].filter.call(document.querySelectorAll('footer'), function(f){ return !f.closest('dialog,[role="dialog"],[aria-modal="true"]'); }); foot = all[all.length - 1]; }
    if (foot && foot.parentNode) foot.parentNode.insertBefore(sec, foot); else document.body.appendChild(sec);

    var wrap = sec.querySelector('.fwa-ig-wrap'), track = sec.querySelector('.fwa-ig-track');
    function gone(){ var c = this.closest('.fwa-ig-card'); if (c) c.remove(); if (!track.querySelector('.fwa-ig-card')) sec.remove(); }
    function watch(){ var im = track.querySelectorAll('img'); for (var k = 0; k < im.length; k++) im[k].addEventListener('error', gone); }
    function show(d){ var h = cards(d && d.posts); if (h && track.innerHTML !== h) { track.innerHTML = h; watch(); } }
    watch();
    /* newer posts: once every 12 hours per visitor, the same saved copy as the homepage */
    var asked = false;
    function load(){
      if (asked) return; asked = true;
      if (!window.fetch) return;
      fetch('/instagram/posts.json', { cache: 'no-cache' }).then(function(r){ if (!r.ok) throw 0; return r.json(); }).then(show).catch(function(){});
    }
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function(en){ for (var i = 0; i < en.length; i++) if (en[i].isIntersecting) { io.disconnect(); load(); break; } }, { rootMargin: '600px 0px' }); io.observe(sec); }
    else load();
    /* drag the row with the mouse; a drag does not open a post */
    var down = false, x0 = 0, s0 = 0, moved = false;
    wrap.addEventListener('mousedown', function(e){ down = true; moved = false; x0 = e.pageX; s0 = wrap.scrollLeft; });
    window.addEventListener('mouseup', function(){ down = false; });
    wrap.addEventListener('mouseleave', function(){ down = false; });
    wrap.addEventListener('mousemove', function(e){ if (!down) return; var dx = e.pageX - x0; if (Math.abs(dx) > 6) moved = true; if (moved) { e.preventDefault(); wrap.scrollLeft = s0 - dx; } });
    wrap.addEventListener('click', function(e){ if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    wrap.addEventListener('dragstart', function(e){ e.preventDefault(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
