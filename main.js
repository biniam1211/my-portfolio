/* Biniam Efrem — site behaviour. No dependencies. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, '0');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EMAIL = 'biniamefrem1211@gmail.com';

  /* ── Theme (carbon / bone) ── */
  const root = document.documentElement;
  const themeLabel = $('#themeLabel');
  const meta = $('meta[name="theme-color"]');
  const syncTheme = () => {
    const dark = root.dataset.theme === 'carbon';
    themeLabel.textContent = dark ? 'Light' : 'Dark';
    meta.setAttribute('content', dark ? '#0D0C0A' : '#F2EFE9');
  };
  const toggleTheme = () => {
    root.dataset.theme = root.dataset.theme === 'carbon' ? 'bone' : 'carbon';
    localStorage.setItem('theme', root.dataset.theme);
    syncTheme();
  };
  syncTheme();
  $('#themeToggle').addEventListener('click', toggleTheme);

  /* ── Trace line ── */
  const now = new Date();
  const trace = `BE-${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}-T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
  $('#traceId').textContent = trace;
  $('#footTrace').textContent = trace;
  $('#today').textContent = now.toISOString().slice(0, 10);
  $('#year').textContent = now.getFullYear();
  const off = -now.getTimezoneOffset() / 60;
  $('#tz').textContent = 'UTC' + (off >= 0 ? '+' : '') + off;
  $('#ptr').textContent = matchMedia('(pointer:fine)').matches ? 'fine' : 'coarse';
  const vp = () => { $('#vp').textContent = `${innerWidth}×${innerHeight}`; };
  vp(); addEventListener('resize', vp);

  /* ── Rotating role ── */
  const roles = ['Agentic Full-Cycle Engineer', 'AI teacher · @bini_lele', 'Websites that get found', 'Founder · AfterCare', 'Circus kid, still'];
  const roleEl = $('#role');
  if (!reduce) {
    let r = 0, i = roles[0].length, deleting = true;
    setTimeout(function tick() {
      if (document.hidden) return setTimeout(tick, 500);
      if (deleting) {
        i--; roleEl.textContent = roles[r].slice(0, i);
        if (i === 0) { deleting = false; r = (r + 1) % roles.length; }
        setTimeout(tick, 32);
      } else {
        i++; roleEl.textContent = roles[r].slice(0, i);
        if (i === roles[r].length) { deleting = true; setTimeout(tick, 2400); }
        else setTimeout(tick, 58);
      }
    }, 2600);
  }

  /* ── Stage rail ── */
  const stages = $$('.stage');
  const ticks = $$('.rail__tick');
  const railStage = $('#railStage');
  const railTime = $('#railTime');
  const railProgress = $('#railProgress');
  let active = 0, since = performance.now(), ticking = false;
  function onScroll() {
    ticking = false;
    const mid = scrollY + innerHeight * 0.4;
    let idx = 0;
    stages.forEach((s, k) => { if (s.offsetTop <= mid) idx = k; });
    if (idx !== active) { active = idx; since = performance.now(); }
    ticks.forEach((t, k) => t.classList.toggle('is-on', k <= idx));
    railStage.textContent = stages[idx].dataset.stage;
    const max = document.documentElement.scrollHeight - innerHeight;
    railProgress.style.transform = `scaleY(${max > 0 ? scrollY / max : 0})`;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  setInterval(() => {
    const t = (performance.now() - since) / 1000;
    railTime.textContent = `in view ${pad(Math.floor(t / 60))}:${pad(Math.floor(t % 60))}.${Math.floor((t * 10) % 10)}`;
  }, 100);

  /* ── Reveal on scroll ── */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    $$('.section__head, .row, .route__stop, .work__item, .offer, .beliefs li, .mission__grid, .contact__grid, .against, .credentials')
      .forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }

  /* ── Dialogs ── */
  const open = d => { if (!d.open) d.showModal(); };
  $$('dialog').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  });
  const skim = $('#skim');
  $('#skimBtn').addEventListener('click', () => open(skim));

  /* ── Command menu ── */
  const cmd = $('#cmd');
  const input = $('#cmdInput');
  const list = $('#cmdList');
  const go = href => () => { cmd.close(); location.hash = href; };
  const ext = url => () => { cmd.close(); window.open(url, '_blank', 'noopener'); };
  const commands = [
    ['The real story', 'route story circus foster', go('#route')],
    ['What I do now', 'now work mindhyve job', go('#now')],
    ['AfterCare', 'aftercare foster mission partner', go('#aftercare')],
    ['Projects', 'work projects github valetpro', go('#work')],
    ['Get a website', 'site website business seo audit', go('#offers')],
    ['Learn AI', 'learn ai azure prompt vault fluency course', go('#offers')],
    ['What I believe', 'beliefs manifesto', go('#beliefs')],
    ['Contact', 'contact email message', go('#contact')],
    ['Skim in 10 seconds', 'skim summary tldr', () => { cmd.close(); open(skim); }],
    ['Toggle light / dark', 'theme dark light mode', () => { toggleTheme(); cmd.close(); }],
    ['Stan Store ↗', 'store stan buy products', ext('https://stan.store/Bini_lele')],
    ['TikTok ↗', 'tiktok social', ext('https://www.tiktok.com/@bini_lele')],
    ['Instagram ↗', 'instagram ig social', ext('https://www.instagram.com/bini_lele')],
    ['YouTube ↗', 'youtube video', ext('https://www.youtube.com/@BiniamAI')],
    ['LinkedIn ↗', 'linkedin', ext('https://www.linkedin.com/in/biniam-efrem-910aab209')],
    ['GitHub ↗', 'github code source', ext('https://github.com/biniam1211')],
    ['Copy email', 'email copy', () => {
      navigator.clipboard?.writeText(EMAIL).then(() => { input.value = ''; input.placeholder = 'Email copied ✓'; });
    }],
  ];
  let shown = [], sel = 0;
  function render() {
    const q = input.value.trim().toLowerCase();
    shown = commands.filter(([label, keys]) => !q || (label + ' ' + keys).toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(shown.length - 1, 0));
    list.innerHTML = '';
    shown.forEach(([label], k) => {
      const li = document.createElement('li');
      li.textContent = label;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', k === sel);
      li.addEventListener('click', () => shown[k][2]());
      li.addEventListener('mousemove', () => { if (sel !== k) { sel = k; render(); } });
      list.appendChild(li);
    });
    if (!shown.length) list.innerHTML = '<li class="dim">nothing here. try "story" or "site"</li>';
  }
  const openCmd = () => { input.value = ''; input.placeholder = 'Type to jump: story, aftercare, sites, store…'; sel = 0; render(); open(cmd); input.focus(); };
  $('#cmdBtn').addEventListener('click', openCmd);
  input.addEventListener('input', () => { sel = 0; render(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(shown.length, 1); render(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % Math.max(shown.length, 1); render(); }
    if (e.key === 'Enter' && shown[sel]) { e.preventDefault(); shown[sel][2](); }
  });
  addEventListener('keydown', e => {
    const typing = /input|textarea/i.test(document.activeElement?.tagName) && !cmd.open;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmd.open ? cmd.close() : openCmd(); }
    else if (!typing && e.key === '/' && !cmd.open && !skim.open) { e.preventDefault(); openCmd(); }
  });
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) $('#cmdBtn kbd').textContent = 'Ctrl K';

  /* ── Contact form → mailto ── */
  const form = $('#contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const name = (d.get('name') || '').toString().trim();
    const msg = (d.get('message') || '').toString().trim();
    const note = $('#formNote');
    if (!name || !msg) { note.textContent = 'Add your name and a message first.'; note.classList.add('accent'); return; }
    const subject = `${d.get('topic')} — from ${name}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg + '\n\n— ' + name)}`;
    note.classList.remove('accent');
    note.textContent = 'Your email app should open now. If not, write to ' + EMAIL + '.';
  });
})();
