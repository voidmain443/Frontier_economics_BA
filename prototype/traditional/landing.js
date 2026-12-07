// The landing page (index.html / index.ko.html): Figure 0 (Section A–A of the
// demand surface p(q, I)), the static SVG prerequisite map of Works 1–8, and
// the structured 22-book, 353-chapter curriculum register.

import { BOOKS, WORKS, SHELF, chaptersOf } from './books.js';
import { t, localHref, LANG } from './i18n.js';

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, parent = null, text = null) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
};
const label = (attrs, parent, s) => {
  const e = el('text', attrs, parent);
  let last = 0;
  for (const m of s.matchAll(/_(\w)/g)) {
    if (m.index > last) e.appendChild(document.createTextNode(s.slice(last, m.index)));
    el('tspan', { 'font-size': '0.7em', dy: '0.3em' }, e, m[1]);
    el('tspan', { dy: '-0.3em' }, e, '\u200a');
    last = m.index + m[0].length;
  }
  if (last < s.length) e.appendChild(document.createTextNode(s.slice(last)));
  return e;
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ---------------------------------------------------------------- Figure 0

const Q0 = 0.4, Q1 = 8, I1 = 8, I0 = 4, IHI = 6.5;
const price = (q, I) => ((4 + 0.3 * I) * 1.5) / (q + 1.1);

function sectionDrawing(host) {
  const W = 940, H = 440;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'plot hero-plot', role: 'img', 'aria-label': t('The demand surface p(q, I), cut at income I₀; the cut is the textbook demand curve, drawn flat beside it.') });
  const defs = el('defs', {}, svg);
  const mk = el('marker', { id: 'hero-ah', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
  el('path', { d: 'M0,1 L10,5 L0,9 z', class: 'ahead' }, mk);

  const O = { x: 74, y: 392 };
  const S = (q, I, p) => [O.x + q * 40 + I * 21, O.y - p * 37 - I * 12.5];
  const pts = (arr) => arr.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const curve = (I, n = 40) => Array.from({ length: n + 1 }, (_, k) => {
    const q = Q0 + ((Q1 - Q0) * k) / n;
    return S(q, I, price(q, I));
  });

  const g = el('g', {}, svg);
  el('polygon', { points: pts([S(0, 0, 0), S(Q1 + 0.6, 0, 0), S(Q1 + 0.6, I1, 0), S(0, I1, 0)]), class: 'hero-floor' }, g);
  for (let I = 1; I < I1; I++) el('line', { x1: S(0, I, 0)[0], y1: S(0, I, 0)[1], x2: S(Q1 + 0.6, I, 0)[0], y2: S(Q1 + 0.6, I, 0)[1], class: 'ln guide' }, g);

  const axis = (a, b, lbl, cls, dx, dy) => {
    el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'ln axis', 'marker-end': 'url(#hero-ah)' }, g);
    el('text', { x: b[0] + dx, y: b[1] + dy, class: `lb it ${cls}` }, g, lbl);
  };
  axis(S(0, 0, 0), S(Q1 + 1.1, 0, 0), 'q', '', 6, 6);
  axis(S(0, 0, 0), S(0, I1 + 1, 0), 'I', 'cb', 6, 2);
  axis(S(0, 0, 0), S(0, 0, 7.6), 'p', '', -6, -8);
  el('text', { x: S(0, I1 + 1, 0)[0] + 18, y: S(0, I1 + 1, 0)[1] + 2, class: 'lb note cb' }, g, t('income'));

  const strip = (j) => {
    const back = curve(j + 1), front = curve(j).reverse();
    const tint = 5 + 9 * (1 - j / I1);
    el('polygon', { points: pts([...back, ...front]), class: 'hero-strip', style: `fill: color-mix(in srgb, #234c96 ${tint.toFixed(1)}%, #ffffff)` }, g);
    for (let q = 1; q <= Q1; q++) {
      el('line', { x1: S(q, j, price(q, j))[0], y1: S(q, j, price(q, j))[1], x2: S(q, j + 1, price(q, j + 1))[0], y2: S(q, j + 1, price(q, j + 1))[1], class: 'ln thin hero-mesh' }, g);
    }
    el('polyline', { points: pts(curve(j + 1)), class: 'ln thin hero-mesh' }, g);
  };
  for (let j = I1 - 1; j >= I0; j--) strip(j);

  const PL = [S(-0.3, I0, -0.25), S(Q1 + 0.6, I0, -0.25), S(Q1 + 0.6, I0, 7.1), S(-0.3, I0, 7.1)];
  el('polygon', { points: pts(PL), class: 'hero-plane' }, g);
  const cutA = S(-0.9, I0, -0.25), cutB = S(Q1 + 1.2, I0, -0.25);
  el('line', { x1: cutA[0], y1: cutA[1], x2: cutB[0], y2: cutB[1], class: 'hero-cut' }, g);
  for (const [c, side] of [[cutA, -1], [cutB, 1]]) {
    el('line', { x1: c[0], y1: c[1], x2: c[0] - 13, y2: c[1] + 22, class: 'ln md', 'marker-end': 'url(#hero-ah)' }, g);
    el('text', { x: c[0] + (side < 0 ? -24 : 5), y: c[1] + 8, class: 'lb hero-sec' }, g, 'A');
  }
  const sl = curve(I0, 60);
  el('polyline', { points: pts(sl), class: 'ln thick md' }, g);
  const tag = S(0.1, I0, 6.55);
  label({ x: tag[0], y: tag[1], class: 'lb note cb' }, g, t('held: I = I_0'));

  for (let j = I0 - 1; j >= 0; j--) strip(j);
  el('polyline', { points: pts(curve(0)), class: 'ln thin hero-mesh' }, g);
  const top = S(Q0, I1, price(Q0, I1));
  el('text', { x: top[0] + 12, y: top[1] - 6, class: 'lb it' }, g, 'p(q, I)');

  const P = { x: 646, y: 392, w: 262, h: 270 };
  const X = (q) => P.x + (q / (Q1 + 0.6)) * P.w;
  const Y = (p) => P.y - (p / 7.4) * P.h;
  const f = el('g', {}, svg);
  el('rect', { x: P.x - 34, y: P.y - P.h - 54, width: P.w + 60, height: P.h + 96, class: 'hero-sheet' }, f);
  el('text', { x: P.x - 22, y: P.y - P.h - 30, class: 'lb hero-sec' }, f, t('Section A–A'));
  el('line', { x1: P.x, y1: P.y, x2: P.x + P.w + 8, y2: P.y, class: 'ln axis', 'marker-end': 'url(#hero-ah)' }, f);
  el('line', { x1: P.x, y1: P.y, x2: P.x, y2: P.y - P.h - 8, class: 'ln axis', 'marker-end': 'url(#hero-ah)' }, f);
  el('text', { x: P.x + P.w + 12, y: P.y + 6, class: 'lb it' }, f, 'q');
  el('text', { x: P.x - 6, y: P.y - P.h - 14, class: 'lb it' }, f, 'p');
  const line2 = (I, n = 60) => Array.from({ length: n + 1 }, (_, k) => {
    const q = Q0 + ((Q1 - Q0) * k) / n;
    return [X(q), Y(price(q, I))];
  });
  el('polyline', { points: pts(line2(IHI)), class: 'ln dash cb' }, f);
  el('polyline', { points: pts(line2(I0)), class: 'ln thick md' }, f);
  label({ x: X(Q1) - 4, y: Y(price(Q1, I0)) + 26, class: 'lb it md', 'text-anchor': 'end' }, f, 'D(p; I_0)');
  label({ x: X(2.1) + 6, y: Y(price(2.1, IHI)) - 8, class: 'lb note cb' }, f, t('I_1 > I_0: another section'));
  el('text', { x: P.x + 4, y: P.y + 30, class: 'lb note' }, f, t('the textbook keeps only this'));

  const from = S(Q1 + 0.6, I0, 3.4);
  el('path', { d: `M${from[0] + 4},${from[1]} C${from[0] + 40},${from[1] - 30} ${P.x - 70},${P.y - 210} ${P.x - 38},${P.y - 200}`, class: 'ln guide', 'marker-end': 'url(#hero-ah)' }, svg);

  host.appendChild(svg);
}

// ---------------------------------------------------------------- Works 1–8 SVG DAG

function worksDag(host) {
  const archive = localHref('archive.html');
  const W = 900, H = 178;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': LANG === 'ko' ? '여덟 가지 작업의 선후행 경로' : 'Prerequisite order of the eight works' });
  const defs = el('defs', {}, svg);
  const mk = el('marker', { id: 'dag-ah', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto' }, defs);
  el('path', { d: 'M0,1 L10,5 L0,9 z', fill: '#525962' }, mk);

  const pos = {
    1: [68, 89],
    2: [204, 89],
    3: [350, 44],
    4: [496, 44],
    5: [423, 134],
    6: [648, 44],
    7: [648, 134],
    8: [812, 89],
  };
  const bw = 114, bh = 46;
  const edges = [[1, 2], [2, 3], [2, 5], [3, 4], [4, 6], [5, 6], [4, 7], [5, 7], [6, 8], [7, 8]];
  for (const [a, b] of edges) {
    const [x1, y1] = pos[a], [x2, y2] = pos[b];
    const sx = x1 + bw / 2, ex = x2 - bw / 2;
    const mx = (sx + ex) / 2;
    el('path', {
      d: Math.abs(y1 - y2) < 2 ? `M${sx},${y1} L${ex - 2},${y2}` : `M${sx},${y1} C${mx},${y1} ${mx},${y2} ${ex - 2},${y2}`,
      fill: 'none', stroke: '#7a828c', 'stroke-width': '1.35', 'marker-end': 'url(#dag-ah)',
    }, svg);
  }
  const namesKo = {
    1: '읽기', 2: '풀이', 3: '증명', 4: '거시 모형화',
    5: '측정과 식별', 6: '수치 계산', 7: '심사와 정책 분석', 8: '방법론과 첫 논문',
  };
  const subKo = {
    1: '1·2권 (31장)', 2: '3·5·6·7권', 3: '4·6·7권', 4: '8권 (20장)',
    5: '5·9권 (29장)', 6: '10권 (18장)', 7: '11~21권 (167장)', 8: '22권 (14장)',
  };
  for (const w of WORKS) {
    const [cx, cy] = pos[w.no];
    const a = el('a', { href: `${archive}#w-${w.no}` }, svg);
    el('rect', {
      x: cx - bw / 2, y: cy - bh / 2, width: bw, height: bh, rx: 3,
      fill: w.no === 8 ? '#f6efe9' : '#faf9f5',
      stroke: w.no === 8 ? '#a93535' : '#234c96',
      'stroke-width': '1.25',
    }, a);
    el('text', {
      x: cx, y: cy - 3, 'text-anchor': 'middle',
      style: 'font: 600 12.5px var(--draft); fill: #1a1e24;',
    }, a, `${w.no}. ${LANG === 'ko' ? namesKo[w.no] : w.name}`);
    el('text', {
      x: cx, y: cy + 14, 'text-anchor': 'middle',
      style: 'font: 400 10.5px var(--draft); fill: #525962;',
    }, a, LANG === 'ko' ? subKo[w.no] : `${BOOKS.filter((b) => b.read[w.no]).reduce((s, b) => s + b.read[w.no].length, 0)} ch`);
  }
  host.replaceChildren(svg);
}

// ---------------------------------------------------------------- 22-book Register Table

function registerTable(host) {
  const works = (b) => Object.keys(b.read).map(Number).sort((x, y) => x - y);
  const groups = LANG === 'ko'
    ? [
        ['core', '핵심 10권 (172장)', '1~10권은 경제학 분석의 여섯 가지 방법과 핵심 이론·실증·계산의 토대를 구축한다.'],
        ['field', '각론 11권 (167장)', '11~21권은 핵심 모형에 특정 부문·마찰·제도를 추가하며, 작업 4(거시)와 작업 5(계량) 이후에 읽는다.'],
        ['last', '마지막 책 1권 (14장)', '22권은 세 분야 이상의 각론을 마친 뒤 경제학의 방법론·측정·메타과학을 검토하고 첫 논문으로 마무리한다.'],
      ]
    : [
        ['core', 'Core: ten books (172 chapters)', 'Books 1–10 build the analytical, empirical, and computational core.'],
        ['field', 'Field books: eleven books (167 chapters)', 'Books 11–21 each add a sector, friction, or institution to the core after Works 4 and 5.'],
        ['last', 'Capstone: one book (14 chapters)', 'Book 22 revisits methodology, measurement, and metascience and concludes with a first paper.'],
      ];
  const archive = localHref('archive.html');
  const koStatus = (b) => {
    const n = SHELF[b.id]?.ko?.length ?? 0;
    if (n === 0) return LANG === 'ko' ? '<span class="gap-badge">국내 교재 없음</span>' : '<span class="gap-badge">No Korean text</span>';
    if (b.id === 'probability') return LANG === 'ko' ? '<span class="stale-badge">1종 (2013년 판)</span>' : '<span class="stale-badge">1 (2013 ed.)</span>';
    return LANG === 'ko' ? `${n}종` : `${n} texts`;
  };
  const cols = LANG === 'ko'
    ? ['권', '교재명', '핵심 질문', '장 수', '작업', '현행 한국어 교재']
    : ['No.', 'Book', 'Core question', 'Chapters', 'Work', 'Korean texts'];

  host.innerHTML = groups.map(([side, name, note]) => {
    const rows = BOOKS.filter((b) => b.side === side).map((b) => {
      const ws = works(b).map((w) => `<a href="${archive}#w-${w}">${w}</a>`).join(', ');
      return `<tr>
        <td class="col-no">${String(b.no).padStart(2, '0')}</td>
        <td class="col-title"><a href="${archive}#b-${b.id}">${esc(t(b.name))}</a></td>
        <td>${esc(t(b.question))}</td>
        <td class="col-ch">${chaptersOf(b).length}</td>
        <td class="col-wk">${ws}</td>
        <td class="col-ko">${koStatus(b)}</td>
      </tr>`;
    }).join('');
    return `<section class="register-group">
      <h3>${esc(name)}</h3>
      <p class="shelf-note">${esc(note)}</p>
      <div class="partslist">
        <table class="register-table">
          <thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </section>`;
  }).join('');
}

function legend(host) {
  const namesKo = {
    1: '읽기', 2: '풀이', 3: '증명', 4: '거시 모형화',
    5: '측정과 식별', 6: '수치 계산', 7: '심사와 정책 분석', 8: '방법론과 첫 논문',
  };
  host.innerHTML = WORKS.map((w) => `<li><span class="wk">${w.no}</span><b>${esc(LANG === 'ko' ? namesKo[w.no] : t(w.name))}</b><i>${esc(t(w.hands))}</i></li>`).join('');
}

const fig = document.querySelector('#hero-fig');
if (fig) sectionDrawing(fig);
const dag = document.querySelector('#works-dag');
if (dag) worksDag(dag);
const works = document.querySelector('#works-legend');
if (works) legend(works);
const books = document.querySelector('#book-shelf');
if (books) registerTable(books);
