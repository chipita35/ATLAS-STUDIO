/* MapLab · plus.js : toutes les améliorations du site (idées S1 à S275 et S441 à S470, sauf les pages en plus).
   Chargé à la fin de index.html. Tout est optionnel : si un fichier manque, la partie concernée ne s'affiche pas.
   Fichiers lus (mis à jour par le bot ou le panel admin) :
   live.json (classement, idées, sondage, staff dispo, sorties, patch notes, astuces, testeurs),
   theme.json (thème du mois), maintenance.json, annonces.json, faq.json, site.json (textes, bandeau, sections). */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const EN = () => document.documentElement.lang === 'en';
  const T = (fr, en) => (EN() && en) ? en : fr;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
                  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const getJson = (f) => fetch(f, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.anim === 'off';
  const DISCORD = ($('a.discord[href^="http"]') || {}).href || 'https://discord.gg/';
  const GUILD_ID = '1579132269212336168';

  /* ---------------- styles ---------------- */
  const css = `
  .skip{position:absolute;left:-999px;top:8px;z-index:9999;background:var(--or);color:#fff;padding:10px 16px;border-radius:10px;font-weight:700}
  .skip:focus{left:8px}
  .nav{transition:transform .3s}.nav.hide{transform:translateY(-100%)}
  html{scroll-padding-top:84px}
  .a11y-btn{position:fixed;left:14px;bottom:14px;z-index:60;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);font-weight:800;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25)}
  .a11y{position:fixed;left:14px;bottom:66px;z-index:61;width:min(300px,calc(100vw - 28px));padding:16px;border-radius:16px;background:var(--card);border:1px solid var(--line);box-shadow:0 12px 40px rgba(0,0,0,.35)}
  .a11y h4{margin:0 0 10px}.a11y .row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.a11y button{padding:7px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}
  .a11y button[aria-pressed=true]{border-color:var(--or);color:var(--or)}
  :root[data-big]{font-size:118%}:root[data-big] body{font-size:118%}
  :root[data-contrast]{--mute:#E6E6EE;--line:#8A8A96}:root[data-contrast][data-theme=light]{--mute:#1A1A1A;--line:#444}
  :root[data-dys] body{font-family:"OpenDyslexic","Comic Sans MS","Verdana",sans-serif!important;letter-spacing:.04em;word-spacing:.12em;line-height:1.75}
  :root[data-accent=bleu]{--or:#4F8CFF;--or2:#9CC0FF}:root[data-accent=rose]{--or:#F2559B;--or2:#FF9CC8}
  .orbit-prog{position:fixed;right:10px;top:50%;transform:translateY(-50%);width:6px;height:140px;border-radius:9px;background:var(--line);z-index:40;opacity:.7}
  .orbit-prog i{position:absolute;left:50%;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:var(--or);box-shadow:0 0 12px var(--or)}
  @media (max-width:760px){.orbit-prog{display:none}}
  .ml-banner{position:relative;z-index:55;padding:10px 46px 10px 16px;text-align:center;font-weight:600;background:linear-gradient(90deg,var(--or),var(--or2));color:#1a0d05}
  .ml-banner button{position:absolute;right:10px;top:50%;transform:translateY(-50%);border:0;background:none;font-size:20px;cursor:pointer;color:inherit}
  .ml-banner.maint{background:#E0486A;color:#fff}
  .reply-now{display:inline-flex;align-items:center;gap:8px;margin:0 0 14px;padding:6px 12px;border-radius:999px;background:var(--card);border:1px solid var(--line);font-size:14px}
  .reply-now i{width:9px;height:9px;border-radius:50%;background:#3DDC97}.reply-now.off i{background:#F2B134}
  .maps-tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 18px}
  .maps-tools input,.maps-tools select{padding:9px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink)}
  .maps-tools input{flex:1 1 200px}.chips{display:flex;flex-wrap:wrap;gap:6px}
  .chips button,.maps-tools .vbtn{padding:7px 12px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;font-size:13px}
  .chips button[aria-pressed=true],.maps-tools .vbtn[aria-pressed=true]{background:var(--or);border-color:var(--or);color:#fff}
  .maps-count{color:var(--mute);font-size:14px}
  #maps-grid.list{grid-template-columns:1fr!important}#maps-grid.list .map{display:grid;grid-template-columns:min(220px,38%) 1fr}
  .map .bdg{position:absolute;top:10px;left:10px;display:flex;gap:6px;z-index:2}.map .pic{position:relative}
  .map .bdg span{padding:3px 9px;border-radius:999px;font-size:12px;font-weight:700;background:var(--or);color:#fff}
  .map .bdg .coeur{background:#E0486A}.map .bdg .week{background:#4F8CFF}
  .map .meta{display:flex;flex-wrap:wrap;gap:6px 14px;color:var(--mute);font-size:13px;margin:6px 0}
  .skel{border-radius:18px;min-height:280px;background:linear-gradient(90deg,var(--card) 25%,var(--line) 50%,var(--card) 75%);background-size:300% 100%;animation:sk 1.4s infinite}
  @keyframes sk{to{background-position:-150% 0}}
  .xtra{margin-top:16px;display:flex;flex-wrap:wrap;gap:8px}.xtra button,.xtra a{padding:8px 14px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;text-decoration:none;font-size:14px}
  .qr{margin-top:12px;padding:12px;background:#fff;border-radius:12px;display:inline-block}
  .sim-maps{margin-top:18px}.sim-maps h4{margin:0 0 8px}.sim-maps .row{display:flex;gap:10px;overflow-x:auto}
  .sim-maps button{flex:0 0 160px;text-align:left;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);padding:8px;cursor:pointer}
  .sim-maps img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px}
  .mini{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px}
  .mini .card{padding:20px;border-radius:18px;background:var(--card);border:1px solid var(--line)}
  .mini .card h3{margin:0 0 10px;font-size:18px}.mini ol,.mini ul{margin:0;padding-left:20px;color:var(--mute)}
  .mini li{margin:4px 0}.mini .card p{color:var(--mute);margin:6px 0}
  .acc details{border:1px solid var(--line);border-radius:14px;background:var(--card);margin:0 0 10px;padding:12px 16px}
  .acc summary{cursor:pointer;font-weight:700}.acc details p,.acc details li{color:var(--mute)}
  .acc pre{white-space:pre-wrap;background:var(--bg);padding:12px;border-radius:10px;font-size:13px;overflow:auto}
  .form-steps{grid-column:1/-1;display:flex;gap:6px;align-items:center;margin:0 0 6px}
  .form-steps span{flex:1;height:6px;border-radius:9px;background:var(--line)}.form-steps span.on{background:var(--or)}
  .form-steps b{font-size:13px;color:var(--mute);margin-left:8px;white-space:nowrap}
  .xf{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:14px}
  .xf .full{grid-column:1/-1}.xf fieldset{border:1px solid var(--line);border-radius:14px;padding:10px 14px}
  .xf legend{padding:0 6px;font-weight:600}.xf .opts{display:flex;flex-wrap:wrap;gap:8px}
  .xf .opts label{display:flex;gap:6px;align-items:center;font-size:14px;padding:6px 10px;border:1px solid var(--line);border-radius:999px;cursor:pointer}
  .xf .themes{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px}
  .xf .themes label{display:block;text-align:center;padding:12px 6px;border-radius:12px;border:2px solid var(--line);cursor:pointer;font-size:13px}
  .xf .themes input{display:none}.xf .themes label:has(input:checked){border-color:var(--or)}
  .xf .themes .ic{font-size:28px;display:block}
  .help{display:inline-grid;place-items:center;width:18px;height:18px;margin-left:6px;border-radius:50%;background:var(--line);font-size:11px;cursor:help}
  .pre-tools{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}.pre-tools button{padding:7px 12px;border-radius:10px;border:1px dashed var(--line);background:none;color:var(--mute);cursor:pointer}
  .recap{max-width:560px;width:calc(100% - 24px);border:1px solid var(--line);border-radius:18px;background:var(--card);color:var(--ink);padding:22px}
  .recap::backdrop{background:rgba(0,0,0,.6)}.recap dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px}.recap dt{color:var(--mute)}
  .recap dd{margin:0;white-space:pre-wrap;word-break:break-word}.recap .go{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:18px}
  .recap .go button{padding:10px 16px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}.recap .go .main{background:var(--or);border-color:var(--or);color:#fff}
  .trust{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:18px 0}
  .trust .k{padding:18px;border-radius:16px;background:var(--card);border:1px solid var(--line);text-align:center}.trust .k b{display:block;font-size:30px;color:var(--or)}
  .trust .k span{color:var(--mute);font-size:14px}
  .stars-cta{display:inline-flex;gap:6px;align-items:center;margin-left:10px;color:var(--or);font-weight:700;font-size:14px}
  .avis-filter{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}
  .live-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px}
  .live-grid .card{padding:18px;border-radius:18px;background:var(--card);border:1px solid var(--line)}
  .live-grid h3{margin:0 0 10px;font-size:17px}.live-grid ol,.live-grid ul{margin:0;padding-left:20px}.live-grid li{margin:3px 0}
  .live-grid .muted{color:var(--mute);font-size:14px}
  .widget{width:100%;height:420px;border:0;border-radius:16px}
  .tip-box{margin:18px 0;padding:14px 18px;border-left:4px solid var(--or);border-radius:10px;background:var(--card)}
  .gsearch{position:fixed;inset:0;z-index:90;display:grid;place-items:start center;padding-top:10vh;background:rgba(0,0,0,.55)}
  .gsearch .box{width:min(640px,calc(100% - 24px));background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px}
  .gsearch input{width:100%;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-size:16px}
  .gsearch a{display:block;padding:10px 12px;border-radius:10px;color:var(--ink);text-decoration:none}.gsearch a:hover,.gsearch a:focus{background:var(--bg)}
  .gsearch small{color:var(--mute)}
  .sitemap{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:center;margin:10px 0;font-size:14px}.sitemap a{color:var(--mute)}
  .helpful{display:flex;gap:8px;align-items:center;margin-top:8px;font-size:13px;color:var(--mute)}.helpful button{border:1px solid var(--line);background:none;border-radius:8px;padding:2px 8px;cursor:pointer;color:var(--ink)}
  #snow,#fx{position:fixed;inset:0;pointer-events:none;z-index:45}
  :root[data-saison=ete] .hero{background-image:linear-gradient(180deg,#2a0f3a 0%,#7a2b3c 55%,#ff8a3d 100%)!important}
  :root[data-saison=halloween]{--or:#FF7A1A;--or2:#B57BFF}
  .egg{position:fixed;inset:0;z-index:95;display:grid;place-items:center;pointer-events:none}
  .egg svg{width:min(60vw,360px);animation:egg 2.2s ease-in-out forwards}
  @keyframes egg{0%{transform:scale(.2) rotate(-180deg);opacity:0}40%{transform:scale(1.2) rotate(10deg);opacity:1}100%{transform:scale(6) rotate(30deg);opacity:0}}
  .phone-sim{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:20px;align-items:start}
  .phone{width:230px;height:440px;margin:auto;border-radius:34px;border:8px solid #222;background:linear-gradient(160deg,#1b2140,#3a1d3a);padding:34px 14px 14px;display:grid;grid-template-columns:repeat(3,1fr);align-content:start;gap:12px}
  .phone div{text-align:center;font-size:11px;color:#fff}.phone div b{display:grid;place-items:center;width:46px;height:46px;margin:0 auto 4px;border-radius:14px;font-size:22px;background:rgba(255,255,255,.12)}
  .hud{position:relative;height:200px;border-radius:16px;overflow:hidden;background:url('fonds/minimal-pc.png') center/cover,#222}
  .hud .bars{position:absolute;left:16px;bottom:16px;width:200px}.hud .bar{height:12px;border-radius:9px;margin:6px 0;background:rgba(0,0,0,.4);overflow:hidden}
  .hud .bar i{display:block;height:100%}.hud .who{position:absolute;left:16px;top:14px;padding:6px 10px;border-radius:10px;background:rgba(0,0,0,.5);color:#fff;font-weight:700;font-size:13px}
  .hud .money{position:absolute;right:16px;top:14px;padding:6px 10px;border-radius:10px;background:rgba(0,0,0,.5);color:#fff;font-weight:700}
  @media print{.nav,.a11y-btn,.orbit-prog,#mascot,.ml-banner,footer,#fab,#totop,.hero,section:not(#tarifs){display:none!important}#tarifs{display:block!important;background:#fff!important;color:#000!important}#tarifs *{color:#000!important}}
  @media (max-width:760px){.reveal,.map,.card{transition-duration:.25s!important}}
  .wall{display:flex;flex-wrap:wrap;gap:8px}.wall span{padding:6px 12px;border-radius:999px;background:var(--card);border:1px solid var(--line);font-size:14px}
  @media (max-width:760px){.nav .s-btn{display:none}}
  .pre .xf input[type=checkbox],.pre .xf input[type=radio]{width:auto!important;height:auto!important;min-height:0!important;padding:0!important;margin:0!important;flex:none;accent-color:var(--or)}
  .pre .xf input[type=color]{width:46px!important;height:38px!important;padding:2px!important;flex:none;border-radius:10px}
  .pre .xf .opts label{flex-direction:row!important}.pre .xf > label.ck{display:flex!important;flex-direction:row!important;align-items:center;gap:8px}
  .pre .xf .opts{flex-direction:row}
  #simulateurs .mini label{display:flex;flex-direction:column;gap:6px;margin:10px 0;color:var(--mute);font-size:14px}
  #simulateurs select{padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}
  #simulateurs .phone-sim{align-items:start}
  .totop-pct{font-size:10px;position:absolute;bottom:-16px;left:0;right:0;text-align:center;color:var(--mute)}
  `;
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));

  /* ---------------- S24 lien « aller au contenu » · S26 images paresseuses · S469 couleur du navigateur ---------------- */
  const main = $('#services') || $('main') || $('section');
  if (main) { main.id = main.id || 'contenu'; const s = el('a', 'skip', T('Aller au contenu', 'Skip to content')); s.href = '#' + main.id; document.body.prepend(s); }
  const lazy = () => $$('img:not([loading])').forEach(i => { i.loading = 'lazy'; i.decoding = 'async'; });
  lazy(); new MutationObserver(lazy).observe(document.body, { childList: true, subtree: true });
  let meta = $('meta[name="theme-color"]'); if (!meta) { meta = el('meta'); meta.name = 'theme-color'; document.head.append(meta); }
  meta.content = '#0B0B0D';

  /* ---------------- S18-S21 accessibilité : couleur d'accent, gros texte, contraste, dyslexie ---------------- */
  const root = document.documentElement, A = store.get('ml-a11y', {});
  const applyA = () => {
    for (const k of ['big', 'contrast', 'dys']) A[k] ? root.setAttribute('data-' + k, '') : root.removeAttribute('data-' + k);
    A.accent && A.accent !== 'orange' ? root.dataset.accent = A.accent : delete root.dataset.accent;
  };
  applyA();
  const aBtn = el('button', 'a11y-btn', 'Aa'); aBtn.type = 'button'; aBtn.setAttribute('aria-label', T('Accessibilité', 'Accessibility'));
  const panel = el('div', 'a11y'); panel.hidden = true;
  panel.innerHTML = `<h4>${T('Confort de lecture', 'Reading comfort')}</h4>
    <div class="row" data-k="accent"><button data-v="orange">🟠</button><button data-v="bleu">🔵</button><button data-v="rose">🩷</button></div>
    <div class="row"><button data-t="big">${T('Texte plus grand', 'Bigger text')}</button><button data-t="contrast">${T('Contraste élevé', 'High contrast')}</button>
    <button data-t="dys">${T('Police dyslexie', 'Dyslexia font')}</button></div>`;
  const syncA = () => {
    $$('[data-t]', panel).forEach(b => b.setAttribute('aria-pressed', !!A[b.dataset.t]));
    $$('[data-v]', panel).forEach(b => b.setAttribute('aria-pressed', (A.accent || 'orange') === b.dataset.v));
  };
  panel.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) A[b.dataset.t] = !A[b.dataset.t]; if (b.dataset.v) A.accent = b.dataset.v;
    store.set('ml-a11y', A); applyA(); syncA();
  });
  aBtn.addEventListener('click', () => { panel.hidden = !panel.hidden; syncA(); });
  document.body.append(aBtn, panel);

  /* ---------------- S7 menu qui se cache · S5 planète qui suit le défilement · S448 % lu ---------------- */
  const nav = $('.nav'); let lastY = scrollY;
  const prog = el('div', 'orbit-prog'); const dot = el('i'); prog.append(dot); document.body.append(prog);
  const totop = $('#totop'); let pct = null;
  if (totop) pct = { set textContent(v) { totop.title = v + ' ' + T('lu', 'read'); } };
  addEventListener('scroll', () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    if (nav && !panel.contains(document.activeElement)) nav.classList.toggle('hide', y > lastY && y > 300);
    lastY = y;
    const p = h > 0 ? y / h : 0; dot.style.top = `calc(${p * 100}% - 7px)`;
    if (pct) pct.textContent = Math.round(p * 100) + ' %';
  }, { passive: true });

  /* ---------------- S3 parallaxe légère sur le logo du haut ---------------- */
  const heroLogo = $('.hero svg, .hero img');
  if (heroLogo && matchMedia('(pointer:fine)').matches) addEventListener('mousemove', e => {
    if (reduce()) return;
    const x = (e.clientX / innerWidth - .5) * 14, y = (e.clientY / innerHeight - .5) * 14;
    heroLogo.style.transform = `translate(${x}px,${y}px)`;
  }, { passive: true });

  /* ---------------- S15 easter egg : taper « maplab » ---------------- */
  let typed = '';
  addEventListener('keydown', e => {
    if (e.target.closest('input,textarea,select')) return;
    typed = (typed + e.key.toLowerCase()).slice(-6);
    if (typed === 'maplab' && !reduce()) {
      const d = el('div', 'egg'); d.innerHTML = '<svg viewBox="0 0 120 120"><use href="#mark"/></svg>';
      document.body.append(d); setTimeout(() => d.remove(), 2300);
    }
  });

  /* ---------------- S10-S13 thèmes de saison (theme.json, sinon selon le mois) ---------------- */
  const snow = (emoji) => {
    if (reduce()) return;
    const c = el('canvas'); c.id = 'snow'; document.body.append(c);
    const x = c.getContext('2d'); let W, H;
    const size = () => { W = c.width = innerWidth; H = c.height = innerHeight; }; size(); addEventListener('resize', size);
    const flakes = Array.from({ length: emoji ? 18 : 70 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 1 + Math.random() * 3, s: .4 + Math.random() }));
    const loop = () => {
      x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(255,255,255,.8)'; x.font = '22px serif';
      for (const f of flakes) {
        f.y += f.s; f.x += Math.sin(f.y / 40) * .4; if (f.y > H) { f.y = -10; f.x = Math.random() * W; }
        if (emoji) x.fillText(emoji, f.x, f.y); else { x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill(); }
      }
      if (document.visibilityState === 'visible') requestAnimationFrame(loop); else setTimeout(() => requestAnimationFrame(loop), 1000);
    };
    loop();
  };
  const fireworks = () => {
    if (reduce()) return;
    const c = el('canvas'); c.id = 'fx'; document.body.append(c); const x = c.getContext('2d');
    c.width = innerWidth; c.height = innerHeight; let parts = [], t = 0;
    const boom = () => { const cx = Math.random() * c.width, cy = Math.random() * c.height * .5, hue = Math.random() * 360;
      for (let i = 0; i < 60; i++) { const a = Math.random() * 7, v = 1 + Math.random() * 4; parts.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 70, hue }); } };
    const loop = () => { x.clearRect(0, 0, c.width, c.height); if (t++ % 40 === 0) boom();
      parts = parts.filter(p => p.l-- > 0); for (const p of parts) { p.x += p.vx; p.y += p.vy; p.vy += .04;
        x.fillStyle = `hsla(${p.hue},100%,60%,${p.l / 70})`; x.fillRect(p.x, p.y, 3, 3); }
      if (t < 900) requestAnimationFrame(loop); else c.remove(); };
    loop();
  };
  getJson('theme.json').then(j => {
    const now = new Date(), m = now.getMonth() + 1;
    const theme = (j && j.theme) || (m === 12 ? 'noel' : m === 10 ? 'halloween' : (m === 7 || m === 8) ? 'ete' : 'normal');
    root.dataset.saison = theme;
    if (theme === 'noel') snow(); if (theme === 'halloween') snow('🦇');
    if ((m === 12 && now.getDate() === 31 && now.getHours() >= 20) || (m === 1 && now.getDate() === 1 && now.getHours() < 2)) fireworks();
  });

  /* ---------------- S35 / S258 bandeau · maintenance · S40 favicon nouveauté · S202 annonces ---------------- */
  const banner = (txt, cls, key) => {
    if (key && store.get('ml-ban-' + key, false)) return;
    const b = el('div', 'ml-banner ' + (cls || '')); b.append(el('span', null, txt));
    const x = el('button', null, '×'); x.setAttribute('aria-label', T('Fermer', 'Close'));
    x.addEventListener('click', () => { b.remove(); if (key) store.set('ml-ban-' + key, true); });
    b.append(x); document.body.prepend(b);
  };
  getJson('maintenance.json').then(j => { if (j && j.actif) banner('🛠️ ' + (j.message || T('Petite maintenance en cours.', 'Short maintenance.')), 'maint'); });
  let SITE = {};
  getJson('site.json').then(j => {
    SITE = j || {};
    const b = SITE.bandeau, now = Date.now();
    if (b && b.texte && (!b.debut || Date.parse(b.debut) <= now) && (!b.fin || Date.parse(b.fin) >= now)) banner(b.texte, '', 'b' + (b.texte.length + (b.debut || '')));
    // S251 textes modifiables : { "selecteur": "texte" }
    for (const [sel, txt] of Object.entries(SITE.textes || {})) { const e = $(sel); if (e && typeof txt === 'string') e.textContent = txt; }
    // S256 / S257 sections affichées et ordre
    for (const id of SITE.cachees || []) { const s = document.getElementById(id); if (s) s.hidden = true; }
    if (Array.isArray(SITE.ordre) && SITE.ordre.length) {
      const secs = SITE.ordre.map(id => document.getElementById(id)).filter(Boolean);
      const anchor = secs.length ? secs[0].parentNode : null;
      if (anchor) { const ref = $('footer'); for (const s of secs) anchor.insertBefore(s, ref && ref.parentNode === anchor ? ref : null); }
    }
    addFaqExtra(SITE.faq || []); addLexExtra(SITE.lexique || []);
  });
  getJson('annonces.json').then(j => {
    const list = (j && j.annonces) || []; if (!list.length) return;
    const last = list[0].date || 0, seen = store.get('ml-annonce-vue', 0);
    if (last > seen) { // S40 : petit point sur l'icône
      const ic = $('link[rel~="icon"]');
      if (ic) { const img = new Image(); img.onload = () => { const c = el('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
        x.drawImage(img, 0, 0, 64, 64); x.fillStyle = '#E0486A'; x.beginPath(); x.arc(50, 14, 12, 0, 7); x.fill();
        try { ic.href = c.toDataURL(); } catch (e) {} }; img.src = ic.href; }
    }
    liveCard(T('📢 Dernières annonces', '📢 Latest news'), ul => {
      for (const a of list.slice(0, 4)) { const li = el('li'); li.append(el('b', null, a.titre)); li.append(el('div', 'muted', (a.texte || '').slice(0, 140))); ul.append(li); }
      store.set('ml-annonce-vue', last);
    }, 'ul');
  });

  /* ---------------- S34 « On répond en ce moment » ---------------- */
  const cmd = $('#commander .wrap');
  if (cmd) {
    const now = new Date(), d = now.getDay(), h = now.getHours();
    const on = (d === 0 || d === 6) ? (h >= 10 && h < 23) : (h >= 18 && h < 23);
    const r = el('div', 'reply-now' + (on ? '' : ' off')); r.append(el('i'));
    r.append(el('span', null, on ? T('On répond en ce moment', "We're answering right now") : T('On répond surtout le soir (18h-23h) et le week-end', 'We mostly answer in the evening and at weekends')));
    const h2 = $('h2', cmd); h2 ? h2.after(r) : cmd.prepend(r);
  }

  /* ---------------- S32 plan du site dans le pied de page ---------------- */
  const foot = $('footer .wrap');
  if (foot) {
    const sm = el('nav', 'sitemap'); sm.setAttribute('aria-label', T('Plan du site', 'Site map'));
    for (const s of $$('section.band[id]')) { if (s.hidden) continue; const h = $('h2', s); if (!h) continue;
      const a = el('a', null, h.textContent.trim().slice(0, 30)); a.href = '#' + s.id; sm.append(a); }
    foot.insertBefore(sm, foot.children[2] || null);
  }

  /* ---------------- S194 recherche globale (touche / ou Ctrl+K) ---------------- */
  const openSearch = () => {
    const w = el('div', 'gsearch'); const box = el('div', 'box'); const inp = el('input'); inp.placeholder = T('Chercher dans le site…', 'Search the site…');
    const res = el('div'); box.append(inp, res); w.append(box); document.body.append(w); inp.focus();
    const close = () => w.remove();
    w.addEventListener('click', e => { if (e.target === w) close(); }); w.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    const idx = $$('section.band[id]').filter(s => !s.hidden).flatMap(s => $$('h2,h3,summary,p,li,dt', s).map(n => ({ s, n, t: n.textContent.trim() })).filter(x => x.t.length > 3));
    inp.addEventListener('input', () => {
      const q = inp.value.trim().toLowerCase(); res.replaceChildren(); if (q.length < 2) return;
      for (const x of idx.filter(x => x.t.toLowerCase().includes(q)).slice(0, 8)) {
        const a = el('a'); a.href = '#' + x.s.id; a.append(el('div', null, x.t.slice(0, 90)), el('small', null, ($('h2', x.s) || {}).textContent || ''));
        a.addEventListener('click', () => { close(); setTimeout(() => x.n.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50); }); res.append(a);
      }
    });
  };
  addEventListener('keydown', e => { if ((e.key === '/' && !e.target.closest('input,textarea')) || (e.key === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); openSearch(); } });
  const links = $('.nav .links');
  if (links) { const sb = el('button', 'theme s-btn', '🔎'); sb.type = 'button'; sb.setAttribute('aria-label', T('Rechercher', 'Search')); sb.addEventListener('click', openSearch); links.insertBefore(sb, $('#lang', links)); }

  /* ---------------- MAPS : S27 squelettes, S41-S46 filtres / recherche / tri / vue, S45 badges, S47-48 infos,
     S54 QR code, S55 partager, S56 lien direct, S58 maps similaires, S52-53 galerie clavier / doigt, S70 map de la semaine, S76 compteur ---------------- */
  const grid = $('#maps-grid');
  let MAPS = [];
  if (grid && !grid.querySelector('.map.real')) { grid.replaceChildren(...Array.from({ length: 3 }, () => el('div', 'skel'))); setTimeout(() => { if (!MAPS.length) $$('.skel', grid).forEach(s => s.remove()); }, 6000); }
  const slug = (m) => 'map-' + (m.id || (m.titre || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  const isNew = (m) => { const t = Date.parse(m.date || '') || (m.id && /^\d{17,}$/.test(m.id) ? Number(BigInt(m.id) >> 22n) + 1420070400000 : 0); return t && Date.now() - t < 14 * 864e5; };
  getJson('maps.json').then(data => {
    MAPS = (data && data.maps) || []; if (!grid || !MAPS.length) return;
    const tools = el('div', 'maps-tools');
    const q = el('input'); q.type = 'search'; q.placeholder = T('Chercher une map…', 'Search a map…');
    const sort = el('select'); sort.innerHTML = `<option value="recent">${T('Plus récentes', 'Newest')}</option><option value="pop">${T('Populaires', 'Popular')}</option><option value="az">A → Z</option>`;
    const chips = el('div', 'chips'); const tags = [...new Set(MAPS.flatMap(m => m.tags || []))].slice(0, 10);
    let tag = '';
    for (const t of ['', ...tags]) { const b = el('button', null, t || T('Toutes', 'All')); b.type = 'button'; b.setAttribute('aria-pressed', t === ''); b.dataset.t = t;
      b.addEventListener('click', () => { tag = t; $$('button', chips).forEach(x => x.setAttribute('aria-pressed', x === b)); apply(); }); chips.append(b); }
    const vg = el('button', 'vbtn', '▦'), vl = el('button', 'vbtn', '☰'); vg.type = vl.type = 'button'; vg.setAttribute('aria-label', 'Grille'); vl.setAttribute('aria-label', 'Liste');
    const setView = (l) => { grid.classList.toggle('list', l); vg.setAttribute('aria-pressed', !l); vl.setAttribute('aria-pressed', l); store.set('ml-vue', l); };
    vg.addEventListener('click', () => setView(false)); vl.addEventListener('click', () => setView(true)); setView(store.get('ml-vue', false));
    const count = el('span', 'maps-count');
    tools.append(q, sort, vg, vl, chips, count); grid.before(tools);
    const decorate = () => {
      const cards = $$('.map.real', grid); if (cards.length !== MAPS.length) return false;
      cards.forEach((c, i) => {
        if (c.dataset.dec) return; c.dataset.dec = 1; const m = MAPS[i]; c._m = m; c.dataset.i = i;
        const pic = $('.pic', c), body = $('.body', c), bd = el('div', 'bdg');
        if (isNew(m)) bd.append(el('span', null, T('Nouveau', 'New')));
        if (m.coeur) bd.append(el('span', 'coeur', T('♥ Coup de cœur', '♥ Favourite')));
        if (m.semaine) bd.append(el('span', 'week', T('⭐ Map de la semaine', '⭐ Map of the week')));
        if (bd.children.length && pic) pic.append(bd);
        const meta = el('div', 'meta');
        if (m.joueurs) meta.append(el('span', null, `👥 ${m.joueurs} ${T('joueurs max', 'max players')}`));
        if (Array.isArray(m.systemes) && m.systemes.length) meta.append(el('span', null, `⚙️ ${m.systemes.slice(0, 4).join(', ')}`));
        if (m.plateformes) meta.append(el('span', null, `🎮 ${m.plateformes}`));
        if (meta.children.length && body) $('h3', body).after(meta);
        c.addEventListener('click', e => { if (!e.target.closest('button')) history.replaceState(null, '', '#' + slug(m)); });
      });
      return true;
    };
    const apply = () => {
      decorate(); const s = q.value.trim().toLowerCase(); const cards = $$('.map.real', grid);
      const order = cards.slice().sort((a, b) => {
        const A = a._m || {}, B = b._m || {};
        if (sort.value === 'az') return (A.titre || '').localeCompare(B.titre || '');
        if (sort.value === 'pop') return (B.vues || B.likes || 0) - (A.vues || A.likes || 0) || (B.coeur ? 1 : 0) - (A.coeur ? 1 : 0);
        return (+a.dataset.i) - (+b.dataset.i);
      });
      let n = 0;
      for (const c of order) { const m = c._m || {}; const txt = [m.titre, m.description, m.texte, ...(m.tags || [])].join(' ').toLowerCase();
        const ok = (!s || txt.includes(s)) && (!tag || (m.tags || []).includes(tag)); c.hidden = !ok; n += ok; grid.append(c); }
      count.textContent = `${n} map${n > 1 ? 's' : ''}`;
    };
    q.addEventListener('input', apply); sort.addEventListener('change', apply);
    const tryDecorate = () => { if (decorate()) { apply(); openFromHash(); return true; } return false; };
    if (!tryDecorate()) { const mo = new MutationObserver(() => { if (tryDecorate()) mo.disconnect(); }); mo.observe(grid, { childList: true }); }
    // S76 compteur de maps sorties
    const lead = $('#maps-lead'); if (lead) lead.textContent += ` (${MAPS.length} map${MAPS.length > 1 ? 's' : ''})`;
  });
  const openFromHash = () => { const h = location.hash.slice(1); const m = MAPS.find(x => slug(x) === h); if (m && window.openMap) window.openMap(m); };
  addEventListener('hashchange', openFromHash);

  const mod = $('#mod');
  if (window.openMap && mod) {
    const orig = window.openMap;
    window.openMap = (m) => {
      orig(m);
      const box = $('.in', mod); if (!box) return;
      const url = location.origin + location.pathname + '#' + slug(m);
      const meta = el('div', 'meta'); meta.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px 14px;color:var(--mute);font-size:14px;margin:8px 0';
      if (m.joueurs) meta.append(el('span', null, `👥 ${m.joueurs} ${T('joueurs max', 'max players')}`));
      if (m.temps) meta.append(el('span', null, `⏱️ ${T('Créée en', 'Built in')} ${m.temps}`));
      if (m.outils) meta.append(el('span', null, `🛠️ ${T('Fait avec', 'Made with')} ${m.outils}`));
      if (m.credits) meta.append(el('span', null, `👥 ${T('Crédits', 'Credits')} : ${m.credits}`));
      if (m.plateformes) meta.append(el('span', null, `🎮 ${m.plateformes}`));
      if (meta.children.length) box.insertBefore(meta, box.children[1] || null);
      if (Array.isArray(m.systemes) && m.systemes.length) { const ul = el('ul'); for (const s of m.systemes) ul.append(el('li', null, s)); box.append(el('h4', null, T('Systèmes inclus', 'Included systems')), ul); }
      if (m.plan && /^images\/[\w.-]+$/.test(m.plan)) { const im = el('img'); im.src = m.plan; im.alt = T('Plan de la map', 'Map layout'); im.style.cssText = 'width:100%;border-radius:12px;margin-top:10px'; box.append(el('h4', null, T('Plan vu du dessus', 'Top view')), im); }
      const x = el('div', 'xtra');
      const share = el('button', null, T('🔗 Partager', '🔗 Share')); share.type = 'button';
      share.addEventListener('click', async () => { try { if (navigator.share) await navigator.share({ title: m.titre, url }); else { await navigator.clipboard.writeText(url); share.textContent = T('Lien copié !', 'Link copied!'); } } catch (e) {} });
      x.append(share);
      if (m.code) {
        const qb = el('button', null, '📱 QR code'); qb.type = 'button';
        qb.addEventListener('click', () => { if ($('.qr', box)) return; const q = el('div', 'qr'); box.append(q); loadQR().then(() => new window.QRCode(q, { text: m.code, width: 160, height: 160 })).catch(() => q.textContent = m.code); });
        x.append(qb);
      }
      box.append(x);
      // S58 maps similaires
      const sim = MAPS.filter(o => o !== m && (o.tags || []).some(t => (m.tags || []).includes(t))).slice(0, 6);
      if (sim.length) {
        const w = el('div', 'sim-maps'); w.append(el('h4', null, T('Maps similaires', 'Similar maps'))); const row = el('div', 'row');
        for (const o of sim) { const b = el('button'); b.type = 'button'; if (o.image) { const i = el('img'); i.src = o.image; i.alt = ''; b.append(i); }
          b.append(el('div', null, o.titre)); b.addEventListener('click', () => { history.replaceState(null, '', '#' + slug(o)); window.openMap(o); }); row.append(b); }
        w.append(row); box.append(w);
      }
    };
    // S52 flèches du clavier · S53 glisser au doigt
    const go = (d) => { const th = $$('.thumbs button', mod); if (th.length < 2) return; const i = th.findIndex(b => b.classList.contains('on')); th[(i + d + th.length) % th.length].click(); };
    mod.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
    let sx = null; const big = $('.big', mod);
    if (big) { big.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
      big.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); sx = null; });
      // S51 zoom au clic
      const bi = $('img', big); if (bi) { bi.style.cursor = 'zoom-in'; bi.addEventListener('click', () => { const z = bi.style.transform ? '' : 'scale(1.8)'; bi.style.transform = z; bi.style.cursor = z ? 'zoom-out' : 'zoom-in'; bi.style.transition = 'transform .25s'; }); }
    }
    mod.addEventListener('close', () => { if (location.hash.startsWith('#map-')) history.replaceState(null, '', location.pathname); });
  }
  let qrP = null;
  const loadQR = () => qrP || (qrP = new Promise((ok, ko) => { const s = el('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'; s.onload = ok; s.onerror = ko; document.head.append(s); }));

  /* ---------------- FORMULAIRE : S81 progression, S82 brouillon, S83 thème, S84 couleurs, S86-S89, S91 systèmes, S92 date,
     S93 récap, S94 numéro, S96 FAQ à côté, S97 aides, S100 rejoindre, S101-102 exemples / modèle, S104 anti-spam,
     S106 PDF, S107 rappel MP, S108-109 vocal, S113 urgence bug, S446 @ retiré ---------------- */
  const pre = $('#pre');
  if (pre) {
    const help = (txt) => { const h = el('span', 'help', '?'); h.title = txt; h.tabIndex = 0; h.setAttribute('aria-label', txt); return h; };
    const steps = el('div', 'form-steps'); for (let i = 0; i < 4; i++) steps.append(el('span')); const stepTxt = el('b'); steps.append(stepTxt);
    pre.insertBefore(steps, pre.children[1] || null);
    const join = el('div', 'pre-tools');
    const jb = el('a', null, T('👉 Pas encore sur le Discord ? Rejoins d\'abord', '👉 Not on Discord yet? Join first')); jb.href = DISCORD; jb.target = '_blank'; jb.rel = 'noopener'; jb.className = 'discord';
    const ex = el('button', null, T('📄 Voir un exemple de bonne demande', '📄 See a good request example')); ex.type = 'button';
    const tpl = el('button', null, T('📋 Remplir avec un modèle', '📋 Use a template')); tpl.type = 'button';
    join.append(jb, ex, tpl); pre.insertBefore(join, steps.nextSibling);
    const xf = el('div', 'xf');
    xf.innerHTML = `
      <fieldset class="full"><legend>${T('Le thème de ta map', 'Your map theme')}</legend><div class="themes">
        ${[['🏙️', 'Ville US'], ['🤠', 'Far west'], ['🚀', 'Futuriste'], ['🏝️', 'Plage / île'], ['❄️', 'Hiver'], ['🏚️', 'Horreur'], ['🏯', 'Asiatique'], ['✨', 'Autre']]
          .map(([i, n]) => `<label><input type="radio" name="x_theme" value="${n}"><span class="ic">${i}</span>${n}</label>`).join('')}</div></fieldset>
      <label><span>${T('Couleurs', 'Colours')}</span><div class="opts"><input type="color" name="x_c1" value="#ff6a1f"><input type="color" name="x_c2" value="#4f8cff"><input type="color" name="x_c3" value="#ffffff"></div></label>
      <label><span>${T('Joueurs prévus sur ton serveur', 'Players on your server')}</span><input name="x_joueurs" type="number" min="1" max="200" placeholder="40"></label>
      <label><span>${T('Date souhaitée', 'Wanted date')}</span><input name="x_date" type="date"></label>
      <fieldset class="full"><legend>${T('Systèmes voulus', 'Wanted systems')}</legend><div class="opts">
        ${['Téléphone', 'HUD', 'Banque', 'Métiers', 'Police', 'Permis', 'Panel admin', 'Tablette métier', 'Carte d\'identité', 'Whitelist', 'Garage / véhicules', 'Récompenses quotidiennes']
          .map(s => `<label><input type="checkbox" name="x_sys" value="${s}">${s}</label>`).join('')}</div></fieldset>
      <label class="full"><span>${T('Lien d\'inspiration (Pinterest, YouTube, TikTok…)', 'Inspiration link')}</span><input name="x_insp" type="url" placeholder="https://…"></label>
      <label class="ck"><input type="checkbox" name="x_logo"> ${T('J\'ai déjà un logo', 'I already have a logo')} <span class="help" title="${T('Mets le lien de ton logo ci-dessous (Imgur, Google Drive…)', 'Put a link to your logo below')}">?</span></label>
      <label class="ck"><input type="checkbox" name="x_base"> ${T('J\'ai une base de build', 'I have a build base')}</label>
      <label class="full"><span>${T('Liens de ton logo / de ta base (facultatif)', 'Links to your logo / base')}</span><input name="x_liens" maxlength="300" placeholder="https://imgur.com/…"></label>
      <label class="ck"><input type="checkbox" name="x_vocal"> ${T('Je veux un vocal pour expliquer', 'I want a voice call')}</label>
      <label><span>${T('Tes dispos pour un vocal', 'Your availability')}</span><input name="x_dispo" maxlength="80" placeholder="${T('Mercredi soir, samedi après-midi', 'Wednesday evening…')}"></label>
      <label><span>${T('Code de parrainage', 'Referral code')} <small>(${T('facultatif', 'optional')})</small></span><input name="x_parrain" maxlength="12" placeholder="ML-XXXXX"></label>`;
    const desc = pre.querySelector('[name=desc]');
    (desc ? desc.closest('label') : pre.lastElementChild).before(xf);
    // aides (?) sur les champs principaux
    const helps = { pseudo: T('Ton pseudo Discord exact (sans @). Ex : chipita35', 'Your exact Discord username'), budget: T('Une idée de ton budget, pour adapter le devis', 'A rough budget'),
                    delai: T('Pour quand tu en as besoin', 'When you need it'), desc: T('Explique ce que tu veux, étape par étape. Plus c\'est précis, mieux c\'est !', 'Explain what you want') };
    for (const [n, t] of Object.entries(helps)) { const f = pre.querySelector(`[name=${n}]`); const sp = f && f.closest('label') && $('span', f.closest('label')); if (sp) sp.append(help(t)); }
    // S446 : @ retiré tout seul
    const ps = pre.querySelector('[name=pseudo]');
    if (ps) ps.addEventListener('input', () => { if (ps.value.startsWith('@')) ps.value = ps.value.slice(1); });
    // S101 / S102
    const EXEMPLE = T('Exemple : « Map RP ville US pour 40 joueurs, style Los Angeles moderne, couleurs orange et bleu. Il me faut un commissariat, un hôpital, une banque, 10 maisons et un garage. Systèmes : téléphone (banque, messages, GPS) et HUD avec argent et barre de vie. J\'ai un logo (lien) et des captures du style voulu (lien). Pour fin janvier. »',
                      'Example: "US city RP map for 40 players…"');
    ex.addEventListener('click', () => alert(EXEMPLE));
    tpl.addEventListener('click', () => { if (desc && !desc.value.trim()) desc.value = T('Ce que je veux : \nLe style : \nLes lieux / systèmes : \nCe que j\'ai déjà (logo, base) : \nPour quand : ', 'What I want:\nStyle:\nPlaces / systems:\nWhat I already have:\nWhen:'); desc && desc.focus(); });
    // S82 brouillon
    const KEY = 'ml-brouillon';
    const fieldsAll = () => $$('input,select,textarea', pre).filter(f => f.name && f.type !== 'file' && f.type !== 'hidden');
    const saveDraft = () => { const d = {}; for (const f of fieldsAll()) { if (f.type === 'checkbox' || f.type === 'radio') { if (f.checked) d[f.name + ':' + f.value] = 1; } else d[f.name] = f.value; } store.set(KEY, d); };
    const draft = store.get(KEY, null);
    if (draft) for (const f of fieldsAll()) { if (f.type === 'checkbox' || f.type === 'radio') f.checked = !!draft[f.name + ':' + f.value]; else if (draft[f.name] != null) f.value = draft[f.name]; }
    // S81 progression
    const prog = () => {
      const g = (n) => { const f = pre.querySelector(`[name=${n}]`); return f && f.value.trim(); };
      const n = [g('pseudo'), pre.querySelector('[name=x_theme]:checked') || g('projet'), (desc && desc.value.trim().length > 20), g('x_joueurs') || g('x_date') || pre.querySelector('[name=x_sys]:checked')].filter(Boolean).length;
      $$('span', steps).forEach((s, i) => s.classList.toggle('on', i < n));
      stepTxt.textContent = [T('Ton pseudo', 'Your name'), T('Le thème', 'Theme'), T('Ta demande', 'Your request'), T('Les détails', 'Details'), T('✅ Prêt à envoyer', '✅ Ready')][Math.min(n, 4)];
    };
    pre.addEventListener('input', () => { saveDraft(); prog(); }); pre.addEventListener('change', () => { saveDraft(); prog(); }); prog();
    // champs en plus → envoyés au bot (data-extra lus par le script principal)
    const hidden = (name) => { let h = pre.querySelector(`input[type=hidden][data-extra="${name}"]`); if (!h) { h = el('input'); h.type = 'hidden'; h.dataset.extra = name; pre.append(h); } return h; };
    const collect = () => {
      const v = (n) => (pre.querySelector(`[name=${n}]`) || {}).value || '';
      const c = (n) => (pre.querySelector(`[name=${n}]`) || {}).checked;
      const x = {
        'Thème': (pre.querySelector('[name=x_theme]:checked') || {}).value || '',
        'Couleurs': [v('x_c1'), v('x_c2'), v('x_c3')].join(' '),
        'Joueurs prévus': v('x_joueurs'), 'Date souhaitée': v('x_date') ? new Date(v('x_date')).toLocaleDateString('fr-FR') : '',
        'Systèmes voulus': $$('[name=x_sys]:checked', pre).map(i => i.value).join(', '),
        'Inspiration': v('x_insp'), 'Logo / base': [c('x_logo') ? 'A un logo' : '', c('x_base') ? 'A une base de build' : '', v('x_liens')].filter(Boolean).join(' · '),
        'Vocal': c('x_vocal') ? 'Oui' + (v('x_dispo') ? ` (${v('x_dispo')})` : '') : '', 'Code de parrainage': v('x_parrain').toUpperCase(),
        'N° de demande': pre.dataset.num || '' };
      for (const [k, val] of Object.entries(x)) hidden(k).value = val;
      return x;
    };
    // S93 récapitulatif · S104 anti-spam · S94 numéro · S106 PDF · S107 rappel MP
    let confirmed = false;
    pre.addEventListener('submit', e => {
      if (confirmed) { confirmed = false; return; }
      const last = store.get('ml-envoi', 0);
      if (Date.now() - last < 10 * 60e3) {
        e.preventDefault(); e.stopImmediatePropagation();
        const ok = $('#pre-ok'); if (ok) ok.textContent = T(`⏳ Tu as déjà envoyé une demande. Attends ${Math.ceil((10 * 60e3 - (Date.now() - last)) / 60e3)} min ou va sur le Discord.`, '⏳ Please wait a few minutes before sending again.');
        return;
      }
      const pseudo = (pre.querySelector('[name=pseudo]') || {}).value || '', d = desc ? desc.value.trim() : '';
      if (!pseudo.trim() || !d) return; // le script principal affiche l'erreur
      e.preventDefault(); e.stopImmediatePropagation();
      pre.dataset.num = pre.dataset.num || 'ML-' + Date.now().toString(36).toUpperCase().slice(-6);
      const x = collect();
      const dlg = el('dialog', 'recap'); dlg.append(el('h3', null, T('Récapitulatif de ta demande', 'Your request')));
      const dl = el('dl');
      const rows = [['N°', pre.dataset.num], [T('Pseudo', 'Name'), pseudo], [T('Projet', 'Project'), (pre.querySelector('[name=projet]') || {}).value],
        ['Budget', (pre.querySelector('[name=budget]') || {}).value], ...Object.entries(x).filter(([k, v]) => v && k !== 'N° de demande'), [T('Demande', 'Request'), d]];
      for (const [k, v] of rows) if (v) { dl.append(el('dt', null, k), el('dd', null, v)); }
      dlg.append(dl, el('p', null, T('📬 Pense à vérifier tes MP Discord : on te répond là-bas.', '📬 Check your Discord DMs.')));
      const go = el('div', 'go'); const back = el('button', null, T('Modifier', 'Edit')); const pdf = el('button', null, T('📄 PDF', '📄 PDF')); const send = el('button', 'main', T('Envoyer', 'Send'));
      back.type = pdf.type = send.type = 'button';
      back.addEventListener('click', () => { dlg.close(); dlg.remove(); });
      pdf.addEventListener('click', () => { const w = open('', '_blank'); if (!w) return; w.document.write(`<title>Demande ${pre.dataset.num}</title><body style="font-family:sans-serif;padding:30px"><h1 style="color:#FF6A1F">MapLab</h1><h2>Demande ${pre.dataset.num}</h2>` +
        rows.filter(r => r[1]).map(([k, v]) => `<p><b>${k}</b><br>${String(v).replace(/[<&]/g, c => ({ '<': '&lt;', '&': '&amp;' }[c])).replace(/\n/g, '<br>')}</p>`).join('') + '<script>print()<\/script>'); w.document.close(); });
      send.addEventListener('click', () => { dlg.close(); dlg.remove(); confirmed = true; pre.requestSubmit(); });
      go.append(back, pdf, send); dlg.append(go); document.body.append(dlg); dlg.showModal();
    }, true);
    document.addEventListener('maplab:sent', () => {
      store.set('ml-envoi', Date.now()); store.set(KEY, null);
      const ok = $('#pre-ok'); if (ok && pre.dataset.num) ok.append(el('div', null, T(`Ton numéro de demande : ${pre.dataset.num}. 📬 Vérifie tes MP Discord !`, `Request number: ${pre.dataset.num}. Check your Discord DMs!`)));
      delete pre.dataset.num; prog();
    });
    // S96 FAQ juste à côté du formulaire
    const mini = el('details'); mini.className = 'acc'; mini.style.gridColumn = '1/-1';
    mini.innerHTML = `<summary>${T('❓ Questions fréquentes sur la commande', '❓ Order FAQ')}</summary><ul>
      <li>${T('Tu reçois toujours un devis avant de payer.', 'You always get a quote first.')}</li>
      <li>${T('Paiement : 50 % au début, le reste à la livraison (PayPal, PixPay, Apple Pay).', '50% deposit, the rest on delivery.')}</li>
      <li>${T('2 modifications offertes et 14 jours de garantie bug.', '2 free changes and 14 days bug warranty.')}</li>
      <li>${T('Ton ticket s\'ouvre tout seul sur le Discord : reste connecté !', 'Your ticket opens on Discord.')}</li></ul>`;
    pre.append(mini);
  }
  // S113 urgence + S112 vidéo du bug
  const bugf = $('#bugf');
  if (bugf && !bugf.querySelector('[data-extra]')) {
    const lab = el('label'); lab.innerHTML = `<span>${T('Urgence', 'Urgency')}</span><select data-extra="Urgence du bug"><option>${T('Normal', 'Normal')}</option><option>${T('Gênant', 'Annoying')}</option><option>${T('Bloquant (le serveur ne marche plus)', 'Blocking')}</option></select>`;
    const vid = el('label'); vid.innerHTML = `<span>${T('Lien d\'une vidéo du bug (facultatif)', 'Bug video link')}</span><input data-extra="Vidéo du bug" type="url" placeholder="https://youtu.be/…">`;
    const ref = bugf.querySelector('button'); (ref ? ref.closest('div') || ref : bugf.lastChild).before(lab, vid);
  }

  /* ---------------- CONFIANCE : S126 étoiles près de Commander, S127 filtre des avis, S130 client vérifié, S133-S135 chiffres,
     S136-S137 engagements, S146-S149 histoire et valeurs, S150-S155 mentions légales / confidentialité / propriété ---------------- */
  getJson('avis.json').then(j => {
    const avis = (j && j.avis) || []; if (!avis.length) return;
    const moy = avis.reduce((t, a) => t + (a.note || 0), 0) / avis.length;
    for (const b of $$('a[href="#commander"].btn, .cta')) { if (b.querySelector('.stars-cta')) continue; const s = el('span', 'stars-cta', `★ ${moy.toFixed(1).replace('.', ',')}`); s.title = `${avis.length} avis`; b.after(s); break; }
    const sec = $('#avis .wrap'); const list = sec && $$('.review, .avis-card, article', sec);
    const types = [...new Set(avis.map(a => a.type || a.commande).filter(Boolean))];
    if (sec && types.length > 1 && list.length) {
      const f = el('div', 'avis-filter chips');
      for (const t of ['', ...types]) { const b = el('button', null, t || T('Tous', 'All')); b.type = 'button'; b.setAttribute('aria-pressed', !t);
        b.addEventListener('click', () => { $$('button', f).forEach(x => x.setAttribute('aria-pressed', x === b)); list.forEach(c => c.hidden = t && !c.textContent.includes(t)); }); f.append(b); }
      list[0].parentNode.before(f);
    }
  });
  const trustSec = () => {
    const s = el('section', 'band'); s.id = 'confiance';
    s.innerHTML = `<div class="wrap"><h2>${T('Pourquoi nous faire confiance', 'Why trust us')}</h2>
      <div class="trust" id="trust-k"></div>
      <div class="mini">
        <div class="card"><h3>🤝 ${T('Nos engagements', 'Our promises')}</h3><ul><li>${T('Un devis clair avant de commencer', 'A clear quote first')}</li><li>${T('Une capture d\'avancement chaque semaine', 'Weekly progress')}</li><li>${T('2 modifications offertes', '2 free changes')}</li><li>${T('14 jours de garantie bug', '14-day bug warranty')}</li><li>${T('On prévient avant tout retard', 'We warn before any delay')}</li></ul></div>
        <div class="card"><h3>🪐 ${T('Notre histoire', 'Our story')}</h3><p>${T('MapLab est né d\'une passion pour le RP Fortnite. D\'abord Atlas Studio, le studio a pris le nom MapLab : un labo où on fabrique des maps. Le M en orbite, c\'est l\'idée qu\'on fait tourner vos mondes.', 'MapLab was born from a passion for Fortnite RP.')}</p>
          <p><b>${T('Nos valeurs', 'Values')} :</b> ${T('Qualité · Écoute · Créativité', 'Quality · Listening · Creativity')}</p><p>${T('Studio jeune et motivé, et on l\'assume 💪', 'Young and motivated studio 💪')}</p></div>
        <div class="card"><h3>🚫 ${T('Ce qu\'on ne fait pas', 'What we don\'t do')}</h3><ul><li>${T('Copier les maps d\'autres créateurs', 'Copy other creators\' maps')}</li><li>${T('Des maps qui trichent avec les règles d\'Epic (fausse XP…)', 'Maps that break Epic rules')}</li><li>${T('Demander un paiement hors ticket', 'Ask for payment outside a ticket')}</li><li>${T('Promettre des délais impossibles', 'Promise impossible deadlines')}</li></ul></div>
      </div>
      <div class="acc" style="margin-top:18px">
        <details><summary>📜 ${T('Mentions légales', 'Legal notice')}</summary><p>${T('MapLab est un studio indépendant de création de maps Fortnite (UEFN). Studio non affilié à Epic Games : Fortnite est une marque d\'Epic Games, Inc. Contact : par ticket sur notre Discord. Site hébergé par GitHub Pages (GitHub, Inc.).', 'Independent studio, not affiliated with Epic Games.')}</p></details>
        <details><summary>🔒 ${T('Confidentialité', 'Privacy')}</summary><p>${T('Le site ne dépose pas de cookies de pub. Tes préférences (thème, langue, brouillon) restent dans ton navigateur. Le formulaire envoie ta demande sur notre Discord (pseudo, demande, image). On garde l\'historique de tes commandes pour le suivi et les factures. Tu peux demander à voir ou supprimer tes données par ticket.', 'No ad cookies. Ask by ticket to see or delete your data.')}</p></details>
        <details><summary>📦 ${T('À qui sont les fichiers livrés ?', 'Who owns the delivered files?')}</summary><p>${T('Une fois payée, la map ou le système t\'appartient : tu peux l\'utiliser et le modifier pour ton serveur. Tu ne peux pas le revendre tel quel. MapLab peut réutiliser ses propres bouts de code génériques.', 'Once paid, it\'s yours for your server.')}</p></details>
        <details><summary>📸 ${T('Et les captures de ta map ?', 'And screenshots of your map?')}</summary><p>${T('On montre ta création (site, TikTok) seulement si tu dis oui à la livraison. Tu peux la retirer quand tu veux avec /fidelite realisations sur le Discord.', 'Only if you say yes.')}</p></details>
        <details><summary>✅ ${T('Règles des créateurs Epic', 'Epic creator rules')}</summary><p>${T('Toutes nos maps respectent les', 'All our maps follow the')} <a href="https://legal.epicgames.com/fortnite/developer-rules" target="_blank" rel="noopener">${T('règles des développeurs Fortnite', 'Fortnite Developer Rules')}</a>.</p></details>
      </div></div>`;
    return s;
  };
  const avisSec = $('#avis');
  if (avisSec) avisSec.after(trustSec());

  /* ---------------- live.json : S133-S135 chiffres, S201 widget Discord, S203-S206 classements, S211 sorties,
     S181 patch notes, S216 testeurs, S222 messages du jour ---------------- */
  let liveWrap = null;
  const liveSection = () => {
    if (liveWrap) return liveWrap;
    const s = el('section', 'band'); s.id = 'communaute'; s.style.background = 'var(--bg2)';
    s.innerHTML = `<div class="wrap"><h2>${T('La communauté en direct', 'Live community')}</h2><p class="lead">${T('Ce qui se passe sur le Discord, mis à jour tout seul.', 'What happens on Discord, updated automatically.')}</p><div class="live-grid"></div></div>`;
    ($('#faq') || $('footer')).before(s); liveWrap = $('.live-grid', s); return liveWrap;
  };
  const liveCard = (title, fill, tag = 'ol') => { const c = el('div', 'card'); c.append(el('h3', null, title)); const l = el(tag); fill(l, c); if (l.children.length || c.children.length > 1) { c.append(l); liveSection().append(c); } };
  getJson('live.json').then(L => {
    if (!L) return;
    const k = $('#trust-k');
    getJson('stats.json').then(S => {
      S = S || {};
      const items = [[S.clients, T('clients satisfaits', 'happy clients')], [S.livrees, T('projets livrés', 'delivered projects')],
                     [L.a_l_heure != null ? L.a_l_heure + ' %' : null, T('livrés à temps', 'on time')], [L.reponse || null, T('temps de réponse moyen', 'average reply time')]];
      if (k) for (const [v, l] of items) if (v != null && v !== '') { const d = el('div', 'k'); d.append(el('b', null, v), el('span', null, l)); k.append(d); }
    });
    if (Array.isArray(L.classement) && L.classement.length) liveCard(T('🏆 Classement des niveaux', '🏆 Level ranking'), ol => { for (const p of L.classement) ol.append(el('li', null, `${p.nom} · ${T('niveau', 'level')} ${p.niveau}`)); });
    if (Array.isArray(L.sondage) && L.sondage.length) liveCard(T('📊 Sondage du mois', '📊 Poll of the month'), ul => { for (const p of L.sondage) ul.append(el('li', null, typeof p === 'string' ? p : p.titre || '')); }, 'ul');
    if (Array.isArray(L.idees) && L.idees.length) liveCard(T('💡 Idées de systèmes', '💡 System ideas'), ul => { for (const p of L.idees.slice(0, 6)) ul.append(el('li', null, p)); }, 'ul');
    if (Array.isArray(L.staff) && L.staff.length) liveCard(T('🟢 Le staff dispo', '🟢 Staff available'), ul => { for (const p of L.staff) ul.append(el('li', null, `${p.statut === 'dispo' ? '🟢' : '🟠'} ${p.nom}`)); }, 'ul');
    if (Array.isArray(L.sorties) && L.sorties.length) liveCard(T('🚀 Prochaines sorties', '🚀 Upcoming releases'), ul => { for (const p of L.sorties) ul.append(el('li', null, `${new Date(p.date * 1000).toLocaleDateString('fr-FR')} · ${p.titre}`)); }, 'ul');
    if (L.patch && L.patch.notes && L.patch.notes.length) liveCard(`🤖 ${T('Nouveautés du bot', 'Bot updates')} ${L.patch.version}`, ul => { for (const n of L.patch.notes) ul.append(el('li', null, n)); }, 'ul');
    if (L.testeurs) liveCard(T('🧪 Testeurs', '🧪 Testers'), (_, c) => c.append(el('p', 'muted', T(`${L.testeurs} membres testent nos maps avant leur sortie. Prends le rôle Testeur sur le Discord !`, `${L.testeurs} members test our maps.`))));
    if (Array.isArray(L.inviteurs) && L.inviteurs.length) liveCard(T('📨 Top inviteurs', '📨 Top inviters'), ol => { for (const p of L.inviteurs) ol.append(el('li', null, `${p.nom} · ${p.n}`)); });
    if (L.messages_jour) liveCard(T('💬 Aujourd\'hui', '💬 Today'), (_, c) => c.append(el('p', 'muted', T(`${L.messages_jour} messages envoyés sur le Discord aujourd'hui`, `${L.messages_jour} messages today`))));
    if (Array.isArray(L.iles) && L.iles.length) liveCard(T('🏝️ Îles de la communauté', '🏝️ Community islands'), ul => { for (const p of L.iles.slice(0, 8)) ul.append(el('li', null, `${p.nom} · ${p.code}`)); }, 'ul');
    if (Array.isArray(L.evenements) && L.evenements.length) liveCard(T('📅 Événements', '📅 Events'), ul => { for (const p of L.evenements) ul.append(el('li', null, `${new Date(p.date * 1000).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })} · ${p.titre}`)); }, 'ul');
    if (L.live) banner(T('🔴 On est en live sur TikTok en ce moment !', '🔴 We are live on TikTok!'), '', null);
    // S156 blog des astuces
    if (Array.isArray(L.astuces) && L.astuces.length) {
      const s = el('section', 'band'); s.id = 'astuces';
      s.innerHTML = `<div class="wrap"><h2>${T('Astuces UEFN', 'UEFN tips')}</h2><p class="lead">${T('Les astuces du bot, en articles.', 'The bot\'s tips, as articles.')}</p><div class="acc"></div></div>`;
      const acc = $('.acc', s);
      for (const a of L.astuces.slice(0, 16)) { const d = el('details'); d.append(el('summary', null, a.titre || 'Astuce')); const p = el('pre', null, a.texte.replace(/\*\*/g, '').replace(/```\w*/g, '')); d.append(p); acc.append(d); }
      ($('#faq') || $('footer')).before(s);
    }
  });
  // S201 widget Discord (si le widget est activé dans les réglages du serveur)
  fetch(`https://discord.com/api/guilds/${GUILD_ID}/widget.json`).then(r => r.ok ? r.json() : null).then(w => {
    if (!w) return;
    liveCard(T('💬 En ligne sur le Discord', '💬 Online on Discord'), (_, c) => {
      const f = el('iframe', 'widget'); f.src = `https://discord.com/widget?id=${GUILD_ID}&theme=dark`; f.title = 'Discord'; f.loading = 'lazy';
      f.setAttribute('sandbox', 'allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts'); c.append(f);
    });
  }).catch(() => {});

  /* ---------------- CONTENU : S157-S165 tutos et guides, S166-S167 lexiques, S172 erreurs courantes, S173 checklist,
     S174-S175 modèles à télécharger, S182 systèmes expliqués aux joueurs, S183-S186 Verse et devices, S187-S188 nos méthodes,
     S192 notre première map, S193 le saviez-vous, S212-S214 badges, rôles et règlement, S225 rejoins l'aventure ---------------- */
  const dl = (name, text) => { const a = el('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  const REGLEMENT_RP = `RÈGLEMENT RP (modèle MapLab, à adapter)\n\n1. Reste dans ton personnage (RP). Le HRP se fait dans le chat dédié.\n2. Pas de freekill : on ne tue pas sans raison RP.\n3. Pas de métagaming : n'utilise pas d'infos que ton perso ne connaît pas.\n4. Pas de powergaming : pas d'actions impossibles dans la vraie vie.\n5. Respecte la vie de ton perso (fear RP) : sous la menace, tu obéis.\n6. Les métiers publics (police, médecins) ont la priorité sur les urgences.\n7. Pas d'insultes HRP, pas de discriminations.\n8. Un bug ? Signale-le au staff, ne l'exploite pas.\n9. Le staff a le dernier mot.\n10. Sanctions : avertissement, kick, ban selon la gravité.\n`;
  const SALONS_RP = `SALONS DISCORD POUR UN SERVEUR RP (modèle MapLab)\n\n📌 INFOS : bienvenue, règlement, annonces, rôles, whitelist\n💬 COMMUNAUTÉ : général, médias, idées, sondages\n🎭 RP : présentation-personnages, journal-de-la-ville, petites-annonces, recrutement-métiers\n🚓 MÉTIERS : police, ems, mécano, mairie (un salon par métier, visible par le métier)\n🎫 SUPPORT : tickets, plaintes, remboursements\n🔊 VOCAUX : attente-whitelist, vocal-rp-1, vocal-rp-2, staff\n🔐 STAFF : chat-staff, logs, sanctions\n`;
  const guides = [
    ['🧩', T('Installer un système livré', 'Install a delivered system'), `<ol><li>${T('Télécharge le dossier envoyé dans ton ticket', 'Download the folder')}</li><li>${T('Ouvre ton projet UEFN, puis Fichier → Ouvrir le dossier du projet', 'Open your project folder')}</li><li>${T('Copie le dossier du système dans Content (ou Plugins)', 'Copy it into Content')}</li><li>${T('Dans UEFN : Verse → Construire le code Verse', 'Build Verse code')}</li><li>${T('Glisse le device du système dans ta map et remplis ses réglages', 'Drag the device in')}</li><li>${T('Lance une session pour tester', 'Launch a session')}</li></ol>`],
    ['🚀', T('Publier son île', 'Publish your island'), `<ol><li>${T('Projet → Publier, remplis le titre et la description (règles Epic !)', 'Project → Publish')}</li><li>${T('Ajoute une miniature et le bon classement d\'âge', 'Add a thumbnail and age rating')}</li><li>${T('Publie en privé d\'abord et teste', 'Publish privately first')}</li><li>${T('Quand tout va bien, passe-la en public', 'Then make it public')}</li></ol>`],
    ['🧪', T('Inviter des testeurs', 'Invite testers'), `<ol><li>${T('Lance une session privée depuis UEFN', 'Launch a private session')}</li><li>${T('Ajoute tes testeurs en amis Epic', 'Add testers as Epic friends')}</li><li>${T('Invite-les dans ton groupe, ils rejoignent la session', 'Invite them to your party')}</li><li>${T('Note les bugs dans un salon dédié', 'Note bugs in a channel')}</li></ol>`],
    ['🏛️', T('Organiser un serveur RP', 'Run an RP server'), `<ul><li>${T('Un règlement court et clair', 'Short clear rules')}</li><li>${T('Une whitelist pour filtrer les joueurs', 'A whitelist')}</li><li>${T('Des métiers avec un chef chacun', 'Jobs with leaders')}</li><li>${T('Des événements chaque semaine', 'Weekly events')}</li><li>${T('Un staff formé, avec des horaires', 'Trained staff')}</li></ul>`],
    ['📜', T('Bien écrire un règlement RP', 'Write RP rules'), `<p>${T('10 points max, des exemples concrets, une échelle de sanctions. Télécharge notre modèle :', '10 points max. Download our template:')}</p><button type="button" data-dl="reglement">📥 ${T('Modèle de règlement RP', 'RP rules template')}</button>`],
    ['👮', T('Choisir ses métiers RP', 'Choose RP jobs'), `<p>${T('Commence avec 4 métiers : police, médecins, mécano, mairie. Ajoute les autres quand il y a assez de joueurs (1 métier pour 8 joueurs environ).', 'Start with 4 jobs.')}</p>`],
    ['🧑‍⚖️', T('Recruter son staff RP', 'Recruit RP staff'), `<ul><li>${T('Formulaire de candidature avec mises en situation', 'Application with scenarios')}</li><li>${T('Période d\'essai de 2 semaines', '2-week trial')}</li><li>${T('Un guide du staff écrit', 'A written staff guide')}</li></ul>`],
    ['📋', T('Préparer une bonne commande', 'Prepare a good order'), `<ul><li>${T('Nom, thème, style, couleurs', 'Name, theme, style, colours')}</li><li>${T('Logo (de préférence pas fait par une IA)', 'Logo')}</li><li>${T('Une base : captures du style de build voulu', 'Style references')}</li><li>${T('La liste des lieux et systèmes', 'List of places and systems')}</li></ul>`],
    ['🗂️', T('Modèle de salons Discord RP', 'RP Discord channels template'), `<p>${T('Une organisation qui marche pour un serveur RP :', 'A layout that works:')}</p><button type="button" data-dl="salons">📥 ${T('Télécharger le modèle', 'Download template')}</button>`],
    ['🐞', T('Erreurs courantes dans UEFN', 'Common UEFN errors'), `<ul><li><b>${T('« Unknown identifier »', '"Unknown identifier"')}</b> : ${T('il manque un using { /Fortnite.com/Devices } en haut du fichier.', 'missing using.')}</li><li><b>${T('Le device ne réagit pas', 'Device does nothing')}</b> : ${T('il n\'est pas relié dans les réglages @editable.', 'not linked in @editable.')}</li><li><b>${T('« This function may fail »', '"may fail"')}</b> : ${T('mets l\'appel dans un if ( … ) ou ajoute [].', 'wrap it in if.')}</li><li><b>${T('Les données disparaissent', 'Data lost')}</b> : ${T('utilise une weak_map persistante.', 'use a persistable weak_map.')}</li><li><b>${T('Ça marche seul, pas à plusieurs', 'Works solo only')}</b> : ${T('pense à gérer chaque joueur (for (Player : GetPlayers())).', 'handle every player.')}</li></ul>`],
    ['✅', T('Checklist avant de publier', 'Pre-publish checklist'), `<ul><li>${T('Testé à plusieurs, sur téléphone et console', 'Tested multiplayer, mobile, console')}</li><li>${T('Aucune erreur dans le journal Verse', 'No Verse errors')}</li><li>${T('Miniature et description conformes aux règles Epic', 'Thumbnail follows Epic rules')}</li><li>${T('Classement d\'âge correct', 'Correct age rating')}</li><li>${T('Projet sauvegardé', 'Project backed up')}</li></ul>`],
    ['🎮', T('Nos systèmes expliqués aux joueurs', 'Our systems for players'), `<ul><li><b>📱 ${T('Téléphone', 'Phone')}</b> : ${T('ouvre-le avec la touche dédiée : banque, messages, GPS…', 'bank, messages, GPS…')}</li><li><b>🖥️ HUD</b> : ${T('ta vie, ton argent, ton métier toujours visibles', 'health, money, job')}</li><li><b>🧾 ${T('Tablette métier', 'Job tablet')}</b> : ${T('prise de service, factures, appels', 'duty, bills, calls')}</li><li><b>🎁 ${T('Récompenses', 'Rewards')}</b> : ${T('reviens chaque jour pour des bonus', 'daily bonuses')}</li></ul>`],
    ['💻', T('Mini-cours Verse : ton premier script', 'Verse 101'), `<pre>using { /Fortnite.com/Devices }\nusing { /Verse.org/Simulation }\n\n# Un device qui dit bonjour au début de la partie\nbonjour_device := class(creative_device):\n    OnBegin&lt;override&gt;()&lt;suspends&gt; : void =\n        Print("Bonjour MapLab !")</pre><p>${T('Mets ce fichier dans ton projet, construis le Verse, pose le device dans la map et lance une session.', 'Build Verse, place the device, launch a session.')}</p>`],
    ['🔘', T('Exemple : un bouton qui ouvre une porte', 'Example: button opens a door'), `<pre>porte_device := class(creative_device):\n    @editable Bouton : button_device = button_device{}\n    @editable Porte : prop_mover_device = prop_mover_device{}\n\n    OnBegin&lt;override&gt;()&lt;suspends&gt; : void =\n        Bouton.InteractedWithEvent.Subscribe(OnAppui)\n\n    # Appelé quand un joueur appuie sur le bouton\n    OnAppui(Agent : agent) : void =\n        Porte.Begin()</pre>`],
    ['🏆', T('Défi Verse du mois', 'Verse challenge'), `<p>${T('Fais un compteur de joueurs affiché sur un billboard, mis à jour quand quelqu\'un arrive ou part.', 'Player counter on a billboard.')}</p><details><summary>${T('Voir la solution', 'Solution')}</summary><pre>compteur_device := class(creative_device):\n    @editable Panneau : billboard_device = billboard_device{}\n    Texte&lt;localizes&gt;(N : int) : message = "Joueurs : {N}"\n\n    OnBegin&lt;override&gt;()&lt;suspends&gt; : void =\n        GetPlayspace().PlayerAddedEvent().Subscribe(MAJ)\n        GetPlayspace().PlayerRemovedEvent().Subscribe(MAJ)\n        MAJ(GetPlayspace().GetPlayers()[0] or false)\n\n    MAJ(P : ?player) : void =\n        Panneau.SetText(Texte(GetPlayspace().GetPlayers().Length))</pre></details>`],
    ['🧰', T('Les devices les plus utiles', 'Most useful devices'), `<ul><li><b>Trigger</b> : ${T('déclenche une action', 'fires an action')}</li><li><b>Button</b> : ${T('un bouton à presser', 'a button')}</li><li><b>HUD Message</b> : ${T('un message à l\'écran', 'on-screen message')}</li><li><b>Item Granter</b> : ${T('donne des objets', 'gives items')}</li><li><b>Mutator Zone</b> : ${T('change les règles dans une zone', 'changes rules in a zone')}</li><li><b>Popup Dialog</b> : ${T('une fenêtre avec des boutons', 'a popup with buttons')}</li></ul>`],
    ['🔬', T('Comment on teste nos maps', 'How we test'), `<ol><li>${T('Test seul dans UEFN', 'Solo test')}</li><li>${T('Test à 4 dans une session privée', '4-player test')}</li><li>${T('Test sur téléphone et console', 'Mobile & console')}</li><li>${T('Test par nos Testeurs du Discord', 'Discord testers')}</li><li>${T('Validation par le client', 'Client approval')}</li></ol>`],
    ['🗺️', T('Comment on organise un projet', 'How we run a project'), `<ol><li>${T('Ticket et questions', 'Ticket & questions')}</li><li>${T('Devis et acompte', 'Quote & deposit')}</li><li>${T('Plan des lieux / du système', 'Plan')}</li><li>${T('Construction avec captures chaque semaine', 'Building with weekly screenshots')}</li><li>${T('Tests', 'Tests')}</li><li>${T('Livraison, solde, garantie', 'Delivery, warranty')}</li></ol>`],
    ['📖', T('Notre première map', 'Our first map'), `<p>${T('Le tout premier projet du studio, c\'était un téléphone RP. Il a été refait trois fois avant d\'être assez bien. C\'est là qu\'on a appris notre règle : on livre seulement ce qu\'on utiliserait nous-mêmes.', 'Our first project was an RP phone.')}</p>`],
  ];
  const content = el('section', 'band'); content.id = 'guides';
  content.innerHTML = `<div class="wrap"><h2>${T('Guides et tutos', 'Guides & tutorials')}</h2><p class="lead">${T('Tout ce qu\'on a appris, gratuitement.', 'Everything we learned, for free.')}</p><div class="tip-box" id="savais"></div><div class="acc"></div></div>`;
  const acc = $('.acc', content);
  for (const [i, t, h] of guides) { const d = el('details'); d.innerHTML = `<summary>${i} ${t}</summary>${h}`; acc.append(d); }
  acc.addEventListener('click', e => { const b = e.target.closest('[data-dl]'); if (!b) return; b.dataset.dl === 'reglement' ? dl('reglement-rp-maplab.txt', REGLEMENT_RP) : dl('salons-discord-rp-maplab.txt', SALONS_RP); });
  // S195 sommaire
  const toc = el('div', 'chips'); toc.style.margin = '0 0 12px';
  $$('summary', acc).forEach((s, i) => { const b = el('button', null, s.textContent.slice(0, 32)); b.type = 'button'; b.addEventListener('click', () => { s.parentElement.open = true; s.scrollIntoView({ behavior: 'smooth', block: 'center' }); }); toc.append(b); });
  acc.before(toc);
  ($('#faq') || $('footer')).before(content);
  const SAVIEZ = [T('Le saviez-vous ? Une tuile de Fortnite fait 512 unités, soit 5,12 m.', 'A Fortnite tile is 512 units.'),
                  T('Le saviez-vous ? Le M du logo MapLab tourne en orbite comme une planète 🪐', 'The MapLab M orbits like a planet 🪐'),
                  T('Le saviez-vous ? Sur le Discord, l\'XP est doublée le week-end.', 'XP is doubled at weekends on Discord.'),
                  T('Le saviez-vous ? Tape « maplab » au clavier sur ce site…', 'Type "maplab" on this site…'),
                  T('Le saviez-vous ? Un étage de Fortnite fait 384 unités de haut.', 'A Fortnite floor is 384 units high.')];
  $('#savais', content).textContent = '💡 ' + SAVIEZ[Math.floor(Math.random() * SAVIEZ.length)];

  // S212-S214 badges, rôles, règlement · S225 rejoins l'aventure
  const disc = el('section', 'band'); disc.id = 'discord-infos'; disc.style.background = 'var(--bg2)';
  disc.innerHTML = `<div class="wrap"><h2>${T('Rejoins l\'aventure', 'Join the adventure')}</h2>
    <p class="lead">${T('Sur le Discord : de l\'entraide UEFN, des concours, des quêtes et un studio qui construit avec sa communauté.', 'UEFN help, contests, quests and a studio that builds with its community.')}</p>
    <div class="mini">
      <div class="card"><h3>🎭 ${T('Les rôles', 'Roles')}</h3><ul><li>${T('Couleur, profil, langue, région, notifs : au choix', 'Colour, profile, language, notifs')}</li><li>⭐ ${T('Niveaux 5, 10, 20, 30, 50 en discutant', 'Levels by chatting')}</li><li>🥈 ${T('Client fidèle (3 commandes), 🥇 ultra (5), 🏆 légendaire (10)', 'Loyal clients')}</li><li>🧭 ${T('Explorateur : finis la mission de découverte', 'Explorer: finish the discovery mission')}</li><li>🎓 ${T('Académie MapLab : finis le parcours débutant', 'Academy: beginner path')}</li><li>🧪 ${T('Testeur : teste nos maps avant tout le monde', 'Tester')}</li></ul></div>
      <div class="card"><h3>🏅 ${T('Les badges', 'Badges')}</h3><ul><li>🦉 ${T('Oiseau de nuit (caché…)', 'Night owl (hidden…)')}</li><li>💬 ${T('Bavard : 1000 messages', 'Chatty: 1000 messages')}</li><li>🔥 ${T('Une semaine / ☄️ Inarrêtable : 7 et 30 jours d\'affilée', 'Streaks')}</li><li>❌ 🔴 ${T('Stratège et Aligné : gagne au morpion et au puissance 4', 'Win games')}</li><li>🛍️ ${T('Badges rares dans la boutique Lab-coins', 'Rare badges in the shop')}</li></ul></div>
      <div class="card"><h3>📜 ${T('Le règlement en bref', 'Rules in short')}</h3><ol><li>${T('Respect', 'Respect')}</li><li>${T('Pas de spam', 'No spam')}</li><li>${T('Pas de pub', 'No ads')}</li><li>${T('Pas de faux liens', 'No fake links')}</li><li>${T('Contenu correct', 'Clean content')}</li><li>${T('On ne copie pas les maps des autres', 'Don\'t copy others\' maps')}</li><li>${T('Commandes en ticket', 'Orders in tickets')}</li><li>${T('On écoute le staff (appel possible)', 'Listen to staff')}</li><li>${T('On signale au lieu de s\'énerver', 'Report instead')}</li><li>${T('Règles Discord et Epic', 'Discord & Epic rules')}</li></ol></div>
    </div><p style="margin-top:20px"><a class="btn main discord" href="${DISCORD}" target="_blank" rel="noopener">${T('Rejoindre le Discord', 'Join Discord')}</a></p></div>`;
  ($('#guides') || $('footer')).before(disc);

  /* ---------------- OUTILS : S117 calculateur, S118 quiz, S119 HUD, S120 téléphone, S121 temps gagné, S122-S125 inclus / conditions ---------------- */
  const tools = el('section', 'band'); tools.id = 'simulateurs';
  tools.innerHTML = `<div class="wrap"><h2>${T('Essaie avant de commander', 'Try before ordering')}</h2>
    <div class="mini">
      <div class="card"><h3>👥 ${T('Combien de joueurs pour ta map ?', 'How many players?')}</h3>
        <label>${T('Taille de la map', 'Map size')} <select id="c-size"><option value="12">${T('Petite (un quartier)', 'Small')}</option><option value="30" selected>${T('Moyenne (une petite ville)', 'Medium')}</option><option value="60">${T('Grosse (une ville complète)', 'Big')}</option></select></label>
        <label>${T('Systèmes lourds (téléphone, HUD…)', 'Heavy systems')} <input id="c-sys" type="range" min="0" max="8" value="3"></label>
        <p id="c-out" style="font-weight:700;color:var(--or)"></p><p class="muted" style="color:var(--mute);font-size:13px">${T('Estimation : Fortnite autorise jusqu\'à 100 joueurs selon ta map et ses réglages.', 'Estimate only.')}</p></div>
      <div class="card"><h3>🧭 ${T('Quelle map te correspond ?', 'Which map fits you?')}</h3><div id="q-box"></div></div>
      <div class="card"><h3>⏱️ ${T('Avec MapLab ou tout seul ?', 'With MapLab or alone?')}</h3>
        <label>${T('Ton niveau UEFN', 'Your UEFN level')} <select id="t-lvl"><option value="3">${T('Débutant', 'Beginner')}</option><option value="1.8" selected>${T('Moyen', 'Intermediate')}</option><option value="1.2">${T('Avancé', 'Advanced')}</option></select></label>
        <label>${T('Projet', 'Project')} <select id="t-proj"><option value="15">${T('Système simple', 'Simple system')}</option><option value="40">UI / HUD</option><option value="120" selected>${T('Petite map RP', 'Small RP map')}</option><option value="300">${T('Grosse map RP', 'Big RP map')}</option></select></label>
        <p id="t-out" style="font-weight:700;color:var(--or)"></p></div>
    </div>
    <div class="phone-sim" style="margin-top:20px">
      <div class="card" style="padding:18px;border-radius:18px;background:var(--card);border:1px solid var(--line)"><h3>🖥️ ${T('Simulateur de HUD', 'HUD simulator')}</h3>
        <div class="hud" id="hud"><div class="who" id="hud-who">Lucas · 👮 Police</div><div class="money">💵 12 450 $</div><div class="bars"><div class="bar"><i id="hud-v" style="width:80%"></i></div><div class="bar"><i id="hud-b" style="width:55%"></i></div></div></div>
        <div class="opts" style="display:flex;gap:10px;margin-top:10px;align-items:center;flex-wrap:wrap">${T('Vie', 'Health')} <input type="color" id="hc1" value="#3ddc97"> ${T('Bouclier', 'Shield')} <input type="color" id="hc2" value="#4f8cff"> <input id="hname" value="Lucas · 👮 Police" maxlength="30" style="padding:6px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)"></div></div>
      <div class="card" style="padding:18px;border-radius:18px;background:var(--card);border:1px solid var(--line)"><h3>📱 ${T('Simulateur de téléphone RP', 'RP phone simulator')}</h3>
        <div class="opts" id="ph-opts" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px"></div><div class="phone" id="phone"></div></div>
    </div>
    <div class="acc" style="margin-top:20px">
      <details><summary>✅ ${T('Ce qui est inclus / pas inclus', 'Included / not included')}</summary><p><b>${T('Inclus', 'Included')} :</b> ${T('le projet du devis, les captures d\'avancement, 2 modifications, 14 jours de garantie bug, un guide d\'installation.', 'the quoted project, progress screenshots, 2 changes, 14-day warranty, install guide.')}</p><p><b>${T('Pas inclus', 'Not included')} :</b> ${T('les ajouts hors devis (petit devis en plus), la gestion de ton serveur, les assets payants d\'autres créateurs.', 'extras outside the quote, running your server, paid third-party assets.')}</p></details>
      <details><summary>📄 ${T('Conditions de commande (en bref)', 'Order terms (short)')}</summary><ul><li>${T('Le devis est valable 14 jours.', 'Quotes are valid 14 days.')}</li><li>${T('Le travail commence après l\'acompte de 50 %.', 'Work starts after the 50% deposit.')}</li><li>${T('Le solde est payé à la livraison.', 'Balance on delivery.')}</li><li>${T('Annulation avant le début : acompte rendu. Après : la partie faite est due.', 'Cancellation before start: deposit refunded.')}</li></ul></details>
      <details><summary>✏️ ${T('Les modifications, comment ça marche ?', 'How do changes work?')}</summary><p>${T('Après la livraison, tu as 2 modifications offertes (ex : changer une couleur, déplacer un bâtiment, renommer un métier). Au-delà, chaque modification est faite avec un petit devis.', 'You get 2 free changes after delivery.')}</p></details>
      <details><summary>🛠️ ${T('La garantie bug, un exemple', 'Bug warranty example')}</summary><p>${T('Exemple : 5 jours après la livraison, ton téléphone ne s\'ouvre plus après une mise à jour de Fortnite. Tu cliques sur le bouton 🛠️ dans ton MP de livraison, un ticket s\'ouvre et on corrige gratuitement, car c\'est pendant les 14 jours.', 'Example: 5 days after delivery, your phone stops opening: free fix.')}</p></details>
    </div></div>`;
  ($('#commander') || $('footer')).after(tools);
  const cOut = () => { const s = +$('#c-size').value, k = +$('#c-sys').value; const n = Math.max(8, Math.round(s * (1 - k * .04))); $('#c-out').textContent = T(`Environ ${n} à ${n + 10} joueurs confortables`, `About ${n}-${n + 10} players`); };
  $('#c-size').addEventListener('change', cOut); $('#c-sys').addEventListener('input', cOut); cOut();
  const tOut = () => { const h = +$('#t-proj').value * +$('#t-lvl').value; $('#t-out').textContent = T(`Seul : environ ${Math.round(h)} h de travail. Avec MapLab : tu expliques en 15 min, on s'occupe du reste.`, `Alone: about ${Math.round(h)} h. With MapLab: 15 min to explain.`); };
  $('#t-proj').addEventListener('change', tOut); $('#t-lvl').addEventListener('change', tOut); tOut();
  const QZ = [[T('Ton serveur, c\'est plutôt…', 'Your server is…'), [[T('Sérieux et réaliste', 'Serious'), 'ville'], [T('Western et aventure', 'Western'), 'west'], [T('Fun et futuriste', 'Futuristic'), 'futur']]],
              [T('Combien de joueurs ?', 'How many players?'), [['< 20', 'petite'], ['20-50', 'moyenne'], ['50+', 'grosse']]]];
  const qb = $('#q-box'); let qa = [];
  const qDraw = () => {
    qb.replaceChildren();
    if (qa.length === QZ.length) {
      const st = { ville: T('ville US moderne', 'modern US city'), west: T('far west', 'far west'), futur: T('ville futuriste', 'futuristic city') }[qa[0]];
      const sz = { petite: T('petite map RP', 'small RP map'), moyenne: T('map RP moyenne', 'medium RP map'), grosse: T('grosse map RP', 'big RP map') }[qa[1]];
      qb.append(el('p', null, T(`👉 Une ${sz}, style ${st} !`, `👉 A ${sz}, ${st} style!`)));
      const a = el('a', 'btn main', T('Commander ça', 'Order this')); a.href = '#commander'; qb.append(a);
      const r = el('button', null, T('Recommencer', 'Restart')); r.type = 'button'; r.style.marginLeft = '8px'; r.addEventListener('click', () => { qa = []; qDraw(); }); qb.append(r); return;
    }
    const [q, opts] = QZ[qa.length]; qb.append(el('p', null, q));
    for (const [l, v] of opts) { const b = el('button', null, l); b.type = 'button'; b.style.cssText = 'margin:4px;padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer'; b.addEventListener('click', () => { qa.push(v); qDraw(); }); qb.append(b); }
  };
  qDraw();
  const hud = () => { $('#hud-v').style.background = $('#hc1').value; $('#hud-b').style.background = $('#hc2').value; $('#hud-who').textContent = $('#hname').value; };
  ['hc1', 'hc2', 'hname'].forEach(i => $('#' + i).addEventListener('input', hud)); hud();
  const APPS = [['🏦', 'Banque'], ['💬', 'Messages'], ['🗺️', 'GPS'], ['📞', 'Appels'], ['📷', 'Photos'], ['🚗', 'Garage'], ['🛒', 'Boutique'], ['🎁', 'Récompenses'], ['📰', 'Journal'], ['🚓', 'Police'], ['🩺', 'Urgences'], ['⚙️', 'Réglages']];
  const phOn = new Set(['Banque', 'Messages', 'GPS', 'Appels', 'Réglages']);
  const ph = () => { const p = $('#phone'); p.replaceChildren(); for (const [i, n] of APPS) if (phOn.has(n)) { const d = el('div'); d.append(el('b', null, i), document.createTextNode(n)); p.append(d); } };
  for (const [i, n] of APPS) { const l = el('label'); l.style.cssText = 'display:flex;gap:4px;align-items:center;font-size:13px;padding:4px 8px;border:1px solid var(--line);border-radius:999px';
    const c = el('input'); c.type = 'checkbox'; c.checked = phOn.has(n); c.addEventListener('change', () => { c.checked ? phOn.add(n) : phOn.delete(n); ph(); }); l.append(c, `${i} ${n}`); $('#ph-opts').append(l); }
  ph();

  /* ---------------- FAQ : S168 thèmes, S169 « ça t'a aidé ? », S170 les plus lues d'abord, faq.json du bot ---------------- */
  const faqList = $('#faq-list');
  function addFaqExtra(items) {
    if (!faqList || !items.length) return;
    for (const it of items) { const d = el('details'); d.append(el('summary', null, it.q)); d.append(el('p', null, it.r)); faqList.append(d); }
    enhanceFaq();
  }
  getJson('faq.json').then(j => { const items = ((j && j.faq) || []).filter(x => x.q && x.r && !$$('summary', faqList || document.body).some(s => s.textContent.trim().toLowerCase() === x.q.toLowerCase())); addFaqExtra(items.slice(0, 20)); });
  function enhanceFaq() {
    if (!faqList) return;
    const views = store.get('ml-faq-vues', {});
    const items = $$('details', faqList);
    items.forEach(d => {
      if (d.dataset.h) return; d.dataset.h = 1; const q = ($('summary', d) || {}).textContent || '';
      d.addEventListener('toggle', () => { if (d.open) { views[q] = (views[q] || 0) + 1; store.set('ml-faq-vues', views); } });
      const h = el('div', 'helpful'); h.append(el('span', null, T('Cette réponse t\'a aidé ?', 'Was this helpful?')));
      for (const [e, v] of [['👍', 1], ['👎', 0]]) { const b = el('button', null, e); b.type = 'button'; b.addEventListener('click', () => { h.replaceChildren(el('span', null, v ? T('Merci ! 🧡', 'Thanks! 🧡') : T('Merci, pose ta question sur le Discord 🙏', 'Thanks, ask on Discord 🙏'))); }); h.append(b); }
      d.append(h);
    });
    items.sort((a, b) => (views[($('summary', b) || {}).textContent] || 0) - (views[($('summary', a) || {}).textContent] || 0)).forEach(d => faqList.append(d));
  }
  enhanceFaq();
  function addLexExtra(items) {
    const lex = $('#lex'); if (!lex) return;
    const more = [...items, { m: 'Freekill', d: T('Tuer quelqu\'un sans raison RP. Interdit.', 'Killing without RP reason.') }, { m: 'Wipe', d: T('Remise à zéro de l\'argent / des objets de tout le monde.', 'Reset of everyone\'s money/items.') },
      { m: 'Fear RP', d: T('Avoir peur pour sa vie : on obéit sous la menace.', 'Fearing for your life.') }, { m: 'Métagaming', d: T('Utiliser en RP une info apprise hors RP.', 'Using OOC info in RP.') },
      { m: 'Powergaming', d: T('Faire une action impossible ou forcer un autre joueur.', 'Impossible or forced actions.') }, { m: 'Device', d: T('Appareil qu\'on pose dans l\'île UEFN.', 'A UEFN placeable.') },
      { m: 'Verse', d: T('Le langage de code de UEFN.', 'UEFN\'s code language.') }, { m: 'Island code', d: T('Le code à 12 chiffres pour lancer une île.', 'The 12-digit code.') }];
    const have = lex.textContent.toLowerCase();
    for (const x of more) { if (have.includes(String(x.m).toLowerCase())) continue; const d = el('div', 'lx'); d.append(el('b', null, x.m), el('span', null, ' : ' + x.d)); lex.append(d); }
  }
  setTimeout(() => addLexExtra([]), 1500);

  /* ---------------- PETITES AMÉLIORATIONS : S441 copier les liens Discord, S445 code promo rappelé, S447 vieux navigateur,
     S452-S453 typographie française, S457-S460 fonds d'écran, S461-S464 avis, S467 vidéos sans son, S468 image manquante ---------------- */
  for (const a of $$('a[href*="discord.gg"], a[href*="discord.com/invite"]')) {
    if (a.nextElementSibling && a.nextElementSibling.classList.contains('copy-l')) continue;
    const b = el('button', 'copy-l', '📋'); b.type = 'button'; b.title = T('Copier le lien', 'Copy link'); b.style.cssText = 'margin-left:6px;border:1px solid var(--line);background:none;border-radius:8px;cursor:pointer;color:inherit';
    b.addEventListener('click', async e => { e.preventDefault(); try { await navigator.clipboard.writeText(a.href); b.textContent = '✅'; setTimeout(() => b.textContent = '📋', 1500); } catch (_) {} });
    if (a.closest('.nav, .pre-tools')) continue; a.after(b);
  }
  if (!('IntersectionObserver' in window) || !window.fetch || !CSS.supports('display', 'grid')) banner(T('Ton navigateur est un peu vieux : certaines parties du site peuvent mal s\'afficher.', 'Your browser is old: some parts may not display well.'));
  const promo = pre && pre.querySelector('[name=promo]');
  if (promo) { const k = new URLSearchParams(location.search).get('promo'); if (k && !promo.value) { promo.value = k.toUpperCase(); promo.dispatchEvent(new Event('input')); } }
  // typographie française : espaces insécables avant ! ? : ; et guillemets « »
  if (!EN()) {
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('script,style,textarea,pre,code,input') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
    for (const n of nodes) { const t = n.nodeValue; const f = t.replace(/ ([!?:;»])/g, ' $1').replace(/« /g, '« ').replace(/(^|[\s(])"([^"\n]{1,80})"/g, '$1« $2 »'); if (f !== t && !/https?:/.test(t)) n.nodeValue = f; }
  }
  // fonds d'écran : nom de fichier propre, compteur de téléchargements, aperçu sur un faux téléphone
  for (const a of $$('#fonds a[href*="fonds/"]')) {
    const f = a.getAttribute('href').split('/').pop(); a.setAttribute('download', 'MapLab-' + f);
    a.addEventListener('click', () => { const c = store.get('ml-dl', {}); c[f] = (c[f] || 0) + 1; store.set('ml-dl', c); });
    if (/tel/.test(f) && !a.dataset.prev) { a.dataset.prev = 1; const p = el('div', 'phone'); p.style.cssText = `width:120px;height:230px;display:block;padding:0;border-width:5px;border-radius:20px;margin:10px auto;background:url('fonds/${f}') center/cover`; a.after(p); }
  }
  // avis : récents d'abord, longs repliés, défilement en pause au survol
  for (const sel of ['#avis-live', '#logos']) { const box = $(sel); if (box) { box.addEventListener('mouseenter', () => box.style.animationPlayState = 'paused'); box.addEventListener('mouseleave', () => box.style.animationPlayState = ''); $$('*', box).forEach(c => { c.addEventListener('mouseenter', () => { box.querySelectorAll('[style*=animation],[class*=track],[class*=marquee]').forEach(t => t.style.animationPlayState = 'paused'); }); }); } }
  const longs = () => $$('#avis p').forEach(p => { if (p.dataset.cut || p.textContent.length < 280) return; p.dataset.cut = 1; const full = p.textContent; p.textContent = full.slice(0, 240) + '… ';
    const b = el('button', null, T('lire la suite', 'read more')); b.type = 'button'; b.style.cssText = 'border:0;background:none;color:var(--or);cursor:pointer;padding:0'; b.addEventListener('click', () => { p.textContent = full; }); p.append(b); });
  setTimeout(longs, 2000);
  // vidéos : jamais de son au lancement automatique, une seule à la fois
  $$('video').forEach(v => { if (v.autoplay) v.muted = true; v.addEventListener('play', () => $$('video').forEach(o => { if (o !== v) o.pause(); })); });
  // images cassées : joli placeholder
  addEventListener('error', e => { const i = e.target; if (i.tagName === 'IMG' && !i.dataset.ph) { i.dataset.ph = 1; i.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#18181C"/><text x="80" y="52" font-size="28" text-anchor="middle" fill="#FF6A1F">MapLab</text></svg>'); } }, true);

  /* ---------------- S38 transitions douces entre les sections ---------------- */
  if (!reduce() && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = 'none'; io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    for (const s of $$('#confiance,#guides,#simulateurs,#discord-infos,#communaute,#astuces')) { s.style.cssText += ';opacity:0;transform:translateY(24px);transition:opacity .6s,transform .6s'; io.observe(s); }
  }
})();
