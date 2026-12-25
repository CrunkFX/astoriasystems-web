// Mercy UI charts: SVG, no dependencies. Colours come from mercy.css.

const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs = {}, parent) => {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  parent?.append(n);
  return n;
};
const html = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};

/** Round axis values that cover min to max. */
export function ticks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const raw = (max - min) / count;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].find((s) => s * power >= raw * 0.999) * power;
  const from = Math.floor(min / step + 1e-9);
  const to = Math.ceil(max / step - 1e-9);
  return Array.from({ length: to - from + 1 }, (_, i) => Number(((from + i) * step).toPrecision(12)));
}

const isNumber = (v) => typeof v === 'number' && Number.isFinite(v);
const color = (s, i) => `mc-s${s.color ?? i + 1}`;

function chart(root, options, kind, draw) {
  let o;
  let active = -1;
  let view;
  let width = 0;
  const plot = html('div', 'mc-chart__plot');
  const tip = html('div', 'mc-chart__tip');
  tip.hidden = true;
  tip.setAttribute('role', 'status');
  plot.tabIndex = 0;
  plot.setAttribute('role', 'group');

  const format = (v) => (isNumber(v) ? (o.format ? o.format(v) : `${v.toLocaleString(o.locale, { maximumFractionDigits: 2 })}${o.unit ? ` ${o.unit}` : ''}`) : '–');

  function table() {
    const t = html('table', 'mc-table');
    const head = t.createTHead().insertRow();
    head.append(Object.assign(html('th', '', o.categoryLabel ?? ''), { scope: 'col' }), ...o.series.map((s) => Object.assign(html('th', 'mc-num', s.name), { scope: 'col' })));
    const body = t.createTBody();
    o.labels.forEach((l, i) => {
      const r = body.insertRow();
      r.append(html('td', 'mc-main', l), ...o.series.map((s) => html('td', 'mc-num', format(s.values[i]))));
    });
    const d = html('details', 'mc-chart__data');
    const wrap = html('div', 'mc-tablewrap');
    wrap.tabIndex = 0;
    wrap.append(t);
    d.append(html('summary', '', o.tableLabel ?? 'Show data'), wrap);
    if (o.limits?.length) wrap.append(html('p', 'mc-muted', o.limits.map((l) => `${l.name}: ${format(l.value)}`).join(', ')));
    return d;
  }

  function build() {
    root.classList.add('mc-chart');
    const head = html('div', 'mc-chart__head');
    if (o.title) head.append(html('p', 'mc-chart__title', o.title));
    if (o.series.length > 1) {
      const legend = html('ul', `mc-legend${kind === 'line' ? ' mc-legend--line' : ''}`);
      legend.append(...o.series.map((s, i) => html('li', color(s, i), s.name)));
      head.append(legend);
    }
    plot.setAttribute('aria-label', o.label ?? o.title ?? '');
    root.replaceChildren(...(head.childNodes.length ? [head] : []), plot, table());
    render();
  }

  function render() {
    width = plot.clientWidth;
    if (!width) return;
    active = -1;
    const s = svg('svg', { 'aria-hidden': 'true' });
    plot.replaceChildren(s, tip);
    tip.hidden = true;
    plot.classList.remove('mc-chart__plot--active');
    view = draw({ s, width, o, format });
    s.setAttribute('viewBox', `0 0 ${width} ${view.height}`);
    s.setAttribute('height', view.height);
  }

  function show(i) {
    if (!view || !o.labels.length) return;
    active = i;
    const on = i >= 0;
    plot.classList.toggle('mc-chart__plot--active', on);
    view.mark(i);
    tip.hidden = !on;
    if (!on) return;
    const dl = html('dl');
    o.series.forEach((x, n) => dl.append(html('dt', color(x, n), x.name), html('dd', '', format(x.values[i]))));
    for (const l of o.limits ?? []) dl.append(html('dt', '', l.name), html('dd', '', format(l.value)));
    tip.replaceChildren(html('p', 'mc-muted', o.labels[i]), dl);
    const [x, y] = view.position(i);
    const w = tip.offsetWidth;
    const left = x + 12 + w > width ? x - 12 - w : x + 12;
    tip.style.transform = `translate(${Math.max(0, Math.min(width - w, left))}px, ${Math.max(0, y)}px)`;
  }

  plot.addEventListener('pointermove', (e) => {
    const box = plot.getBoundingClientRect();
    const i = view?.find(e.clientX - box.left, e.clientY - box.top) ?? -1;
    if (i !== active) show(i);
  });
  plot.addEventListener('pointerleave', () => show(-1));
  plot.addEventListener('blur', () => show(-1));
  plot.addEventListener('keydown', (e) => {
    const last = o.labels.length - 1;
    const to = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active < 0 ? last : active - 1, ArrowUp: active < 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (e.key === 'Escape' && active >= 0) { e.stopPropagation(); show(-1); }
    if (to === undefined) return;
    e.preventDefault();
    show(Math.max(0, Math.min(last, to)));
  });

  const observer = new ResizeObserver(() => { if (Math.abs(plot.clientWidth - width) > 0.5) render(); });
  const update = (next) => { o = { height: 200, limits: [], ...o, ...next }; build(); };
  update(options);
  observer.observe(plot);
  return { update, destroy() { observer.disconnect(); root.replaceChildren(); } };
}

const measure = (s, texts) => {
  const t = svg('text', {}, s);
  const w = Math.max(0, ...texts.map((x) => { t.textContent = x; return t.getComputedTextLength(); }));
  t.remove();
  return Math.ceil(w);
};

/** Value axis, limits and category labels of an upright chart. */
function frame({ s, width, o }, values, zero) {
  const all = [...values.filter(isNumber), ...o.limits.map((l) => l.value)];
  if (zero || !all.length) all.push(0);
  const t = ticks(Math.min(...all), Math.max(...all));
  const [lo, hi] = [t[0], t.at(-1)];
  const names = t.map((v) => v.toLocaleString(o.locale, Math.abs(hi) >= 1e4 ? { notation: 'compact' } : {}));
  const left = measure(s, names) + 8;
  const top = o.unit || o.limits.length ? 18 : 8;
  const bottom = o.height - 22;
  const y = (v) => bottom - ((v - lo) / (hi - lo)) * (bottom - top);
  const right = width - 6;
  for (const l of o.limits) {
    if (l.zone === 'above') svg('rect', { class: 'mc-chart__zone', x: left, width: right - left, y: top, height: Math.max(0, y(l.value) - top) }, s);
    if (l.zone === 'below') svg('rect', { class: 'mc-chart__zone', x: left, width: right - left, y: y(l.value), height: Math.max(0, bottom - y(l.value)) }, s);
  }
  t.forEach((v, i) => {
    svg('line', { class: v === 0 || (i === 0 && lo > 0) ? 'mc-chart__axis' : 'mc-chart__grid', x1: left, x2: right, y1: y(v), y2: y(v) }, s);
    svg('text', { x: left - 8, y: y(v) + 4, 'text-anchor': 'end' }, s).textContent = names[i];
  });
  if (o.unit) svg('text', { x: 0, y: 8 }, s).textContent = o.unit;
  const labels = (x) => {
    const room = Math.max(1, Math.abs(x(1) - x(0)) || right - left);
    const every = Math.ceil((measure(s, o.labels) + 10) / room);
    const last = o.labels.length - 1;
    o.labels.forEach((l, i) => {
      if (i % every) return;
      const half = measure(s, [l]) / 2;
      svg('text', { x: Math.min(width - half, Math.max(left, x(i))), y: o.height - 5, 'text-anchor': last < 0 ? 'start' : 'middle' }, s).textContent = l;
    });
  };
  const limits = (format) => {
    for (const l of o.limits) {
      svg('line', { class: 'mc-chart__limit', x1: left, x2: right, y1: y(l.value), y2: y(l.value) }, s);
      svg('text', { x: right, y: y(l.value) - 5, 'text-anchor': 'end' }, s).textContent = `${l.name} ${format(l.value)}`;
    }
  };
  return { left, right, top, bottom, y, labels, limits };
}

/**
 * Line chart.
 * { labels, series: [{ name, values, color? }], unit?, title?, label?, area?, zero?, height?, locale?, format?,
 *   limits?: [{ name, value, zone?: 'above' | 'below' }], tableLabel?, categoryLabel? }
 * A value of null leaves a gap.
 */
export function lineChart(root, options) {
  return chart(root, options, 'line', (c) => {
    const { s, o, format } = c;
    const f = frame(c, o.series.flatMap((x) => x.values), o.zero ?? o.area);
    const n = o.labels.length;
    const pad = 6;
    const x = (i) => (n < 2 ? (f.left + f.right) / 2 : f.left + pad + (i / (n - 1)) * (f.right - f.left - 2 * pad));
    f.labels(x);
    f.limits(format);
    const base = Math.min(f.bottom, Math.max(f.top, f.y(0)));
    o.series.forEach((r, k) => {
      const g = svg('g', { class: color(r, k) }, s);
      const runs = [];
      r.values.forEach((v, i) => {
        if (!isNumber(v)) return;
        if (i && isNumber(r.values[i - 1])) runs.at(-1).push(i); else runs.push([i]);
      });
      for (const run of runs) {
        const d = run.map((i, j) => `${j ? 'L' : 'M'}${x(i).toFixed(1)} ${f.y(r.values[i]).toFixed(1)}`).join('');
        if (o.area) svg('path', { class: 'mc-chart__area', d: `${d}L${x(run.at(-1))} ${base}L${x(run[0])} ${base}Z` }, g);
        svg('path', { class: 'mc-chart__line', d }, g);
        if (run.length === 1) svg('circle', { class: 'mc-chart__dot', r: 4, cx: x(run[0]), cy: f.y(r.values[run[0]]) }, g);
      }
      const end = runs.at(-1)?.at(-1);
      if (end !== undefined) svg('circle', { class: 'mc-chart__dot', r: 5, cx: x(end), cy: f.y(r.values[end]) }, g);
    });
    const hover = svg('g', { visibility: 'hidden' }, s);
    const cross = svg('line', { class: 'mc-chart__cross', y1: f.top, y2: f.bottom }, hover);
    const dots = o.series.map((r, k) => svg('circle', { class: 'mc-chart__dot', r: 5 }, svg('g', { class: color(r, k) }, hover)));
    return {
      height: o.height,
      find: (px) => (px < f.left - 12 ? -1 : Math.max(0, Math.min(n - 1, Math.round(((px - x(0)) / ((x(n - 1) - x(0)) || 1)) * (n - 1))))),
      position: (i) => [x(i), f.top],
      mark(i) {
        hover.setAttribute('visibility', i < 0 ? 'hidden' : 'visible');
        if (i < 0) return;
        cross.setAttribute('x1', x(i));
        cross.setAttribute('x2', x(i));
        o.series.forEach((r, k) => {
          const v = r.values[i];
          dots[k].setAttribute('display', isNumber(v) ? 'inline' : 'none');
          if (isNumber(v)) { dots[k].setAttribute('cx', x(i)); dots[k].setAttribute('cy', f.y(v)); }
        });
      },
    };
  });
}

/** Bar with rounded end and square foot. dir: up, down, right. */
const bar = (x, y, w, h, dir, round = true) => {
  const r = round ? Math.min(4, w / (dir === 'right' ? 1 : 2), h / (dir === 'right' ? 2 : 1)) : 0;
  if (dir === 'right') return `M${x} ${y}h${w - r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${r - w}z`;
  if (dir === 'down') return `M${x} ${y}h${w}v${h - r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}z`;
  return `M${x} ${y + h}v${r - h}a${r} ${r} 0 0 1 ${r} ${-r}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - r}z`;
};

/**
 * Bar chart. Options as for lineChart, plus stacked? and horizontal?.
 * Horizontal charts show one series with values of zero or more.
 */
export function barChart(root, options) {
  return chart(root, options, 'bar', (c) => (c.o.horizontal ? rows(c) : columns(c)));
}

function columns(c) {
  const { s, o, format } = c;
  const n = o.labels.length;
  const sums = o.labels.flatMap((_, i) => {
    const v = o.series.map((r) => r.values[i]).filter(isNumber);
    return [v.filter((a) => a > 0).reduce((a, b) => a + b, 0), v.filter((a) => a < 0).reduce((a, b) => a + b, 0)];
  });
  const f = frame(c, o.stacked ? sums : o.series.flatMap((r) => r.values), true);
  const band = (f.right - f.left) / Math.max(1, n);
  const x = (i) => f.left + band * (i + 0.5);
  f.labels(x);
  const per = o.stacked ? 1 : o.series.length;
  const w = Math.max(2, Math.min(24, (band * 0.75 - 2 * (per - 1)) / per));
  const total = per * w + 2 * (per - 1);
  const groups = o.labels.map((_, i) => {
    let up = 0;
    let down = 0;
    const paths = [];
    const present = o.series.map((r, k) => [r, k]).filter(([r]) => isNumber(r.values[i]) && r.values[i] !== 0);
    present.forEach(([r, k], order) => {
      const v = r.values[i];
      const from = o.stacked ? (v > 0 ? up : down) : 0;
      if (v > 0) up += v; else down += v;
      const [a, b] = [f.y(from), f.y(from + v)];
      const gap = o.stacked && from ? 2 : 0;
      const h = Math.max(1, Math.abs(a - b) - gap);
      const end = !o.stacked || !present.slice(order + 1).some(([q]) => q.values[i] > 0 === v > 0);
      const left = x(i) - total / 2 + (o.stacked ? 0 : k * (w + 2));
      const g = svg('g', { class: color(r, k) }, s);
      paths.push(svg('path', { class: 'mc-chart__bar', d: bar(left, v > 0 ? b : a + gap, w, h, v > 0 ? 'up' : 'down', end) }, g));
    });
    return paths;
  });
  if (o.series.length === 1 && !o.limits.length) {
    const texts = o.series[0].values.map((v) => (isNumber(v) ? v.toLocaleString(o.locale, { maximumFractionDigits: 1 }) : ''));
    if (measure(s, texts) + 6 < band && n <= 12) texts.forEach((t, i) => { const v = o.series[0].values[i]; if (t) svg('text', { class: 'mc-chart__value', x: x(i), y: f.y(v) + (v < 0 ? 14 : -5), 'text-anchor': 'middle' }, s).textContent = t; });
  }
  f.limits(format);
  return {
    height: o.height,
    find: (px) => (px < f.left || px > f.right ? -1 : Math.min(n - 1, Math.floor((px - f.left) / band))),
    position: (i) => [x(i) + total / 2 - 6, f.top],
    mark: (i) => groups.forEach((g, k) => g.forEach((p) => p.classList.toggle('mc-active', k === i))),
  };
}

function rows({ s, width, o, format }) {
  const r = o.series[0];
  const row = 30;
  const left = Math.min(measure(s, o.labels), width * 0.4) + 10;
  const texts = r.values.map(format);
  const right = width - measure(s, texts) - 10;
  const max = Math.max(0, ...r.values.filter(isNumber)) || 1;
  const bars = o.labels.map((l, i) => {
    const v = isNumber(r.values[i]) ? Math.max(0, r.values[i]) : 0;
    const y = i * row + 5;
    const w = (v / max) * (right - left);
    const name = svg('text', { x: 0, y: y + 14 }, s);
    name.textContent = l;
    for (let cut = l.length; name.getComputedTextLength() > left - 8 && cut > 1; cut -= 1) name.textContent = `${l.slice(0, cut - 1)}…`;
    const p = w > 0 ? svg('path', { class: 'mc-chart__bar', d: bar(left, y, Math.max(2, w), 20, 'right') }, svg('g', { class: color(r, 0) }, s)) : null;
    svg('text', { class: 'mc-chart__value', x: left + w + 6, y: y + 14 }, s).textContent = texts[i];
    return p;
  });
  const height = o.labels.length * row;
  svg('line', { class: 'mc-chart__axis', x1: left, x2: left, y1: 0, y2: height }, s);
  return {
    height,
    find: (_, py) => (py < 0 || py >= height ? -1 : Math.floor(py / row)),
    position: (i) => [left + 40, Math.min(i * row + row, height - 20)],
    mark: (i) => bars.forEach((p, k) => p?.classList.toggle('mc-active', k === i)),
  };
}

/** Small line without axes, for tiles and tables. Give the figure next to it as text. */
export function sparkline(root, values) {
  const v = values.filter(isNumber);
  const [lo, hi] = [Math.min(...v), Math.max(...v)];
  const s = svg('svg', { class: 'mc-spark', viewBox: '0 0 100 28', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
  let pen = 'M';
  const d = values.map((n, i) => {
    if (!isNumber(n)) { pen = 'M'; return ''; }
    const p = `${pen}${((i / Math.max(1, values.length - 1)) * 100).toFixed(2)} ${(25 - ((n - lo) / (hi - lo || 1)) * 22).toFixed(2)}`;
    pen = 'L';
    return p;
  }).join('');
  svg('path', { d }, s);
  root.replaceChildren(s);
}
