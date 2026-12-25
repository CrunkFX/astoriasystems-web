/*! Mercy UI 1.2.0 | Copyright (c) 2021-2026 Astoria Systems GmbH | MIT License */

// src/components/appearance.ts
var DEFAULT_VALUES = /* @__PURE__ */ new Set(["system", "default", "compact", "100"]);
function setTheme(theme, root = document.documentElement) {
  setAppearance({ theme }, root);
}
function setAppearance(appearance, root = document.documentElement) {
  for (const [name, value] of Object.entries(appearance)) {
    const attribute = `data-mc-${name}`;
    if (DEFAULT_VALUES.has(String(value))) root.removeAttribute(attribute);
    else root.setAttribute(attribute, String(value));
  }
}

// src/utilities/dates.ts
function toIsoDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}
function parseIsoDate(value) {
  return /* @__PURE__ */ new Date(`${value}T00:00`);
}
function addDays(value, days) {
  const date = parseIsoDate(value);
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
}
function addMonths(value, months) {
  const date = parseIsoDate(value);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  date.setDate(Math.min(day, daysInMonth(date.getFullYear(), date.getMonth())));
  return toIsoDate(date);
}
function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function daysSinceWeekStart(date, weekStart) {
  return (date.getDay() - weekStart + 7) % 7;
}

// src/utilities/dom.ts
function query(root, selector) {
  const element = root.querySelector(selector);
  if (!element) throw new Error(`Mercy UI: no element matches "${selector}".`);
  return element;
}
function queryAll(root, selector) {
  return [...root.querySelectorAll(selector)];
}
function closestTarget(event, selector) {
  return event.target instanceof Element ? event.target.closest(selector) : null;
}
function createElement(tag, properties = {}, ...children) {
  const element = Object.assign(document.createElement(tag), properties);
  element.append(...children);
  return element;
}
function isRightToLeft(element) {
  return getComputedStyle(element).direction === "rtl";
}
function matchKey(event, values) {
  return Object.hasOwn(values, event.key) ? values[event.key] : void 0;
}
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
function dispatchValueEvents(input) {
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
}

// src/components/calendar-labels.ts
var ENGLISH = {
  previous: "Previous month",
  next: "Next month",
  previousYear: "Previous year",
  nextYear: "Next year"
};
function calendarLabels(locale, labels = {}) {
  const format = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const today = format.format(0, "day");
  const isEnglish = /^en\b/.test(locale);
  return {
    ...isEnglish ? ENGLISH : {
      previous: format.format(-1, "month"),
      next: format.format(1, "month"),
      previousYear: format.format(-1, "year"),
      nextYear: format.format(1, "year")
    },
    today: today.charAt(0).toLocaleUpperCase(locale) + today.slice(1),
    clear: "Clear",
    open: "Choose date",
    ...labels
  };
}

// src/components/calendar.ts
function calendar(element, options = {}) {
  const { min, max, locale = "en-GB", weekStart = 1, footer = false, clearable = false } = options;
  const labels = calendarLabels(locale, options.labels);
  const isDisabled = (date) => !!min && date < min || !!max && date > max;
  const limit = (date) => {
    if (min && date < min) return min;
    if (max && date > max) return max;
    return date;
  };
  let selected = options.value ? [options.value].flat() : [];
  let focused = limit(selected[0] ?? toIsoDate(/* @__PURE__ */ new Date()));
  let showMonths = false;
  const titleText = createElement("span", { ariaLive: "polite" });
  const title = createElement(
    "button",
    { type: "button", className: "mc-button mc-calendar__title" },
    titleText
  );
  const previous = createArrow("‹", -1);
  const next = createArrow("›", 1);
  const dayTable = createElement("table");
  const monthGrid = createElement("div", { className: "mc-calendar__months", role: "group" });
  element.replaceChildren(
    createElement("div", { className: "mc-calendar__head" }, previous, title, next),
    dayTable,
    monthGrid,
    ...footer || clearable ? [createFooter()] : []
  );
  function createArrow(symbol, step) {
    const button = createElement(
      "button",
      { type: "button", className: "mc-button mc-button--icon" },
      symbol
    );
    button.addEventListener("click", () => {
      focused = limit(addMonths(focused, showMonths ? step * 12 : step));
      render();
    });
    return button;
  }
  function createFooter() {
    const container = createElement("div", { className: "mc-calendar__foot" });
    const addButton = (label, onClick) => {
      const button = createElement("button", { type: "button", className: "mc-button" }, label);
      button.addEventListener("click", onClick);
      container.append(button);
      return button;
    };
    if (clearable) {
      addButton(labels.clear, () => {
        selected = [];
        render();
        if (options.range) options.onChange?.([]);
        else options.onChange?.("");
      });
    }
    if (footer) {
      const today = toIsoDate(/* @__PURE__ */ new Date());
      const button = addButton(labels.today, () => {
        showMonths = false;
        choose(today);
      });
      button.disabled = isDisabled(today);
    }
    return container;
  }
  function choose(date) {
    const completesRange = options.range && selected.length === 1;
    selected = completesRange ? [...selected, date].sort() : [date];
    focused = date;
    render(true);
    if (!options.range) options.onChange?.(date);
    else if (completesRange) options.onChange?.(selected);
  }
  function render(moveFocus2 = false) {
    dayTable.hidden = showMonths;
    monthGrid.hidden = !showMonths;
    title.setAttribute("aria-expanded", String(showMonths));
    previous.setAttribute("aria-label", showMonths ? labels.previousYear : labels.previous);
    next.setAttribute("aria-label", showMonths ? labels.nextYear : labels.next);
    if (showMonths) renderMonths();
    else renderDays();
    if (moveFocus2) query(showMonths ? monthGrid : dayTable, '[tabindex="0"]').focus();
  }
  function renderDays() {
    const date = parseIsoDate(focused);
    const [year, month] = [date.getFullYear(), date.getMonth()];
    const first = new Date(year, month, 1);
    const leadingDays = daysSinceWeekStart(first, weekStart);
    const start = addDays(toIsoDate(first), -leadingDays);
    const weeks = Math.ceil((leadingDays + daysInMonth(year, month)) / 7);
    const monthName = first.toLocaleDateString(locale, { month: "long", year: "numeric" });
    titleText.textContent = monthName;
    dayTable.setAttribute("aria-label", monthName);
    const createRow = (week, createCell) => createElement(
      "tr",
      {},
      ...Array.from(
        { length: 7 },
        (_, weekday) => createCell(addDays(start, week * 7 + weekday))
      )
    );
    const createDay = (day) => parseIsoDate(day).getMonth() === month ? createDayCell(day) : createElement("td");
    dayTable.replaceChildren(
      createElement("thead", {}, createRow(0, createWeekdayHeader)),
      createElement(
        "tbody",
        {},
        ...Array.from({ length: weeks }, (_, week) => createRow(week, createDay))
      )
    );
  }
  function createWeekdayHeader(day) {
    const date = parseIsoDate(day);
    return createElement("th", {
      scope: "col",
      abbr: date.toLocaleDateString(locale, { weekday: "long" }),
      textContent: date.toLocaleDateString(locale, { weekday: "short" })
    });
  }
  function createDayCell(day) {
    const date = parseIsoDate(day);
    const button = createElement("button", {
      type: "button",
      className: "mc-calendar__day",
      textContent: String(date.getDate()),
      disabled: isDisabled(day),
      tabIndex: day === focused ? 0 : -1
    });
    button.dataset.date = day;
    button.setAttribute("aria-label", date.toLocaleDateString(locale, { dateStyle: "full" }));
    button.setAttribute("aria-pressed", String(selected.includes(day)));
    if (day === toIsoDate(/* @__PURE__ */ new Date())) button.setAttribute("aria-current", "date");
    const inRange = selected.length === 2 && day >= selected[0] && day <= selected[1];
    return createElement("td", { className: inRange ? "mc-calendar__range" : "" }, button);
  }
  function renderMonths() {
    const date = parseIsoDate(focused);
    const year = date.getFullYear();
    titleText.textContent = String(year);
    monthGrid.setAttribute("aria-label", String(year));
    monthGrid.replaceChildren(
      ...Array.from(
        { length: 12 },
        (_, month) => createMonthButton(year, month, month === date.getMonth())
      )
    );
  }
  function createMonthButton(year, month, isFocused) {
    const first = new Date(year, month, 1);
    const firstDay = toIsoDate(first);
    const lastDay = toIsoDate(new Date(year, month + 1, 0));
    const button = createElement("button", {
      type: "button",
      className: "mc-calendar__day",
      textContent: first.toLocaleDateString(locale, { month: "short" }),
      disabled: !!min && lastDay < min || !!max && firstDay > max,
      tabIndex: isFocused ? 0 : -1
    });
    button.dataset.month = String(month);
    button.setAttribute(
      "aria-label",
      first.toLocaleDateString(locale, { month: "long", year: "numeric" })
    );
    const isSelected = selected.some((day) => day >= firstDay && day <= lastDay);
    button.setAttribute("aria-pressed", String(isSelected));
    return button;
  }
  title.addEventListener("click", () => {
    showMonths = !showMonths;
    render();
  });
  dayTable.addEventListener("click", (event) => {
    const day = closestTarget(event, "[data-date]")?.dataset.date;
    if (day) choose(day);
  });
  dayTable.addEventListener("keydown", (event) => {
    const forward = isRightToLeft(element) ? -1 : 1;
    const weekday = daysSinceWeekStart(parseIsoDate(focused), weekStart);
    const months = event.shiftKey ? 12 : 1;
    const target = matchKey(event, {
      ArrowLeft: addDays(focused, -forward),
      ArrowRight: addDays(focused, forward),
      ArrowUp: addDays(focused, -7),
      ArrowDown: addDays(focused, 7),
      Home: addDays(focused, -weekday),
      End: addDays(focused, 6 - weekday),
      PageUp: addMonths(focused, -months),
      PageDown: addMonths(focused, months)
    });
    if (!target) return;
    event.preventDefault();
    focused = limit(target);
    render(true);
  });
  monthGrid.addEventListener("click", (event) => {
    const month = closestTarget(event, "[data-month]")?.dataset.month;
    if (!month) return;
    focused = limit(addMonths(focused, Number(month) - parseIsoDate(focused).getMonth()));
    showMonths = false;
    render(true);
  });
  monthGrid.addEventListener("keydown", (event) => {
    const forward = isRightToLeft(element) ? -1 : 1;
    const months = matchKey(event, {
      ArrowLeft: -forward,
      ArrowRight: forward,
      ArrowUp: -3,
      ArrowDown: 3,
      PageUp: -12,
      PageDown: 12
    });
    if (!months) return;
    event.preventDefault();
    focused = limit(addMonths(focused, months));
    render(true);
  });
  render();
}

// src/utilities/listbox.ts
var ActiveOptions = class {
  constructor(root, input) {
    this.input = input;
    this.options = queryAll(root, '[role="option"]');
  }
  input;
  options;
  active = null;
  get visible() {
    return this.options.filter((option) => !option.hidden);
  }
  activate(active) {
    this.active = active;
    for (const option of this.options) {
      option.setAttribute("aria-selected", String(option === active));
    }
    if (active) {
      this.input.setAttribute("aria-activedescendant", active.id);
      active.scrollIntoView({ block: "nearest" });
    } else {
      this.input.removeAttribute("aria-activedescendant");
    }
  }
  /** Moves the highlight and continues at the other end of the list. */
  move(step) {
    const visible = this.visible;
    if (!visible.length) return;
    const index = this.active ? visible.indexOf(this.active) : step > 0 ? -1 : 0;
    this.activate(visible[(index + step + visible.length) % visible.length]);
  }
};

// src/components/combobox.ts
function combobox(element, onChange) {
  const input = query(element, "input");
  const list = query(element, '[role="listbox"]');
  const emptyMessage = element.querySelector(".mc-combobox__empty");
  const items = new ActiveOptions(list, input);
  let value = input.value;
  function open(search = "") {
    const term = search.toLowerCase();
    for (const option of items.options) {
      option.hidden = !option.textContent?.toLowerCase().includes(term);
    }
    if (emptyMessage) emptyMessage.hidden = items.visible.length > 0;
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    items.activate(items.visible.find((option) => option.dataset.value === value) ?? null);
  }
  function close() {
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    items.activate(null);
    input.value = value;
  }
  function choose(option) {
    value = option.dataset.value ?? "";
    close();
    onChange?.(value);
  }
  input.addEventListener("click", () => {
    if (!list.hidden) return;
    open();
    input.select();
  });
  input.addEventListener("input", () => {
    open(input.value);
    items.activate(items.visible[0] ?? null);
  });
  input.addEventListener("blur", close);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !list.hidden) {
      event.stopPropagation();
      close();
      return;
    }
    if (event.key === "Enter" && !list.hidden && items.active) {
      event.preventDefault();
      choose(items.active);
      return;
    }
    const step = matchKey(event, { ArrowDown: 1, ArrowUp: -1 });
    if (!step) return;
    event.preventDefault();
    if (list.hidden) open();
    else items.move(step);
  });
  list.addEventListener("mousedown", (event) => {
    event.preventDefault();
    const option = closestTarget(event, '[role="option"]');
    if (option) choose(option);
  });
  return {
    get value() {
      return value;
    },
    set value(next) {
      value = next;
      input.value = next;
    }
  };
}

// src/components/command.ts
function command(dialog, onRun, { key = "k" } = {}) {
  const input = query(dialog, "input");
  const emptyMessage = dialog.querySelector(".mc-command__empty");
  const items = new ActiveOptions(dialog, input);
  items.options.forEach((option, index) => {
    option.id ||= `mc-command-${index + 1}`;
  });
  function filter() {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    for (const option of items.options) {
      const text = `${option.textContent} ${option.dataset.keywords ?? ""}`.toLowerCase();
      option.hidden = !words.every((word) => text.includes(word));
    }
    for (const group of queryAll(dialog, '[role="group"]')) {
      group.hidden = !group.querySelector('[role="option"]:not([hidden])');
    }
    if (emptyMessage) emptyMessage.hidden = items.visible.length > 0;
    items.activate(items.visible[0] ?? null);
  }
  function open() {
    if (dialog.open) return;
    input.value = "";
    dialog.showModal();
    filter();
    input.focus();
  }
  function run(option) {
    dialog.close();
    onRun(option.dataset.value ?? option.textContent?.trim() ?? "", option);
  }
  input.addEventListener("input", filter);
  input.addEventListener("keydown", (event) => {
    const step = matchKey(event, { ArrowDown: 1, ArrowUp: -1 });
    if (step) {
      event.preventDefault();
      items.move(step);
    }
    if (event.key === "Enter" && !event.isComposing) {
      event.preventDefault();
      if (items.active) run(items.active);
    }
  });
  dialog.addEventListener("click", (event) => {
    const option = closestTarget(event, '[role="option"]');
    if (option) run(option);
    else if (event.target === dialog) dialog.close();
  });
  function handleShortcut(event) {
    const modifier = (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey;
    if (!key || !modifier || event.key.toLowerCase() !== key) return;
    if (dialog.parentElement?.checkVisibility?.() === false) return;
    event.preventDefault();
    open();
  }
  document.addEventListener("keydown", handleShortcut);
  return {
    open,
    destroy() {
      document.removeEventListener("keydown", handleShortcut);
    }
  };
}

// src/utilities/position.ts
var WINDOW_MARGIN = 8;
function getZoom(element) {
  return element.currentCSSZoom ?? 1;
}
function placeNextTo(element, anchor, { side = "bottom", align = "start", gap = 4 } = {}) {
  const zoom = getZoom(element);
  const width = element.offsetWidth * zoom;
  const height = element.offsetHeight * zoom;
  const alignLeft = align === "start" !== isRightToLeft(element);
  const left = alignLeft ? anchor.left : anchor.right - width;
  const below = anchor.bottom + gap;
  const above = anchor.top - gap - height;
  const fitsBelow = below + height <= innerHeight;
  const fitsAbove = above >= 0;
  const useBelow = side === "bottom" ? fitsBelow || !fitsAbove : !fitsAbove;
  element.style.left = `${clampToWindow(left, width, innerWidth) / zoom}px`;
  element.style.top = `${clampToWindow(useBelow ? below : above, height, innerHeight) / zoom}px`;
}
function clampToWindow(position, size, windowSize) {
  return clamp(position, WINDOW_MARGIN, Math.max(WINDOW_MARGIN, windowSize - size - WINDOW_MARGIN));
}

// src/components/popover.ts
var HOVER_OPEN_DELAY = 250;
var HOVER_CLOSE_DELAY = 200;
function popover(button, panel, { hover = false, anchor = button, ...placement } = {}) {
  const isOpen = () => panel.matches(":popover-open");
  const updatePosition = () => placeNextTo(panel, anchor.getBoundingClientRect(), placement);
  function show() {
    if (isOpen()) return;
    panel.showPopover();
    updatePosition();
  }
  function hide() {
    if (isOpen()) panel.hidePopover();
  }
  panel.addEventListener("toggle", (event) => {
    const open = event.newState === "open";
    if (!hover) button.setAttribute("aria-expanded", String(open));
    for (const type of ["scroll", "resize"]) {
      if (open) window.addEventListener(type, updatePosition, true);
      else window.removeEventListener(type, updatePosition, true);
    }
  });
  if (hover) {
    openOnHover(button, panel, show, hide);
  } else {
    button.setAttribute("aria-expanded", "false");
    button.popoverTargetElement = panel;
    panel.addEventListener("beforetoggle", (event) => {
      if (event.newState === "open") requestAnimationFrame(updatePosition);
    });
  }
  return { show, hide };
}
function openOnHover(button, panel, show, hide) {
  let timer;
  const schedule = (action, delay) => {
    clearTimeout(timer);
    timer = setTimeout(action, delay);
  };
  for (const element of [button, panel]) {
    element.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "touch") schedule(show, HOVER_OPEN_DELAY);
    });
    element.addEventListener("pointerleave", () => schedule(hide, HOVER_CLOSE_DELAY));
  }
  button.addEventListener("focus", () => {
    if (button.matches(":focus-visible")) show();
  });
  button.addEventListener("blur", () => schedule(hide, HOVER_CLOSE_DELAY));
  button.addEventListener("click", show);
}

// src/components/date-field.ts
var CALENDAR_ICON = `
  <svg class="mc-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 6h16v14H4zM4 10.5h16M8 3.5V8m8-4.5V8"/>
  </svg>`;
function dateField(input, { locale = pageLanguage(input), weekStart, labels } = {}) {
  if (matchMedia("(pointer: coarse)").matches) return;
  const text = calendarLabels(locale, labels);
  const accessibleName = [fieldName(input), text.open].filter(Boolean).join(": ");
  const button = createElement("button", { type: "button", className: "mc-date__button" });
  button.innerHTML = CALENDAR_ICON;
  button.setAttribute("aria-label", accessibleName);
  const content = createElement("div", { className: "mc-calendar" });
  const panel = createElement(
    "div",
    { className: "mc-popover", popover: "auto", role: "dialog" },
    content
  );
  panel.setAttribute("aria-label", accessibleName);
  const container = createElement("span", { className: "mc-date" });
  input.replaceWith(container);
  container.append(input, button, panel);
  const isLocked = () => input.matches(":disabled") || input.readOnly;
  button.disabled = isLocked();
  const { show, hide } = popover(button, panel, { anchor: container });
  panel.addEventListener("beforetoggle", (event) => {
    if (event.newState !== "open") return;
    if (isLocked()) {
      event.preventDefault();
      return;
    }
    calendar(content, {
      value: input.value,
      min: input.min,
      max: input.max,
      locale,
      weekStart,
      labels: text,
      footer: true,
      clearable: !input.required,
      onChange(date) {
        input.value = date;
        dispatchValueEvents(input);
        hide();
        button.focus();
      }
    });
  });
  panel.addEventListener("toggle", (event) => {
    if (event.newState !== "open") return;
    query(panel, 'table [tabindex="0"]').focus({ preventScroll: true });
  });
  input.addEventListener("click", (event) => event.preventDefault());
  input.addEventListener("keydown", (event) => {
    const opensPicker = event.key === "F4" || event.key === " " || event.altKey && event.key === "ArrowDown";
    if (!opensPicker) return;
    event.preventDefault();
    show();
  });
}
function pageLanguage(element) {
  return element.closest("[lang]")?.lang || "en-GB";
}
function fieldName(input) {
  return input.getAttribute("aria-label") ?? input.labels?.[0]?.textContent?.trim();
}

// src/components/fields.ts
var FEEDBACK_DURATION = 2e3;
function fileDrop(element, onFiles) {
  const input = query(element, 'input[type="file"]');
  input.addEventListener("change", () => onFiles([...input.files ?? []]));
  const highlight = (active) => () => {
    element.classList.toggle("mc-file--over", active);
  };
  element.addEventListener("dragenter", highlight(true));
  element.addEventListener("dragleave", highlight(false));
  element.addEventListener("drop", highlight(false));
}
function copyField(element, { copied = "Copied", failed = "Press Ctrl+C" } = {}) {
  const source = query(element, "input, pre");
  const button = query(element, "button");
  const label = button.textContent;
  async function copy() {
    const isInput = source instanceof HTMLInputElement;
    try {
      await navigator.clipboard.writeText(isInput ? source.value : source.textContent ?? "");
      button.textContent = copied;
    } catch {
      if (isInput) source.select();
      else getSelection()?.selectAllChildren(source);
      button.textContent = failed;
    }
    setTimeout(() => {
      button.textContent = label;
    }, FEEDBACK_DURATION);
  }
  button.addEventListener("click", () => void copy());
}
function toggles(element, onChange, { single = false } = {}) {
  element.addEventListener("click", (event) => {
    const button = closestTarget(event, "[aria-pressed]");
    if (!button) return;
    const pressed = single || button.getAttribute("aria-pressed") !== "true";
    if (single) {
      for (const other of queryAll(element, "[aria-pressed]")) {
        other.setAttribute("aria-pressed", "false");
      }
    }
    button.setAttribute("aria-pressed", String(pressed));
    onChange?.(queryAll(element, '[aria-pressed="true"]'));
  });
}
function numberField(element) {
  const input = query(element, "input");
  const [less, more] = queryAll(element, "button");
  function update() {
    less.disabled = input.min !== "" && input.valueAsNumber <= Number(input.min);
    more.disabled = input.max !== "" && input.valueAsNumber >= Number(input.max);
  }
  less.addEventListener("click", () => {
    input.stepDown();
    dispatchValueEvents(input);
  });
  more.addEventListener("click", () => {
    input.stepUp();
    dispatchValueEvents(input);
  });
  input.addEventListener("input", update);
  update();
}
function codeInput(element, onComplete) {
  const inputs = queryAll(element, "input");
  function fill(start, text) {
    const characters = Array.from(text.replace(/[\s-]/g, "")).slice(0, inputs.length - start);
    characters.forEach((character, offset) => {
      inputs[start + offset].value = character;
    });
    inputs[Math.min(start + characters.length, inputs.length - 1)].focus();
    if (inputs.every((input) => input.value)) {
      onComplete?.(inputs.map((input) => input.value).join(""));
    }
  }
  inputs.forEach((input, index) => {
    input.addEventListener("focus", () => input.select());
    input.addEventListener("input", () => {
      const text = input.value;
      if (!text) return;
      input.value = "";
      fill(index, text);
    });
    input.addEventListener("paste", (event) => {
      event.preventDefault();
      fill(index, event.clipboardData?.getData("text") ?? "");
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Backspace" && !input.value && index > 0) {
        event.preventDefault();
        inputs[index - 1].value = "";
        inputs[index - 1].focus();
        return;
      }
      const next = matchKey(event, { ArrowLeft: index - 1, ArrowRight: index + 1 });
      if (next === void 0 || !inputs[next]) return;
      event.preventDefault();
      inputs[next].focus();
    });
  });
}

// src/components/kanban.ts
var CARD = "mc-kanban__card";
var LIFTED = "mc-kanban__card--lifted";
var DRAGGING = "mc-kanban__card--dragging";
var LIST_OVER = "mc-kanban__list--over";
var DEFAULT_LABELS = {
  lifted: "Lifted. Use the arrow keys to move, Space to drop, Escape to cancel.",
  moved: (column, position, total) => `${column}, position ${position} of ${total}`,
  dropped: "Dropped.",
  cancelled: "Cancelled."
};
function kanban(board, onMove, labels = {}) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const lists = queryAll(board, ".mc-kanban__list");
  let active = null;
  const announcer = createElement("div", { className: "mc-visually-hidden" });
  announcer.setAttribute("aria-live", "assertive");
  board.after(announcer);
  const announce = (message) => {
    announcer.textContent = message;
  };
  function updateCounts() {
    for (const list of lists) {
      const count = list.closest(".mc-kanban__column")?.querySelector(".mc-kanban__count");
      if (count) count.textContent = String(list.children.length);
    }
  }
  function start(card) {
    active = { card, list: card.parentElement, next: card.nextElementSibling };
  }
  function finish() {
    if (!active) return;
    const { card, list: from, next } = active;
    const to = card.parentElement;
    const hasMoved = to !== from || card.nextElementSibling !== next;
    reset();
    if (hasMoved) onMove?.({ card, from, to, index: indexOf(card) });
  }
  function cancel() {
    if (!active) return;
    active.list.insertBefore(active.card, active.next);
    reset();
  }
  function reset() {
    active?.card.classList.remove(LIFTED, DRAGGING);
    active = null;
    clearHighlight();
    updateCounts();
  }
  function clearHighlight() {
    for (const list of lists) list.classList.remove(LIST_OVER);
  }
  board.addEventListener("dragstart", (event) => {
    const card = closestTarget(event, `.${CARD}`);
    if (!card || !event.dataTransfer) return;
    cancel();
    start(card);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", card.id);
    requestAnimationFrame(() => card.classList.add(DRAGGING));
  });
  function dragOver(event) {
    const column = closestTarget(event, ".mc-kanban__column");
    const list = column?.querySelector(".mc-kanban__list");
    if (!active || !list) return;
    event.preventDefault();
    clearHighlight();
    list.classList.add(LIST_OVER);
    const { card } = active;
    const next = cardBelow(list, card, event.clientY);
    if (card.parentElement !== list || card.nextElementSibling !== next) {
      list.insertBefore(card, next);
    }
  }
  board.addEventListener("dragenter", dragOver);
  board.addEventListener("dragover", dragOver);
  board.addEventListener("drop", (event) => {
    if (!active) return;
    event.preventDefault();
    finish();
  });
  board.addEventListener("dragend", cancel);
  board.addEventListener("keydown", (event) => {
    const card = event.target;
    if (!card.classList.contains(CARD)) return;
    const isLifted = active?.card === card;
    if (event.key === " ") {
      event.preventDefault();
      if (isLifted) {
        finish();
        announce(text.dropped);
      } else {
        start(card);
        card.classList.add(LIFTED);
        announce(text.lifted);
      }
      return;
    }
    if (event.key === "Escape" && isLifted) {
      event.stopPropagation();
      cancel();
      card.focus();
      announce(text.cancelled);
      return;
    }
    const forward = isRightToLeft(board) ? -1 : 1;
    const columns = matchKey(event, { ArrowLeft: -forward, ArrowRight: forward }) ?? 0;
    const rows = matchKey(event, { ArrowUp: -1, ArrowDown: 1 }) ?? 0;
    if (!columns && !rows) return;
    event.preventDefault();
    const targetList = lists[lists.indexOf(card.parentElement) + columns];
    if (!targetList) return;
    if (isLifted) moveCard(card, targetList, rows);
    else focusNeighbour(card, targetList, rows);
  });
  function moveCard(card, list, rows) {
    if (rows < 0) card.previousElementSibling?.before(card);
    else if (rows > 0) card.nextElementSibling?.after(card);
    else list.insertBefore(card, list.children[indexOf(card)] ?? null);
    card.focus();
    updateCounts();
    const column = list.getAttribute("aria-label") ?? "";
    announce(text.moved(column, indexOf(card) + 1, list.children.length));
  }
  function focusNeighbour(card, list, rows) {
    const index = rows ? indexOf(card) + rows : Math.min(indexOf(card), list.children.length - 1);
    list.children[index]?.focus();
  }
  board.addEventListener("focusout", () => {
    requestAnimationFrame(() => {
      const isLifted = active?.card.classList.contains(LIFTED);
      if (isLifted && document.activeElement !== active?.card) cancel();
    });
  });
  updateCounts();
}
function indexOf(card) {
  return card.parentElement ? [...card.parentElement.children].indexOf(card) : -1;
}
function cardBelow(list, dragged, pointerY) {
  const isBelow = (card) => {
    const { top, height } = card.getBoundingClientRect();
    return card !== dragged && pointerY < top + height / 2;
  };
  return [...list.children].find(isBelow) ?? null;
}

// src/components/layout.ts
var KEYBOARD_STEP = 5;
var END_TOLERANCE = 24;
function carousel(element, { of = "/" } = {}) {
  const track = query(element, ".mc-carousel__track");
  const [back, forward] = queryAll(element, ".mc-carousel__foot button");
  const status = element.querySelector(".mc-carousel__foot [aria-live]");
  const slides = [...track.children];
  const position = () => Math.abs(track.scrollLeft);
  const slideWidth = () => slides[0].offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0);
  function scroll(step) {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: step * slideWidth() * (isRightToLeft(track) ? -1 : 1),
      behavior: reduceMotion ? "auto" : "smooth"
    });
  }
  function update() {
    const isAtEnd = position() + track.clientWidth >= track.scrollWidth - 2;
    back.disabled = position() < 2;
    forward.disabled = isAtEnd;
    if (!status) return;
    const current = isAtEnd ? slides.length : Math.round(position() / slideWidth()) + 1;
    status.textContent = `${current} ${of} ${slides.length}`;
  }
  back.addEventListener("click", () => scroll(-1));
  forward.addEventListener("click", () => scroll(1));
  track.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(track);
}
function resizable(element, { min = 20, max = 80, onChange } = {}) {
  const separator = query(element, '[role="separator"]');
  function setSize(value) {
    const size = Math.round(clamp(value, min, max));
    element.style.setProperty("--size", String(size));
    separator.setAttribute("aria-valuenow", String(size));
    onChange?.(size);
  }
  separator.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    separator.setPointerCapture(event.pointerId);
    separator.focus();
  });
  separator.addEventListener("pointermove", (event) => {
    if (!separator.hasPointerCapture(event.pointerId)) return;
    const { left, width } = element.getBoundingClientRect();
    const share = (event.clientX - left) / width * 100;
    setSize(isRightToLeft(element) ? 100 - share : share);
  });
  separator.addEventListener("keydown", (event) => {
    const size = Number(separator.getAttribute("aria-valuenow"));
    const step = isRightToLeft(element) ? -KEYBOARD_STEP : KEYBOARD_STEP;
    const next = matchKey(event, {
      ArrowLeft: size - step,
      ArrowRight: size + step,
      Home: min,
      End: max
    });
    if (next === void 0) return;
    event.preventDefault();
    setSize(next);
  });
}
function followEnd(element) {
  let isAtEnd = true;
  const scrollToEnd = () => {
    if (isAtEnd) element.scrollTop = element.scrollHeight;
  };
  element.addEventListener(
    "scroll",
    () => {
      const distance = element.scrollHeight - element.scrollTop - element.clientHeight;
      isAtEnd = distance < END_TOLERANCE;
    },
    { passive: true }
  );
  new MutationObserver(scrollToEnd).observe(element, {
    childList: true,
    subtree: true,
    characterData: true
  });
  new ResizeObserver(scrollToEnd).observe(element);
}

// src/components/menu.ts
var MENU_ITEM = '[role="menuitem"]';
function menu(element) {
  const button = query(element, "[aria-haspopup]");
  const list = query(element, '[role="menu"]');
  function open(last = false) {
    list.hidden = false;
    button.setAttribute("aria-expanded", "true");
    enabledItems(list).at(last ? -1 : 0)?.focus();
  }
  function close(focusButton = false) {
    list.hidden = true;
    button.setAttribute("aria-expanded", "false");
    if (focusButton) button.focus();
  }
  button.addEventListener("click", () => {
    if (list.hidden) open();
    else close(true);
  });
  button.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    open(event.key === "ArrowUp");
  });
  list.addEventListener("click", (event) => {
    if (closestTarget(event, MENU_ITEM)) close(true);
  });
  list.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      close(true);
      return;
    }
    moveFocus(event, list);
  });
  element.addEventListener("focusout", (event) => {
    if (!element.contains(event.relatedTarget)) close();
  });
  return { open, close };
}
function menubar(bar) {
  const menus = queryAll(bar, ".mc-menu").map((element) => ({
    element,
    button: query(element, "[aria-haspopup]"),
    ...menu(element)
  }));
  const makeTabbable = (active) => {
    for (const item of menus) item.button.tabIndex = item === active ? 0 : -1;
  };
  if (menus.length) makeTabbable(menus[0]);
  bar.addEventListener("keydown", (event) => {
    const step = matchKey(event, { ArrowRight: 1, ArrowLeft: -1 });
    const index = menus.findIndex(({ element }) => element.contains(document.activeElement));
    if (!step || index < 0) return;
    event.preventDefault();
    const wasOpen = menus[index].button.getAttribute("aria-expanded") === "true";
    const direction = isRightToLeft(bar) ? -step : step;
    const next = menus[(index + direction + menus.length) % menus.length];
    makeTabbable(next);
    next.button.focus();
    if (wasOpen) next.open();
  });
}
function contextMenu(area, list) {
  let previousFocus = null;
  list.popover = "manual";
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (isOpen() && !list.contains(event.target)) list.hidePopover();
    },
    true
  );
  const isOpen = () => list.matches(":popover-open");
  function close() {
    list.hidePopover();
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
  }
  area.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    previousFocus = document.activeElement;
    if (!isOpen()) list.showPopover();
    const { x, y } = menuPosition(event);
    placeNextTo(list, { left: x, right: x, top: y, bottom: y }, { gap: 0 });
    enabledItems(list)[0]?.focus({ preventScroll: true });
  });
  list.addEventListener("click", (event) => {
    if (closestTarget(event, MENU_ITEM)) close();
  });
  list.addEventListener("keydown", (event) => {
    if (event.key === "Tab" || event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    moveFocus(event, list);
  });
}
function enabledItems(list) {
  return queryAll(list, `${MENU_ITEM}:not(:disabled)`);
}
function moveFocus(event, list) {
  const items = enabledItems(list);
  const index = items.indexOf(document.activeElement);
  const next = matchKey(event, { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: -1 });
  if (next === void 0) return;
  event.preventDefault();
  items.at(next % items.length)?.focus();
}
function menuPosition(event) {
  if (event.clientX || event.clientY) return { x: event.clientX, y: event.clientY };
  const { left, top } = event.target.getBoundingClientRect();
  return { x: left + 8, y: top + 8 };
}

// src/components/month-calendar.ts
function monthCalendar(table, {
  year,
  month,
  events = [],
  locale = "en-GB",
  weekStart = 1,
  today = /* @__PURE__ */ new Date()
}) {
  const first = new Date(year, month - 1, 1);
  const leadingDays = daysSinceWeekStart(first, weekStart);
  const weeks = Math.ceil((leadingDays + daysInMonth(year, month - 1)) / 7);
  const start = addDays(toIsoDate(first), -leadingDays);
  const todayIso = toIsoDate(today);
  const createWeek = (week, createCell) => Array.from({ length: 7 }, (_, weekday) => createCell(addDays(start, week * 7 + weekday)));
  const createHeader = (date) => createElement("th", {
    scope: "col",
    abbr: parseIsoDate(date).toLocaleDateString(locale, { weekday: "long" }),
    textContent: parseIsoDate(date).toLocaleDateString(locale, { weekday: "short" })
  });
  function createDay(iso) {
    const date = parseIsoDate(iso);
    const cell = createElement(
      "td",
      { className: date.getMonth() === month - 1 ? "" : "mc-out" },
      createElement("span", { className: "mc-month__day" }, String(date.getDate()))
    );
    if (iso === todayIso) cell.setAttribute("aria-current", "date");
    cell.append(...events.filter((event) => event.date === iso).map(createEvent));
    return cell;
  }
  const caption = first.toLocaleDateString(locale, { month: "long", year: "numeric" });
  table.replaceChildren(
    createElement("caption", { className: "mc-visually-hidden" }, caption),
    createElement("thead", {}, createElement("tr", {}, ...createWeek(0, createHeader))),
    createElement(
      "tbody",
      {},
      ...Array.from(
        { length: weeks },
        (_, week) => createElement("tr", {}, ...createWeek(week, createDay))
      )
    )
  );
}
function createEvent({ title, color = 1 }) {
  const className = color > 1 ? `mc-event mc-event--${color}` : "mc-event";
  return createElement("span", { className, title }, title);
}

// src/components/table.ts
var SELECTABLE_ROW = "tr[aria-selected]";
function selectableTable(table, onSelect) {
  const allRows = () => queryAll(table, `tbody ${SELECTABLE_ROW}`);
  const rows = () => allRows().filter((row) => !row.hidden);
  function select(selected, focus = true) {
    for (const row of allRows()) {
      row.setAttribute("aria-selected", String(row === selected));
      row.tabIndex = row === selected ? 0 : -1;
    }
    if (focus) selected?.focus();
    onSelect?.(selected);
  }
  table.addEventListener("click", (event) => {
    const row = closestTarget(event, SELECTABLE_ROW);
    if (row) select(row);
  });
  table.addEventListener("keydown", (event) => {
    const current = closestTarget(event, SELECTABLE_ROW);
    const visible = rows();
    const index = current ? visible.indexOf(current) : -1;
    if (index < 0) return;
    const last = visible.length - 1;
    const next = matchKey(event, {
      ArrowDown: index + 1,
      ArrowUp: index - 1,
      Home: 0,
      End: last,
      Enter: index
    });
    if (next === void 0) return;
    event.preventDefault();
    select(visible[clamp(next, 0, last)]);
  });
  return { select, rows };
}
function groupTable(table) {
  table.addEventListener("click", (event) => {
    const toggle = closestTarget(event, ".mc-table__toggle");
    if (!toggle) return;
    const expanded = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(expanded));
    const body = document.getElementById(toggle.getAttribute("aria-controls") ?? "");
    if (body) body.hidden = !expanded;
  });
}
function sortableTable(table, locale) {
  const collator = new Intl.Collator(locale, { numeric: true });
  const head = query(table, "thead");
  head.addEventListener("click", (event) => {
    const header = closestTarget(event, ".mc-table__sort")?.closest("th");
    if (!header) return;
    const ascending = header.getAttribute("aria-sort") !== "ascending";
    for (const other of queryAll(head, "[aria-sort]")) other.setAttribute("aria-sort", "none");
    header.setAttribute("aria-sort", ascending ? "ascending" : "descending");
    const sortValue = (row) => {
      const cell = row.cells[header.cellIndex];
      return cell.dataset.value ?? cell.textContent?.trim() ?? "";
    };
    const direction = ascending ? 1 : -1;
    const body = table.tBodies[0];
    body.append(
      ...[...body.rows].sort((a, b) => direction * collator.compare(sortValue(a), sortValue(b)))
    );
  });
}
function selectRows(table, onChange) {
  const selectAll = query(table, 'thead input[type="checkbox"]');
  const rowOf = (checkbox) => checkbox.closest("tr");
  const checkboxes = () => queryAll(table.tBodies[0], 'td:first-child input[type="checkbox"]').filter(
    (checkbox) => !rowOf(checkbox).hidden
  );
  function setAll(checked) {
    for (const checkbox of checkboxes()) checkbox.checked = checked;
  }
  function update() {
    const all = checkboxes();
    const checked = all.filter((checkbox) => checkbox.checked);
    selectAll.checked = checked.length > 0 && checked.length === all.length;
    selectAll.indeterminate = checked.length > 0 && !selectAll.checked;
    onChange?.(checked.map(rowOf));
  }
  table.addEventListener("change", (event) => {
    if (event.target === selectAll) setAll(selectAll.checked);
    if (event.target instanceof HTMLInputElement && event.target.type === "checkbox") update();
  });
  return {
    clear() {
      setAll(false);
      update();
    }
  };
}

// src/components/tabs.ts
function tabs(list, onChange) {
  const all = queryAll(list, '[role="tab"]');
  function pick(selected, focus = false) {
    for (const tab of all) {
      const isSelected = tab === selected;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute("aria-controls") ?? "");
      if (panel) panel.hidden = !isSelected;
    }
    if (focus) selected.focus({ preventScroll: true });
    onChange?.(selected);
  }
  list.addEventListener("click", (event) => {
    const tab = closestTarget(event, '[role="tab"]');
    if (tab) pick(tab);
  });
  list.addEventListener("keydown", (event) => {
    const index = all.indexOf(document.activeElement);
    const next = matchKey(event, {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: -1
    });
    if (next === void 0 || index < 0) return;
    event.preventDefault();
    pick(all.at(next % all.length), true);
  });
  return { pick };
}

// src/components/toast.ts
var SUCCESS_DURATION = 6e3;
var ICONS = {
  ok: "M4 12.5l5 5L20 6.5",
  danger: "M12 8v5m0 3.5v.01M12 3l9.5 17h-19z",
  close: "M6 6l12 12M18 6L6 18"
};
function toast(container, { title, text = "", kind = "ok", closeLabel = "Close" }) {
  const element = createElement("div", { className: `mc-toast mc-toast--${kind}` });
  element.setAttribute("role", kind === "danger" ? "alert" : "status");
  element.innerHTML = `
    ${icon(ICONS[kind] ?? ICONS.ok)}
    <div class="mc-toast__text"><p class="mc-toast__title"></p><p class="mc-muted"></p></div>
    <button type="button" class="mc-button mc-button--icon">${icon(ICONS.close)}</button>`;
  query(element, ".mc-toast__title").textContent = title;
  query(element, ".mc-muted").textContent = text;
  const closeButton = query(element, "button");
  closeButton.setAttribute("aria-label", closeLabel);
  closeButton.addEventListener("click", () => element.remove());
  container.append(element);
  if (kind === "ok") setTimeout(() => element.remove(), SUCCESS_DURATION);
  return element;
}
function icon(path) {
  return `<svg class="mc-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
}
export {
  calendar,
  carousel,
  codeInput,
  combobox,
  command,
  contextMenu,
  copyField,
  dateField,
  fileDrop,
  followEnd,
  groupTable,
  kanban,
  menu,
  menubar,
  monthCalendar,
  numberField,
  popover,
  resizable,
  selectRows,
  selectableTable,
  setAppearance,
  setTheme,
  sortableTable,
  tabs,
  toast,
  toggles
};
