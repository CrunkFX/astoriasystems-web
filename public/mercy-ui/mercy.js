// Mercy UI: small, dependency-free behaviour. Everything is optional, the CSS works without it.

/** Theme: 'light' | 'soft' | 'warm' | 'dim' | 'dark' | 'system' */
export function setTheme(theme, root = document.documentElement) {
  if (theme === 'system') root.removeAttribute('data-mc-theme');
  else root.setAttribute('data-mc-theme', theme);
}

/** Selectable table rows: arrow keys, Home and End move, Enter or click selects. */
export function selectableTable(table, onSelect) {
  const rows = () => [...table.querySelectorAll('tbody tr[aria-selected]')].filter((r) => !r.hidden);
  const select = (row, focus = true) => {
    for (const r of table.querySelectorAll('tbody tr[aria-selected]')) {
      r.setAttribute('aria-selected', String(r === row));
      r.tabIndex = r === row ? 0 : -1;
    }
    if (row && focus) row.focus({ preventScroll: false });
    onSelect?.(row);
  };
  table.addEventListener('click', (e) => {
    const row = e.target.closest('tr[aria-selected]');
    if (row) select(row);
  });
  table.addEventListener('keydown', (e) => {
    const list = rows();
    const i = list.indexOf(e.target.closest('tr[aria-selected]'));
    if (i < 0) return;
    const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: list.length - 1, Enter: i }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    select(list[Math.max(0, Math.min(list.length - 1, to))]);
  });
  return { select, rows };
}

/** Combobox: a searchable select. Markup see docs. */
export function combobox(el, onChange) {
  const input = el.querySelector('input');
  const list = el.querySelector('[role="listbox"]');
  const empty = el.querySelector('.mc-combobox__empty');
  const options = [...list.querySelectorAll('[role="option"]')];
  let active = null;
  let value = input.value;
  const visible = () => options.filter((o) => !o.hidden);
  const mark = (o) => {
    active = o;
    options.forEach((x) => x.setAttribute('aria-selected', String(x === o)));
    if (o) { input.setAttribute('aria-activedescendant', o.id); o.scrollIntoView({ block: 'nearest' }); }
    else input.removeAttribute('aria-activedescendant');
  };
  const filter = (q) => {
    options.forEach((o) => { o.hidden = !o.textContent.toLowerCase().includes(q.toLowerCase()); });
    if (empty) empty.hidden = visible().length > 0;
  };
  const open = (q = '') => { filter(q); list.hidden = false; input.setAttribute('aria-expanded', 'true'); mark(options.find((o) => !o.hidden && o.dataset.value === value) ?? null); };
  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); mark(null); input.value = value; };
  const choose = (o) => { value = o.dataset.value; close(); onChange?.(value); };
  input.addEventListener('click', () => { if (list.hidden) { open(); input.select(); } });
  input.addEventListener('input', () => { open(input.value); mark(visible()[0] ?? null); });
  input.addEventListener('blur', close);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !list.hidden) { e.stopPropagation(); close(); return; }
    if (e.key === 'Enter' && !list.hidden && active) { e.preventDefault(); choose(active); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    if (list.hidden) { open(); return; }
    const v = visible();
    if (!v.length) return;
    const i = v.indexOf(active) + (e.key === 'ArrowDown' ? 1 : -1);
    mark(v[(i + v.length) % v.length]);
  });
  list.addEventListener('mousedown', (e) => {
    e.preventDefault();
    const o = e.target.closest('[role="option"]');
    if (o) choose(o);
  });
  return { get value() { return value; }, set value(v) { value = v; input.value = v; } };
}

const ICON = { ok: 'M4 12.5l5 5L20 6.5', danger: 'M12 8v5m0 3.5v.01M12 3l9.5 17h-19z' };

/** Message. Success disappears after 6 s, errors stay until someone closes them. */
export function toast(container, { title, text = '', kind = 'ok', closeLabel = 'Close' }) {
  const el = document.createElement('div');
  el.className = `mc-toast mc-toast--${kind}`;
  el.setAttribute('role', kind === 'danger' ? 'alert' : 'status');
  el.innerHTML = `<svg class="mc-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[kind] ?? ICON.ok}"/></svg><div class="mc-toast__text"><p class="mc-toast__title"></p><p class="mc-muted"></p></div><button type="button" class="mc-button mc-button--icon"><svg class="mc-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
  el.querySelector('.mc-toast__title').textContent = title;
  el.querySelector('.mc-muted').textContent = text;
  const button = el.querySelector('button');
  button.setAttribute('aria-label', closeLabel);
  button.addEventListener('click', () => el.remove());
  container.append(el);
  if (kind === 'ok') setTimeout(() => el.remove(), 6000);
  return el;
}

/** Groups in a table: <button aria-controls="id-of-tbody" aria-expanded="…"> */
export function groupTable(table) {
  table.addEventListener('click', (e) => {
    const b = e.target.closest('.mc-table__toggle');
    if (!b) return;
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(open));
    document.getElementById(b.getAttribute('aria-controls')).hidden = !open;
  });
}

/** Menu: button with aria-expanded followed by [role="menu"]. */
export function menu(el) {
  const button = el.querySelector('[aria-haspopup]');
  const list = el.querySelector('[role="menu"]');
  const items = () => [...list.querySelectorAll('[role="menuitem"]:not(:disabled)')];
  const close = (focus) => { list.hidden = true; button.setAttribute('aria-expanded', 'false'); if (focus) button.focus(); };
  const open = (last) => { list.hidden = false; button.setAttribute('aria-expanded', 'true'); items().at(last ? -1 : 0)?.focus(); };
  button.addEventListener('click', () => (list.hidden ? open() : close(true)));
  button.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(e.key === 'ArrowUp'); } });
  list.addEventListener('click', (e) => { if (e.target.closest('[role="menuitem"]')) close(true); });
  list.addEventListener('keydown', (e) => {
    const all = items();
    const i = all.indexOf(document.activeElement);
    const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: -1 }[e.key];
    if (e.key === 'Escape') { e.stopPropagation(); close(true); }
    if (to === undefined) return;
    e.preventDefault();
    all.at(to % all.length).focus();
  });
  el.addEventListener('focusout', (e) => { if (!el.contains(e.relatedTarget)) close(false); });
  return { open, close };
}

/** Tabs: [role="tab"] with aria-controls. */
export function tabs(list, onChange) {
  const all = [...list.querySelectorAll('[role="tab"]')];
  const pick = (tab, focus) => {
    for (const t of all) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    }
    if (focus) tab.focus({ preventScroll: true });
    onChange?.(tab);
  };
  list.addEventListener('click', (e) => { const t = e.target.closest('[role="tab"]'); if (t) pick(t); });
  list.addEventListener('keydown', (e) => {
    const i = all.indexOf(document.activeElement);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: -1 }[e.key];
    if (to === undefined || i < 0) return;
    e.preventDefault();
    pick(all.at(to % all.length), true);
  });
  return { pick };
}

/** Sortable table: th[aria-sort] with .mc-table__sort. A cell may set data-value for sorting. */
export function sortableTable(table, locale) {
  const collator = new Intl.Collator(locale, { numeric: true });
  table.tHead.addEventListener('click', (e) => {
    const th = e.target.closest('.mc-table__sort')?.closest('th');
    if (!th) return;
    const up = th.getAttribute('aria-sort') !== 'ascending';
    for (const h of table.tHead.querySelectorAll('[aria-sort]')) h.setAttribute('aria-sort', h === th ? (up ? 'ascending' : 'descending') : 'none');
    const value = (row) => row.cells[th.cellIndex].dataset.value ?? row.cells[th.cellIndex].textContent.trim();
    const body = table.tBodies[0];
    body.append(...[...body.rows].sort((a, b) => collator.compare(value(a), value(b)) * (up ? 1 : -1)));
  });
}

/** Checkbox column: a checkbox in the head selects all rows. onChange receives the selected rows. */
export function selectRows(table, onChange) {
  const head = table.tHead.querySelector('input[type="checkbox"]');
  const boxes = () => [...table.tBodies[0].querySelectorAll('td:first-child input[type="checkbox"]')].filter((b) => !b.closest('tr').hidden);
  const update = () => {
    const on = boxes().filter((b) => b.checked);
    head.checked = on.length > 0 && on.length === boxes().length;
    head.indeterminate = on.length > 0 && !head.checked;
    onChange?.(on.map((b) => b.closest('tr')));
  };
  table.addEventListener('change', (e) => {
    if (e.target === head) boxes().forEach((b) => { b.checked = head.checked; });
    if (e.target.type === 'checkbox') update();
  });
  return { clear() { boxes().forEach((b) => { b.checked = false; }); update(); } };
}

/** File field with drag and drop. onFiles receives an array of files. */
export function fileDrop(el, onFiles) {
  const input = el.querySelector('input[type="file"]');
  input.addEventListener('change', () => onFiles([...input.files]));
  for (const [type, on] of [['dragenter', true], ['dragleave', false], ['drop', false]]) el.addEventListener(type, () => el.classList.toggle('mc-file--over', on));
}

/** Copy button: copies the input of an .mc-inputgroup or the <pre> of an .mc-codeblock. */
export function copyField(el, { copied = 'Copied', failed = 'Press Ctrl+C' } = {}) {
  const source = el.querySelector('input, pre');
  const button = el.querySelector('button');
  const label = button.textContent;
  button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(source.value ?? source.textContent); button.textContent = copied; } catch { if (source.select) source.select(); else getSelection().selectAllChildren(source); button.textContent = failed; }
    setTimeout(() => { button.textContent = label; }, 2000);
  });
}

/** Month as a table. events: [{ date: 'YYYY-MM-DD', title, color?: 1-4 }] */
export function monthCalendar(table, { year, month, events = [], locale = 'en-GB', weekStart = 1, today = new Date() }) {
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const first = new Date(year, month - 1, 1);
  const start = new Date(year, month - 1, 1 - ((first.getDay() - weekStart + 7) % 7));
  const weeks = Math.ceil((Math.round((first - start) / 864e5) + new Date(year, month, 0).getDate()) / 7);
  const day = (i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
  const make = (tag, props = {}, ...children) => { const n = Object.assign(document.createElement(tag), props); n.append(...children); return n; };
  const head = make('thead', {}, make('tr', {}, ...Array.from({ length: 7 }, (_, i) => {
    const th = make('th', { scope: 'col', textContent: day(i).toLocaleDateString(locale, { weekday: 'short' }) });
    th.abbr = day(i).toLocaleDateString(locale, { weekday: 'long' });
    return th;
  })));
  const body = make('tbody');
  for (let w = 0; w < weeks; w += 1) {
    body.append(make('tr', {}, ...Array.from({ length: 7 }, (_, i) => {
      const d = day(w * 7 + i);
      const td = make('td', { className: d.getMonth() === month - 1 ? '' : 'mc-out' }, make('span', { className: 'mc-month__day', textContent: d.getDate() }));
      if (iso(d) === iso(today)) td.setAttribute('aria-current', 'date');
      for (const e of events) if (e.date === iso(d)) td.append(make('span', { className: `mc-event${e.color > 1 ? ` mc-event--${e.color}` : ''}`, textContent: e.title, title: e.title }));
      return td;
    })));
  }
  table.replaceChildren(make('caption', { className: 'mc-visually-hidden', textContent: first.toLocaleDateString(locale, { month: 'long', year: 'numeric' }) }), head, body);
}

// Places a fixed element next to a rectangle and keeps it inside the window.
function place(el, rect, { side = 'bottom', align = 'start', gap = 4 } = {}) {
  const { offsetWidth: w, offsetHeight: h } = el;
  const rtl = getComputedStyle(el).direction === 'rtl';
  const x = (align === 'start') === !rtl ? rect.left : rect.right - w;
  const below = rect.bottom + gap;
  const above = rect.top - gap - h;
  const y = side === 'bottom' ? (below + h <= innerHeight || above < 0 ? below : above) : (above >= 0 ? above : below);
  el.style.left = `${Math.max(8, Math.min(x, innerWidth - w - 8))}px`;
  el.style.top = `${Math.max(8, Math.min(y, innerHeight - h - 8))}px`;
}

/** Popover: button with aria-controls and an element with the popover attribute. */
export function popover(button, panel, { hover = false, ...position } = {}) {
  const show = () => { if (panel.matches(':popover-open')) return; panel.showPopover(); place(panel, button.getBoundingClientRect(), position); };
  const hide = () => { if (panel.matches(':popover-open')) panel.hidePopover(); };
  const follow = () => place(panel, button.getBoundingClientRect(), position);
  panel.addEventListener('toggle', (e) => {
    const open = e.newState === 'open';
    if (!hover) button.setAttribute('aria-expanded', String(open));
    for (const type of ['scroll', 'resize']) window[open ? 'addEventListener' : 'removeEventListener'](type, follow, true);
  });
  if (hover) {
    let timer;
    const later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, ms); };
    for (const el of [button, panel]) { el.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') later(show, 250); }); el.addEventListener('pointerleave', () => later(hide, 200)); }
    button.addEventListener('focus', () => { if (button.matches(':focus-visible')) show(); });
    button.addEventListener('blur', () => later(hide, 200));
    button.addEventListener('click', show);
  } else {
    button.setAttribute('aria-expanded', 'false');
    // The native invoker relation keeps "click again to close" and the focus order correct.
    button.popoverTargetElement = panel;
    panel.addEventListener('beforetoggle', (e) => { if (e.newState === 'open') requestAnimationFrame(follow); });
  }
  return { show, hide };
}

/** Context menu: right click, long press or the menu key on area. list is a [role="menu"] with the popover attribute. */
export function contextMenu(area, list) {
  const items = () => [...list.querySelectorAll('[role="menuitem"]:not(:disabled)')];
  let back;
  // Manual, because releasing the right button would close an automatic popover in some browsers.
  list.popover = 'manual';
  document.addEventListener('pointerdown', (e) => { if (list.matches(':popover-open') && !list.contains(e.target)) list.hidePopover(); }, true);
  area.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    back = document.activeElement;
    const box = e.target.getBoundingClientRect();
    const [x, y] = e.clientX || e.clientY ? [e.clientX, e.clientY] : [box.left + 8, box.top + 8];
    if (!list.matches(':popover-open')) list.showPopover();
    place(list, { left: x, right: x, top: y, bottom: y }, { gap: 0 });
    items()[0]?.focus({ preventScroll: true });
  });
  const close = () => { list.hidePopover(); back?.focus?.({ preventScroll: true }); };
  list.addEventListener('click', (e) => { if (e.target.closest('[role="menuitem"]')) close(); });
  list.addEventListener('keydown', (e) => {
    const all = items();
    const i = all.indexOf(document.activeElement);
    const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: -1 }[e.key];
    if (e.key === 'Tab' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    if (to === undefined) return;
    e.preventDefault();
    all.at(to % all.length).focus();
  });
}

/** Menu bar: several .mc-menu in one [role="menubar"], arrow keys move between them. */
export function menubar(bar) {
  const menus = [...bar.querySelectorAll('.mc-menu')].map((el) => ({ el, button: el.querySelector('[aria-haspopup]'), ...menu(el) }));
  menus.forEach((m, i) => { m.button.tabIndex = i ? -1 : 0; });
  bar.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    const i = menus.findIndex((m) => m.el.contains(document.activeElement));
    if (!step || i < 0) return;
    e.preventDefault();
    const open = menus[i].button.getAttribute('aria-expanded') === 'true';
    const next = menus.at((i + step * (getComputedStyle(bar).direction === 'rtl' ? -1 : 1)) % menus.length);
    menus.forEach((m) => { m.button.tabIndex = m === next ? 0 : -1; });
    next.button.focus();
    if (open) next.open();
  });
}

/** Command palette: dialog with an input and [role="option"] items. Opens with Ctrl or Cmd and the given key. */
export function command(dialog, onRun, { key = 'k' } = {}) {
  const input = dialog.querySelector('input');
  const options = [...dialog.querySelectorAll('[role="option"]')];
  const empty = dialog.querySelector('.mc-command__empty');
  let current;
  const visible = () => options.filter((o) => !o.hidden);
  const mark = (o) => {
    current = o;
    for (const x of options) x.setAttribute('aria-selected', String(x === o));
    if (o) { input.setAttribute('aria-activedescendant', o.id); o.scrollIntoView({ block: 'nearest' }); } else input.removeAttribute('aria-activedescendant');
  };
  const filter = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    for (const o of options) o.hidden = !words.every((w) => `${o.textContent} ${o.dataset.keywords ?? ''}`.toLowerCase().includes(w));
    for (const g of dialog.querySelectorAll('[role="group"]')) g.hidden = !g.querySelector('[role="option"]:not([hidden])');
    if (empty) empty.hidden = visible().length > 0;
    mark(visible()[0]);
  };
  const open = () => { if (dialog.open) return; input.value = ''; dialog.showModal(); filter(); input.focus(); };
  const run = (o) => { dialog.close(); onRun(o.dataset.value ?? o.textContent.trim(), o); };
  options.forEach((o, i) => { o.id ||= `mc-command-${i + 1}`; });
  input.addEventListener('input', filter);
  input.addEventListener('keydown', (e) => {
    const all = visible();
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step && all.length) { e.preventDefault(); mark(all.at((all.indexOf(current) + step) % all.length)); }
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (current) run(current); }
  });
  dialog.addEventListener('click', (e) => { const o = e.target.closest('[role="option"]'); if (o) run(o); else if (e.target === dialog) dialog.close(); });
  const shortcut = (e) => { if (key && (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === key && dialog.parentElement.checkVisibility?.() !== false) { e.preventDefault(); open(); } };
  document.addEventListener('keydown', shortcut);
  return { open, destroy() { document.removeEventListener('keydown', shortcut); } };
}

/** Toggle buttons with aria-pressed. single: only one can be active. */
export function toggles(el, onChange, { single = false } = {}) {
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[aria-pressed]');
    if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    if (single) for (const x of el.querySelectorAll('[aria-pressed]')) x.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-pressed', String(single || on));
    onChange?.([...el.querySelectorAll('[aria-pressed="true"]')]);
  });
}

/** Number field with buttons for less and more. */
export function numberField(el) {
  const input = el.querySelector('input');
  const [less, more] = el.querySelectorAll('button');
  const update = () => {
    less.disabled = input.min !== '' && input.valueAsNumber <= +input.min;
    more.disabled = input.max !== '' && input.valueAsNumber >= +input.max;
  };
  for (const [b, fn] of [[less, 'stepDown'], [more, 'stepUp']]) b.addEventListener('click', () => { input[fn](); input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true })); });
  input.addEventListener('input', update);
  update();
}

/** One-time code: one input per character. Supports paste and autofill. */
export function codeInput(el, onComplete) {
  const all = [...el.querySelectorAll('input')];
  const fill = (from, text) => {
    const chars = [...text.replace(/\s|-/g, '')].slice(0, all.length - from);
    chars.forEach((c, i) => { all[from + i].value = c; });
    all[Math.min(from + chars.length, all.length - 1)].focus();
    if (all.every((x) => x.value)) onComplete?.(all.map((x) => x.value).join(''));
  };
  all.forEach((input, i) => {
    input.addEventListener('focus', () => input.select());
    input.addEventListener('input', () => { const v = input.value; if (v) { input.value = ''; fill(i, v); } });
    input.addEventListener('paste', (e) => { e.preventDefault(); fill(i, e.clipboardData.getData('text')); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && i) { e.preventDefault(); all[i - 1].value = ''; all[i - 1].focus(); }
      const to = { ArrowLeft: i - 1, ArrowRight: i + 1 }[e.key];
      if (to !== undefined && all[to]) { e.preventDefault(); all[to].focus(); }
    });
  });
}

/** Calendar for choosing a day, or a period with range: true. Values are 'YYYY-MM-DD'. */
export function calendar(el, { value, range = false, min, max, locale = 'en-GB', weekStart = 1, onChange, labels = {} } = {}) {
  const text = { previous: 'Previous month', next: 'Next month', ...labels };
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const parse = (s) => new Date(`${s}T00:00`);
  const add = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const addMonth = (s, n) => { const d = parse(s); const day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return iso(d); };
  let chosen = [value ?? []].flat();
  let focus = chosen[0] ?? iso(new Date());
  const make = (tag, props = {}, ...children) => { const n = Object.assign(document.createElement(tag), props); n.append(...children); return n; };
  const off = (s) => (min && s < min) || (max && s > max);
  const title = make('span', { ariaLive: 'polite' });
  const arrow = (label, sign, step) => { const b = make('button', { type: 'button', className: 'mc-button mc-button--icon', textContent: sign }); b.setAttribute('aria-label', label); b.addEventListener('click', () => { focus = addMonth(focus, step); draw(); }); return b; };
  const table = make('table');
  el.replaceChildren(make('div', { className: 'mc-calendar__head' }, arrow(text.previous, '‹', -1), title, arrow(text.next, '›', 1)), table);
  function draw(move) {
    const d = parse(focus);
    const first = new Date(d.getFullYear(), d.getMonth(), 1);
    const start = add(iso(first), -((first.getDay() - weekStart + 7) % 7));
    title.textContent = first.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
    table.setAttribute('aria-label', title.textContent);
    const head = make('tr', {}, ...Array.from({ length: 7 }, (_, i) => make('th', { scope: 'col', abbr: parse(add(start, i)).toLocaleDateString(locale, { weekday: 'long' }), textContent: parse(add(start, i)).toLocaleDateString(locale, { weekday: 'short' }) })));
    const rows = [];
    for (let s = start; s <= iso(new Date(d.getFullYear(), d.getMonth() + 1, 0));) {
      const row = make('tr');
      for (let i = 0; i < 7; i += 1, s = add(s, 1)) {
        const cell = make('td');
        if (parse(s).getMonth() === d.getMonth()) {
          const b = make('button', { type: 'button', className: 'mc-calendar__day', textContent: parse(s).getDate(), disabled: Boolean(off(s)), tabIndex: s === focus ? 0 : -1 });
          b.dataset.date = s;
          b.setAttribute('aria-label', parse(s).toLocaleDateString(locale, { dateStyle: 'full' }));
          b.setAttribute('aria-pressed', String(chosen.includes(s)));
          if (s === iso(new Date())) b.setAttribute('aria-current', 'date');
          if (chosen.length === 2 && s >= chosen[0] && s <= chosen[1]) cell.className = 'mc-calendar__range';
          cell.append(b);
        }
        row.append(cell);
      }
      rows.push(row);
    }
    table.replaceChildren(make('thead', {}, head), make('tbody', {}, ...rows));
    if (move) table.querySelector('[tabindex="0"]')?.focus();
  }
  table.addEventListener('click', (e) => {
    const s = e.target.closest('[data-date]')?.dataset.date;
    if (!s) return;
    chosen = range && chosen.length === 1 ? [...chosen, s].sort() : [s];
    focus = s;
    draw(true);
    if (!range) onChange?.(s);
    else if (chosen.length === 2) onChange?.(chosen);
  });
  table.addEventListener('keydown', (e) => {
    const side = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
    const week = (parse(focus).getDay() - weekStart + 7) % 7;
    const to = { ArrowLeft: () => add(focus, -side), ArrowRight: () => add(focus, side), ArrowUp: () => add(focus, -7), ArrowDown: () => add(focus, 7), Home: () => add(focus, -week), End: () => add(focus, 6 - week), PageUp: () => addMonth(focus, -1), PageDown: () => addMonth(focus, 1) }[e.key];
    if (!to) return;
    e.preventDefault();
    const next = to();
    if (!off(next)) { focus = next; draw(true); }
  });
  draw();
}

/** Carousel: scrolling track with buttons for back and forward. */
export function carousel(el, { of = '/' } = {}) {
  const track = el.querySelector('.mc-carousel__track');
  const [back, next] = el.querySelectorAll('.mc-carousel__foot button');
  const label = el.querySelector('.mc-carousel__foot [aria-live]');
  const slides = [...track.children];
  const start = () => Math.abs(track.scrollLeft);
  const width = () => slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
  const go = (step) => track.scrollBy({ left: step * width() * (getComputedStyle(track).direction === 'rtl' ? -1 : 1), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const update = () => {
    const end = start() + track.clientWidth >= track.scrollWidth - 2;
    back.disabled = start() < 2;
    next.disabled = end;
    if (label) label.textContent = `${end ? slides.length : Math.round(start() / width()) + 1} ${of} ${slides.length}`;
  };
  back.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(track);
}

/** Two resizable areas with a [role="separator"] between them. */
export function resizable(el, { min = 20, max = 80, onChange } = {}) {
  const bar = el.querySelector('[role="separator"]');
  const set = (v) => { const n = Math.round(Math.max(min, Math.min(max, v))); el.style.setProperty('--size', n); bar.setAttribute('aria-valuenow', n); onChange?.(n); };
  const rtl = () => getComputedStyle(el).direction === 'rtl';
  bar.addEventListener('pointerdown', (e) => { e.preventDefault(); bar.setPointerCapture(e.pointerId); bar.focus(); });
  bar.addEventListener('pointermove', (e) => { if (!bar.hasPointerCapture(e.pointerId)) return; const r = el.getBoundingClientRect(); const share = ((e.clientX - r.left) / r.width) * 100; set(rtl() ? 100 - share : share); });
  bar.addEventListener('keydown', (e) => {
    const now = +bar.getAttribute('aria-valuenow');
    const to = { ArrowLeft: now + (rtl() ? 5 : -5), ArrowRight: now + (rtl() ? -5 : 5), Home: min, End: max }[e.key];
    if (to !== undefined) { e.preventDefault(); set(to); }
  });
}

/** Kanban board. Drag with the mouse, or Space to lift, arrow keys to move, Space to drop, Escape to cancel. */
export function kanban(board, onMove, labels = {}) {
  const text = { lifted: 'Lifted. Use the arrow keys to move, Space to drop, Escape to cancel.', moved: (column, i, n) => `${column}, position ${i} of ${n}`, dropped: 'Dropped.', cancelled: 'Cancelled.', ...labels };
  const lists = [...board.querySelectorAll('.mc-kanban__list')];
  const live = Object.assign(document.createElement('div'), { className: 'mc-visually-hidden' });
  live.setAttribute('aria-live', 'assertive');
  board.after(live);
  const name = (list) => list.getAttribute('aria-label') ?? '';
  const count = () => lists.forEach((l) => { const n = l.closest('.mc-kanban__column').querySelector('.mc-kanban__count'); if (n) n.textContent = l.children.length; });
  let card = null;
  let from = null;
  const lift = (c) => { card = c; from = { list: c.parentElement, next: c.nextElementSibling }; };
  const drop = () => {
    const c = card;
    const changed = c.parentElement !== from.list || c.nextElementSibling !== from.next;
    card = null;
    count();
    if (changed) onMove?.({ card: c, from: from.list, to: c.parentElement, index: [...c.parentElement.children].indexOf(c) });
  };
  const cancel = () => { from.list.insertBefore(card, from.next); card = null; count(); };
  const clear = () => lists.forEach((l) => l.classList.remove('mc-kanban__list--over'));

  board.addEventListener('dragstart', (e) => {
    const c = e.target.closest?.('.mc-kanban__card');
    if (!c) return;
    if (card) { card.classList.remove('mc-kanban__card--lifted'); cancel(); }
    lift(c);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', c.id);
    requestAnimationFrame(() => c.classList.add('mc-kanban__card--dragging'));
  });
  const over = (e) => {
    const list = card && e.target.closest('.mc-kanban__column')?.querySelector('.mc-kanban__list');
    if (!list) return;
    e.preventDefault();
    clear();
    list.classList.add('mc-kanban__list--over');
    const next = [...list.children].find((c) => c !== card && e.clientY < c.getBoundingClientRect().top + c.offsetHeight / 2) ?? null;
    if (card.parentElement !== list || card.nextElementSibling !== next) list.insertBefore(card, next);
  };
  board.addEventListener('dragenter', over);
  board.addEventListener('dragover', over);
  board.addEventListener('drop', (e) => { if (card) { e.preventDefault(); card.classList.remove('mc-kanban__card--dragging'); clear(); drop(); } });
  board.addEventListener('dragend', () => { if (card) { card.classList.remove('mc-kanban__card--dragging'); cancel(); } clear(); });

  board.addEventListener('keydown', (e) => {
    const c = e.target;
    if (!c.classList.contains('mc-kanban__card')) return;
    const lifted = card === c;
    if (e.key === ' ') {
      e.preventDefault();
      if (lifted) { c.classList.remove('mc-kanban__card--lifted'); drop(); live.textContent = text.dropped; } else { lift(c); c.classList.add('mc-kanban__card--lifted'); live.textContent = text.lifted; }
      return;
    }
    if (e.key === 'Escape' && lifted) { e.stopPropagation(); c.classList.remove('mc-kanban__card--lifted'); cancel(); c.focus(); live.textContent = text.cancelled; return; }
    const side = getComputedStyle(board).direction === 'rtl' ? -1 : 1;
    const [dx, dy] = { ArrowLeft: [-side, 0], ArrowRight: [side, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key] ?? [];
    if (dx === undefined) return;
    e.preventDefault();
    const list = c.parentElement;
    const i = [...list.children].indexOf(c);
    const target = lists[lists.indexOf(list) + dx];
    if (!target) return;
    if (!lifted) { const all = [...target.children]; all[dx ? Math.min(i, all.length - 1) : i + dy]?.focus(); return; }
    if (dx) target.insertBefore(c, target.children[i] ?? null);
    else if (dy < 0) c.previousElementSibling?.before(c);
    else c.nextElementSibling?.after(c);
    c.focus();
    count();
    live.textContent = text.moved(name(c.parentElement), [...c.parentElement.children].indexOf(c) + 1, c.parentElement.children.length);
  });
  // Losing focus while lifted cancels. Moving in the document also triggers focusout, so check afterwards.
  board.addEventListener('focusout', () => requestAnimationFrame(() => { if (card?.classList.contains('mc-kanban__card--lifted') && document.activeElement !== card) { card.classList.remove('mc-kanban__card--lifted'); cancel(); } }));
  count();
}

/** Message list: stays at the end while new messages arrive, unless the reader has scrolled up. */
export function followEnd(el) {
  let atEnd = true;
  el.addEventListener('scroll', () => { atEnd = el.scrollHeight - el.scrollTop - el.clientHeight < 24; }, { passive: true });
  const down = () => { if (atEnd) el.scrollTop = el.scrollHeight; };
  new MutationObserver(down).observe(el, { childList: true, subtree: true, characterData: true });
  new ResizeObserver(down).observe(el);
}
