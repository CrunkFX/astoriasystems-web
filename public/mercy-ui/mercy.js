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
