// Shared page controller: loads real data, renders SVG figures and KaTeX
// equations, builds the sticky table of contents, updates the colophon/HUD,
// and connects the WebGPU 3D economic space mode (fold.js).

import { t, LANG } from './i18n.js';

const $ = (s) => document.querySelector(s);

async function renderMath(root) {
  const eqs = [...root.querySelectorAll('.eq[data-tex], .math[data-tex]')];
  if (!eqs.length) return;
  try {
    if (!window.katex) {
      if (!document.querySelector('link[data-katex]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.dataset.katex = '1';
        link.href = 'https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.min.css';
        document.head.appendChild(link);
      }
      const mod = await import('https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.mjs');
      window.katex = mod.default ?? mod;
    }
    for (const el of eqs) {
      const displayMode = el.classList.contains('eq');
      window.katex.render(el.dataset.tex, el, { displayMode, throwOnError: false });
    }
  } catch (err) {
    // Graceful fallback: keep the readable HTML math already inside each element.
    console.warn('[katex] fallback to HTML math:', err.message);
  }
}

function buildStickyToc(sheet) {
  const stages = [...sheet.querySelectorAll('.stage[data-no][id]')];
  if (stages.length < 2) return () => {};
  const toc = document.createElement('aside');
  toc.className = 'page-toc';
  toc.setAttribute('aria-label', LANG === 'ko' ? '목차' : 'Contents');
  const items = stages.map((s) => `<li><a href="#${s.id}"><span>${s.dataset.no}</span>${s.dataset.name}</a></li>`).join('');
  toc.innerHTML = `<p class="page-toc-title">${LANG === 'ko' ? '목차' : 'Contents'}</p><ol>${items}</ol>`;
  document.body.appendChild(toc);
  const links = new Map(stages.map((s) => [s.dataset.no, toc.querySelector(`a[href="#${s.id}"]`)]));
  return (activeNo) => {
    for (const [no, a] of links) a?.classList.toggle('active', no === activeNo);
  };
}

export async function setupPage({ figs, constructs, world = null, whole = null, archive = null, build = null, files = [], agents = {}, stages = 8, unit = 'Stage', part = 'Part 1', name = '', data: extra = {} }) {
  const sheet = $('#sheet');
  const data = { ...extra };
  await Promise.all(files.map(async (f) => {
    try {
      const r = await fetch(`data/${f}.json`);
      data[f] = r.ok ? await r.json() : null;
    } catch {
      data[f] = null;
    }
  }));
  await document.fonts.ready;
  await renderMath(sheet);

  function draw(fig) {
    const fn = figs[fig.dataset.fig];
    const art = fig.querySelector('.fig-art');
    if (!fn || !art) return;
    art.replaceChildren();
    art.className = 'fig-art';
    try {
      fn(art, data);
    } catch (err) {
      console.error(`Figure ${fig.dataset.fig}`, err);
      art.replaceChildren();
      const p = document.createElement('p');
      p.className = 'fig-error';
      p.textContent = `Figure ${fig.dataset.fig} could not be drawn (${err.message}). The text beside it describes it in full.`;
      art.appendChild(p);
    }
  }
  for (const fig of sheet.querySelectorAll('figure[data-fig]')) draw(fig);

  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) {
    const keep = new ResizeObserver(() => target.scrollIntoView({ block: 'start' }));
    keep.observe(sheet);
    const MOVES = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    const stop = () => { keep.disconnect(); for (const e of MOVES) removeEventListener(e, stop); };
    for (const e of MOVES) addEventListener(e, stop, { passive: true });
    setTimeout(stop, 5000);
  }

  for (const st of sheet.querySelectorAll('.stage[data-no]')) {
    for (const eq of st.querySelectorAll('.eq')) eq.dataset.ch = `${st.dataset.no}.`;
  }

  const updateToc = buildStickyToc(sheet);

  // colophon / HUD counts
  const tb = { sheet: $('#tb-sheet'), name: $('#tb-course'), agents: $('#tb-agents'), figs: $('#tb-figs'), eqs: $('#tb-eqs') };
  let marks = [];
  function measure() {
    const top = (el) => el.getBoundingClientRect().top + scrollY;
    marks = [
      ...[...sheet.querySelectorAll('.stage[data-no]')].map((s) => ({ y: top(s), stage: s })),
      ...[...sheet.querySelectorAll('figure[data-fig]')].map((f) => ({ y: top(f) + f.offsetHeight * 0.5, fig: true })),
      ...[...sheet.querySelectorAll('.eq')].map((e) => ({ y: top(e), eq: true })),
    ].sort((a, b) => a.y - b.y);
  }
  let last = '';
  let fold = null;
  function update() {
    const line = fold?.focus != null ? fold.focus + innerHeight * 0.05 : scrollY + innerHeight * 0.35;
    let stage = null;
    let nf = 0;
    let ne = 0;
    for (const m of marks) {
      if (m.y > line) break;
      if (m.stage) stage = m.stage;
      if (m.fig) nf++;
      if (m.eq) ne++;
    }
    const no = stage?.dataset.no;
    const key = `${no}|${nf}|${ne}`;
    if (key === last) return;
    last = key;
    updateToc(no ?? null);
    if (!tb.sheet) return;
    tb.sheet.textContent = no ? t(`${unit} ${no} of ${stages}`) : t(part);
    tb.name.textContent = stage?.dataset.name ?? t(name);
    if (tb.agents) tb.agents.textContent = String(no ? agents[no] ?? 0 : 0);
    if (tb.figs) tb.figs.textContent = String(nf);
    if (tb.eqs) tb.eqs.textContent = String(ne);
  }
  function relayout() {
    measure();
    last = '';
    update();
  }
  relayout();
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', relayout);
  new ResizeObserver(relayout).observe(sheet);

  // WebGPU 3D economic space mode: accessible from the top nav bar AND the colophon/HUD
  const btn = $('#unfold');
  const status = $('#tb-status');
  let navBtn = null;
  const nav = $('nav.site');
  if (nav && btn) {
    const tools = document.createElement('span');
    tools.className = 'nav-tools';
    navBtn = document.createElement('button');
    navBtn.type = 'button';
    navBtn.className = 'nav-fold';
    navBtn.hidden = true;
    navBtn.setAttribute('aria-pressed', 'false');
    navBtn.textContent = LANG === 'ko' ? '3차원 공간 보기' : 'Open 3D space';
    tools.appendChild(navBtn);
    const langs = nav.querySelector('.langs');
    if (langs) nav.insertBefore(tools, langs);
    else nav.appendChild(tools);
  }

  const setLabel = (on) => {
    const label = LANG === 'ko'
      ? (on ? '평면 지면으로 돌아가기' : '3차원 공간 보기')
      : (on ? t('Lay the page flat') : t('Fold the page into space'));
    for (const b of [btn, navBtn].filter(Boolean)) {
      b.textContent = label;
      b.setAttribute('aria-pressed', String(on));
    }
  };

  if (btn) {
    try {
      const { createFold } = await import('./fold.js');
      fold = await createFold({ canvas: $('#stage'), sheet, labelsRoot: $('#expo-labels'), constructs, data, world, whole, archive, build, onChange: setLabel });
      if (!fold.supported) {
        status.textContent = LANG === 'ko'
          ? '3차원 공간 모드는 WebGPU와 HTML-in-Canvas를 지원하는 브라우저에서 작동한다. 평면 지면은 단독으로 완결된다.'
          : `${t('The fold needs WebGPU with HTML-in-Canvas.')} ${t(fold.reason)} ${t('The flat page is complete on its own.')}`;
        fold = null;
      } else {
        setLabel(false);
        btn.hidden = false;
        if (navBtn) navBtn.hidden = false;
        for (const p of sheet.querySelectorAll('.needs-fold')) p.hidden = false;
        const toggle = async () => {
          if (fold.open) {
            fold.fold();
            return;
          }
          for (const b of [btn, navBtn].filter(Boolean)) b.disabled = true;
          status.textContent = '';
          try {
            await fold.unfold();
            last = '';
            update();
          } catch (err) {
            console.error(err);
            status.textContent = `${t('Could not fold the page:')} ${err.message}`;
          } finally {
            for (const b of [btn, navBtn].filter(Boolean)) b.disabled = false;
          }
        };
        btn.addEventListener('click', toggle);
        navBtn?.addEventListener('click', toggle);
        addEventListener('keydown', (ev) => {
          if (ev.key === 'Escape' && fold.open) fold.fold();
        });
      }
    } catch (err) {
      console.error(err);
      status.textContent = `${t('The fold could not start:')} ${err.message}. ${t('The flat page is complete on its own.')}`;
    }
  }

  if (fold && new URLSearchParams(location.search).has('perf')) probe(fold);

  return {
    data,
    redraw(id) {
      const fig = sheet.querySelector(`figure[data-fig="${id}"]`);
      if (fig) draw(fig);
      fold?.refresh(id);
    },
  };
}

function probe(fold) {
  const q = new URLSearchParams(location.search);
  const walk = q.get('perf') === 'walk';
  const speed = Number(q.get('speed')) || 420;
  const out = document.createElement('p');
  out.className = 'tb-perf';
  out.setAttribute('aria-hidden', 'true');
  document.querySelector('.titleblock')?.appendChild(out);
  const times = [];
  const stat = () => {
    const t = [...times].sort((a, b) => a - b);
    const at = (f) => t[Math.min(t.length - 1, Math.floor(f * t.length))] ?? 0;
    return { frames: t.length, median: at(0.5), p95: at(0.95), p99: at(0.99), slowest: t.at(-1) ?? 0 };
  };
  let gpu = '';
  navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' }).then((a) => {
    const i = a?.info;
    gpu = i ? [i.vendor, i.architecture, i.description].filter(Boolean).join(' ') : '';
  });
  window.__perf = { times, stat, get gpu() { return gpu; } };
  let last = 0;
  let shown = 0;
  let done = false;
  let walked = 0;
  const tick = (now) => {
    if (fold.open && last) {
      const dt = now - last;
      if (dt < 1000) times.push(dt);
      if (walk && !done) {
        walked += (speed * Math.min(dt, 100)) / 1000;
        const end = document.documentElement.scrollHeight - innerHeight;
        scrollTo({ top: Math.min(end, walked), behavior: 'instant' });
        if (walked >= end) done = true;
      }
    }
    last = now;
    if (now - shown > 1000 && times.length) {
      shown = now;
      const S = stat();
      out.textContent = `${walk ? (done ? 'Walk done. ' : 'Walking. ') : ''}Frames ${S.frames}: median ${S.median.toFixed(1)} ms, 95% ${S.p95.toFixed(1)}, 99% ${S.p99.toFixed(1)}, slowest ${S.slowest.toFixed(1)}${gpu ? `. ${gpu}` : ''}`;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  if (walk) out.textContent = 'Open 3D space to start the walk.';
}
