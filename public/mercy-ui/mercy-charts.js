/*! Mercy UI 1.2.0 | Copyright (c) 2021-2026 Astoria Systems GmbH | MIT License */

// src/charts/svg.ts
var SVG_NAMESPACE = "http://www.w3.org/2000/svg";
function appendSvg(parent, tag, attributes = {}) {
  const element = document.createElementNS(SVG_NAMESPACE, tag);
  setAttributes(element, attributes);
  parent.append(element);
  return element;
}
function appendText(parent, text, attributes) {
  const element = appendSvg(parent, "text", attributes);
  element.textContent = text;
  return element;
}
function setAttributes(element, attributes) {
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, String(value));
}
function measureText(svg, texts) {
  const element = appendSvg(svg, "text");
  const widths = texts.map((text) => {
    element.textContent = text;
    return element.getComputedTextLength();
  });
  element.remove();
  return Math.ceil(Math.max(0, ...widths));
}
function seriesClass(series, index) {
  return `mc-s${series.color ?? index + 1}`;
}
function isNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

// src/charts/ticks.ts
var ROUND_STEPS = [1, 2, 2.5, 5, 10];
function ticks(min, max, count = 4) {
  if (min === max) return ticks(min - 1, max + 1, count);
  const idealStep = (max - min) / count;
  const power = 10 ** Math.floor(Math.log10(idealStep));
  const factor = ROUND_STEPS.find((step2) => step2 * power >= idealStep * 0.999) ?? 10;
  const step = factor * power;
  const first = Math.floor(min / step + 1e-9);
  const last = Math.ceil(max / step - 1e-9);
  return Array.from(
    { length: last - first + 1 },
    (_, index) => Number(((first + index) * step).toPrecision(12))
  );
}

// src/charts/time-axis.ts
var MINUTES_PER_DAY = 1440;
var MILLISECONDS_PER_DAY = 864e5;
var TIME_FORMAT = { hour: "2-digit", minute: "2-digit" };
var DATE_FORMAT = { day: "numeric", month: "short" };
var MONTH_FORMAT = { month: "short" };
var YEAR_FORMAT = { year: "numeric" };
var DAY_UNITS = [
  { index: dayNumber, format: () => DATE_FORMAT },
  // 1 January 1970 was a Thursday. The offset lets weeks start on Monday.
  { index: (date) => Math.floor((dayNumber(date) + 3) / 7), format: () => DATE_FORMAT },
  { index: (date) => date.getFullYear() * 12 + date.getMonth(), format: monthOrYear },
  {
    index: (date) => date.getFullYear() * 4 + Math.floor(date.getMonth() / 3),
    format: monthOrYear
  },
  { index: (date) => date.getFullYear(), format: () => YEAR_FORMAT }
];
var MINUTE_UNITS = [5, 15, 30, 60, 180, 360, 720].map((minutes) => ({
  index: (date) => Math.floor((dayNumber(date) * MINUTES_PER_DAY + minutesOfDay(date)) / minutes),
  format: (date, spansSeveralDays) => spansSeveralDays && minutesOfDay(date) === 0 ? DATE_FORMAT : TIME_FORMAT
}));
function timeTicks(labels, locale, fits) {
  if (!labels.length) return [];
  const dates = labels.map(parseTimeLabel);
  const spansSeveralDays = dayNumber(dates[0]) !== dayNumber(dates[dates.length - 1]);
  const units = hasTime(labels[0]) ? [...MINUTE_UNITS, ...DAY_UNITS] : DAY_UNITS;
  for (const unit of units) {
    const indices = findUnitStarts(dates, unit);
    if (indices.length < 2) break;
    const getTexts = () => indices.map(
      (index) => dates[index].toLocaleString(locale, unit.format(dates[index], spansSeveralDays))
    );
    if (fits(indices, getTexts)) {
      const texts = getTexts();
      return indices.map((index, position) => [index, texts[position]]);
    }
  }
  return [];
}
function formatTimeLabel(label, locale) {
  const format = hasTime(label) ? { ...DATE_FORMAT, ...TIME_FORMAT } : { weekday: "short", ...DATE_FORMAT, ...YEAR_FORMAT };
  return parseTimeLabel(label).toLocaleString(locale, format);
}
function findUnitStarts(dates, unit) {
  const starts = [];
  let previous = unit.index(new Date(dates[0].getTime() - 1));
  dates.forEach((date, index) => {
    const current = unit.index(date);
    if (current !== previous) starts.push(index);
    previous = current;
  });
  return starts;
}
function parseTimeLabel(label) {
  return new Date(hasTime(label) ? label : `${label}T00:00`);
}
function hasTime(label) {
  return label.includes("T");
}
function dayNumber(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MILLISECONDS_PER_DAY;
}
function minutesOfDay(date) {
  return date.getHours() * 60 + date.getMinutes();
}
function monthOrYear(date) {
  return date.getMonth() === 0 ? YEAR_FORMAT : MONTH_FORMAT;
}

// src/charts/axes.ts
var LABEL_GAP = 8;
var BOTTOM_SPACE = 22;
var TOP_SPACE = 8;
var TOP_SPACE_WITH_TEXT = 18;
var RIGHT_SPACE = 6;
var COMPACT_NUMBERS_FROM = 1e4;
var MIN_TIME_LABEL_WIDTH = 24;
function drawAxes({ svg, width, options, formatValue }, values, includeZero = false) {
  const { limits, locale, unit, height, labels } = options;
  const axisValues = getAxisValues(
    values,
    limits.map((limit) => limit.value),
    includeZero
  );
  const lowest = axisValues[0];
  const highest = axisValues[axisValues.length - 1];
  const numberFormat = Math.abs(highest) >= COMPACT_NUMBERS_FROM ? { notation: "compact" } : {};
  const axisLabels = axisValues.map((value) => value.toLocaleString(locale, numberFormat));
  const left = measureText(svg, axisLabels) + LABEL_GAP;
  const right = width - RIGHT_SPACE;
  const top = unit || limits.length ? TOP_SPACE_WITH_TEXT : TOP_SPACE;
  const bottom = height - BOTTOM_SPACE;
  const getY = (value) => bottom - (value - lowest) / (highest - lowest) * (bottom - top);
  for (const { zone, value } of limits) {
    if (!zone) continue;
    const [zoneTop, zoneBottom] = zone === "above" ? [top, getY(value)] : [getY(value), bottom];
    appendSvg(svg, "rect", {
      class: "mc-chart__zone",
      x: left,
      y: zoneTop,
      width: right - left,
      height: Math.max(0, zoneBottom - zoneTop)
    });
  }
  axisValues.forEach((value, index) => {
    const y = getY(value);
    const isBaseline = value === 0 || index === 0 && lowest > 0;
    appendSvg(svg, "line", {
      class: isBaseline ? "mc-chart__axis" : "mc-chart__grid",
      x1: left,
      x2: right,
      y1: y,
      y2: y
    });
    appendText(svg, axisLabels[index], { x: left - LABEL_GAP, y: y + 4, "text-anchor": "end" });
  });
  if (unit) appendText(svg, unit, { x: 0, y: 8 });
  function drawLabels(getX) {
    const plotWidth = right - left;
    const spacing = Math.abs(getX(1) - getX(0)) || plotWidth;
    const drawLabel = (index, text) => {
      const x = Math.min(width - measureText(svg, [text]) / 2, Math.max(left, getX(index)));
      appendText(svg, text, { x, y: height - 5, "text-anchor": "middle" });
    };
    if (options.time) {
      const fits = (indices, getTexts) => {
        if (indices.length * MIN_TIME_LABEL_WIDTH >= plotWidth) return false;
        const distances = indices.slice(1).map((index, position) => index - indices[position]);
        return Math.min(...distances) * spacing >= measureLongest(svg, getTexts()) + 12;
      };
      for (const [index, text] of timeTicks(labels, locale, fits)) drawLabel(index, text);
      return;
    }
    const interval = Math.ceil((measureLongest(svg, labels) + 10) / spacing);
    labels.forEach((text, index) => {
      if (index % interval === 0) drawLabel(index, text);
    });
  }
  function drawLimits() {
    for (const { name, value } of limits) {
      const y = getY(value);
      appendSvg(svg, "line", { class: "mc-chart__limit", x1: left, x2: right, y1: y, y2: y });
      const text = `${name} ${formatValue(value)}`;
      appendText(svg, text, { x: right, y: y - 5, "text-anchor": "end" });
    }
  }
  return { left, right, top, bottom, getY, drawLabels, drawLimits };
}
function getAxisValues(values, limits, includeZero) {
  const all = [...values.filter(isNumber), ...limits];
  if (includeZero || !all.length) all.push(0);
  const min = all.reduce((a, b) => Math.min(a, b));
  const max = all.reduce((a, b) => Math.max(a, b));
  return ticks(min, max);
}
function measureLongest(svg, texts) {
  const longest = [...texts].sort((a, b) => b.length - a.length).slice(0, 8);
  return measureText(svg, longest);
}

// src/utilities/dom.ts
function createElement(tag, properties = {}, ...children) {
  const element = Object.assign(document.createElement(tag), properties);
  element.append(...children);
  return element;
}
function matchKey(event, values) {
  return Object.hasOwn(values, event.key) ? values[event.key] : void 0;
}
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

// src/utilities/position.ts
function getZoom(element) {
  return element.currentCSSZoom ?? 1;
}

// src/charts/chart.ts
var DEFAULT_HEIGHT = 200;
var TOOLTIP_DISTANCE = 12;
var LAZY_TABLE_ROWS = 100;
function createChart(root, initialOptions, legendStyle, draw) {
  let options = resolveOptions(initialOptions);
  let view;
  let width = 0;
  let activeIndex = -1;
  const plot = createElement("div", { className: "mc-chart__plot", role: "group", tabIndex: 0 });
  const tooltip = createElement("div", {
    className: "mc-chart__tip",
    role: "status",
    hidden: true
  });
  function formatValue(value) {
    if (!isNumber(value)) return "–";
    if (options.format) return options.format(value);
    const text = value.toLocaleString(options.locale, { maximumFractionDigits: 2 });
    return options.unit ? `${text} ${options.unit}` : text;
  }
  const formatLabel = (index) => {
    const label = options.labels[index];
    return options.time ? formatTimeLabel(label, options.locale) : label;
  };
  function build() {
    root.classList.add("mc-chart");
    plot.setAttribute("aria-label", options.label ?? options.title ?? "");
    const head = createElement("div", { className: "mc-chart__head" });
    if (options.title) {
      head.append(createElement("p", { className: "mc-chart__title" }, options.title));
    }
    if (options.series.length > 1) head.append(createLegend());
    root.replaceChildren(...head.hasChildNodes() ? [head] : [], plot, createDataTable());
    render();
  }
  function createLegend() {
    const className = legendStyle === "line" ? "mc-legend mc-legend--line" : "mc-legend";
    const items = options.series.map(
      (series, index) => createElement("li", { className: seriesClass(series, index) }, series.name)
    );
    return createElement("ul", { className }, ...items);
  }
  function createDataTable() {
    const createHeader = (text, className = "") => createElement("th", { scope: "col", className }, text);
    const header = createElement(
      "tr",
      {},
      createHeader(options.categoryLabel ?? ""),
      ...options.series.map((series) => createHeader(series.name, "mc-num"))
    );
    const body = createElement("tbody");
    const table = createElement(
      "table",
      { className: "mc-table" },
      createElement("thead", {}, header),
      body
    );
    const wrapper = createElement("div", { className: "mc-tablewrap", tabIndex: 0 }, table);
    if (options.limits.length) {
      const limits = options.limits.map((limit) => `${limit.name}: ${formatValue(limit.value)}`);
      wrapper.append(createElement("p", { className: "mc-muted" }, limits.join(", ")));
    }
    const details = createElement(
      "details",
      { className: "mc-chart__data" },
      createElement("summary", {}, options.tableLabel ?? "Show data"),
      wrapper
    );
    const fillTable = () => body.append(...options.labels.map((_, index) => createRow(index)));
    if (options.labels.length > LAZY_TABLE_ROWS) {
      details.addEventListener("toggle", fillTable, { once: true });
    } else {
      fillTable();
    }
    return details;
  }
  function createRow(index) {
    const cells = options.series.map(
      (series) => createElement("td", { className: "mc-num" }, formatValue(series.values[index]))
    );
    const label = createElement("td", { className: "mc-main" }, formatLabel(index));
    return createElement("tr", {}, label, ...cells);
  }
  function render() {
    width = plot.clientWidth;
    if (!width) return;
    plot.replaceChildren(tooltip);
    const svg = appendSvg(plot, "svg", { "aria-hidden": "true" });
    plot.append(tooltip);
    view = draw({ svg, width, options, formatValue });
    setAttributes(svg, { viewBox: `0 0 ${width} ${view.height}`, height: view.height });
    setActive(-1);
  }
  function setActive(index) {
    if (!view || !options.labels.length) return;
    activeIndex = index;
    const isActive = index >= 0;
    plot.classList.toggle("mc-chart__plot--active", isActive);
    view.highlight(index);
    tooltip.hidden = !isActive;
    if (!isActive) return;
    const values = createElement("dl");
    options.series.forEach((series, position) => {
      values.append(
        createElement("dt", { className: seriesClass(series, position) }, series.name),
        createElement("dd", {}, formatValue(series.values[index]))
      );
    });
    for (const limit of options.limits) {
      values.append(
        createElement("dt", {}, limit.name),
        createElement("dd", {}, formatValue(limit.value))
      );
    }
    const label = createElement("p", { className: "mc-muted" }, formatLabel(index));
    tooltip.replaceChildren(label, values);
    placeTooltip(view.tooltipPosition(index));
  }
  function placeTooltip([x, y]) {
    const tooltipWidth = tooltip.offsetWidth;
    const fitsRight = x + TOOLTIP_DISTANCE + tooltipWidth <= width;
    const left = fitsRight ? x + TOOLTIP_DISTANCE : x - TOOLTIP_DISTANCE - tooltipWidth;
    const limitedLeft = Math.max(0, Math.min(width - tooltipWidth, left));
    tooltip.style.transform = `translate(${limitedLeft}px, ${Math.max(0, y)}px)`;
  }
  plot.addEventListener("pointermove", (event) => {
    if (!view) return;
    const { left, top } = plot.getBoundingClientRect();
    const zoom = getZoom(plot);
    const index = view.findIndex((event.clientX - left) / zoom, (event.clientY - top) / zoom);
    if (index !== activeIndex) setActive(index);
  });
  plot.addEventListener("pointerleave", () => setActive(-1));
  plot.addEventListener("blur", () => setActive(-1));
  plot.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeIndex >= 0) {
      event.stopPropagation();
      setActive(-1);
      return;
    }
    const last = options.labels.length - 1;
    const page = Math.ceil(options.labels.length / 10);
    const previous = activeIndex < 0 ? last : activeIndex - 1;
    const next = matchKey(event, {
      ArrowRight: activeIndex + 1,
      ArrowDown: activeIndex + 1,
      ArrowLeft: previous,
      ArrowUp: previous,
      PageDown: activeIndex + page,
      PageUp: activeIndex - page,
      Home: 0,
      End: last
    });
    if (next === void 0) return;
    event.preventDefault();
    setActive(clamp(next, 0, last));
  });
  const resizeObserver = new ResizeObserver(() => {
    if (Math.abs(plot.clientWidth - width) > 0.5) render();
  });
  build();
  resizeObserver.observe(plot);
  return {
    update(changes) {
      options = resolveOptions({ ...options, ...changes });
      build();
    },
    destroy() {
      resizeObserver.disconnect();
      root.replaceChildren();
    }
  };
}
function resolveOptions(options) {
  return {
    ...options,
    height: options.height ?? DEFAULT_HEIGHT,
    limits: options.limits ?? []
  };
}

// src/charts/bar-chart.ts
var CORNER_RADIUS = 4;
var MAX_COLUMN_WIDTH = 24;
var COLUMN_GAP = 2;
var FILLED_SHARE = 0.75;
var NARROW_CATEGORY = 16;
var MAX_VALUE_LABELS = 12;
var ROW_HEIGHT = 30;
var BAR_HEIGHT = 20;
function barChart(root, options) {
  return createChart(
    root,
    options,
    "box",
    (context) => context.options.horizontal ? drawBars(context) : drawColumns(context)
  );
}
function drawColumns(context) {
  const { svg, options } = context;
  const { series, labels, stacked } = options;
  const axisValues = stacked ? getStackSums(options) : series.flatMap(({ values }) => values);
  const axes = drawAxes(context, axisValues, true);
  const categoryWidth = (axes.right - axes.left) / Math.max(1, labels.length);
  const getCentre = (index) => axes.left + categoryWidth * (index + 0.5);
  axes.drawLabels(getCentre);
  const columnCount = stacked ? 1 : series.length;
  const gap = categoryWidth < NARROW_CATEGORY ? Math.min(COLUMN_GAP, categoryWidth * 0.08) : COLUMN_GAP;
  const availableWidth = categoryWidth * FILLED_SHARE - gap * (columnCount - 1);
  const columnWidth = Math.max(0.5, Math.min(MAX_COLUMN_WIDTH, availableWidth / columnCount));
  const groupWidth = columnCount * columnWidth + gap * (columnCount - 1);
  function drawCategory(category) {
    let positiveSum = 0;
    let negativeSum = 0;
    const visible = series.flatMap((item, position) => {
      const value = item.values[category];
      return isNumber(value) && value !== 0 ? [{ item, position, value }] : [];
    });
    return visible.map(({ item, position, value }, order) => {
      const isPositive = value > 0;
      const start = !stacked ? 0 : isPositive ? positiveSum : negativeSum;
      if (isPositive) positiveSum += value;
      else negativeSum += value;
      const startY = axes.getY(start);
      const endY = axes.getY(start + value);
      const stackGap = start !== 0 ? COLUMN_GAP : 0;
      const isOutermost = !stacked || !visible.slice(order + 1).some((other) => other.value > 0 === isPositive);
      const offset = stacked ? 0 : position * (columnWidth + gap);
      const group = appendSvg(svg, "g", { class: seriesClass(item, position) });
      return appendSvg(group, "path", {
        class: "mc-chart__bar",
        d: barPath({
          x: getCentre(category) - groupWidth / 2 + offset,
          y: isPositive ? endY : startY + stackGap,
          width: columnWidth,
          height: Math.max(1, Math.abs(startY - endY) - stackGap),
          direction: isPositive ? "up" : "down",
          rounded: isOutermost
        })
      });
    });
  }
  function drawValues() {
    const { values } = series[0];
    const texts = values.map(
      (value) => isNumber(value) ? value.toLocaleString(options.locale, { maximumFractionDigits: 1 }) : ""
    );
    if (measureText(svg, texts) + 6 >= categoryWidth) return;
    values.forEach((value, index) => {
      if (!isNumber(value)) return;
      const y = axes.getY(value) + (value < 0 ? 14 : -5);
      appendText(svg, texts[index], {
        class: "mc-chart__value",
        x: getCentre(index),
        y,
        "text-anchor": "middle"
      });
    });
  }
  const categories = labels.map((_, index) => drawCategory(index));
  if (series.length === 1 && !options.limits.length && labels.length <= MAX_VALUE_LABELS) {
    drawValues();
  }
  axes.drawLimits();
  return {
    height: options.height,
    findIndex(x) {
      if (x < axes.left || x > axes.right) return -1;
      return Math.min(labels.length - 1, Math.floor((x - axes.left) / categoryWidth));
    },
    tooltipPosition: (index) => [getCentre(index) + groupWidth / 2 - 6, axes.top],
    highlight(index) {
      categories.forEach((bars, category) => {
        for (const bar of bars) bar.classList.toggle("mc-active", category === index);
      });
    }
  };
}
function getStackSums({ labels, series }) {
  return labels.flatMap((_, index) => {
    const values = series.map((item) => item.values[index]).filter(isNumber);
    const sum = (numbers) => numbers.reduce((a, b) => a + b, 0);
    return [sum(values.filter((value) => value > 0)), sum(values.filter((value) => value < 0))];
  });
}
function drawBars({ svg, width, options, formatValue }) {
  const { labels, series } = options;
  const [{ values }] = series;
  const texts = labels.map((_, index) => formatValue(values[index]));
  const left = Math.min(measureText(svg, labels), width * 0.4) + 10;
  const right = width - measureText(svg, texts) - 10;
  const highest = Math.max(0, ...values.filter(isNumber)) || 1;
  const bars = labels.map((label, index) => {
    const top = index * ROW_HEIGHT + (ROW_HEIGHT - BAR_HEIGHT) / 2;
    const textY = top + 14;
    shorten(appendText(svg, label, { x: 0, y: textY }), left - 8);
    const barWidth = Math.max(0, values[index] ?? 0) / highest * (right - left);
    appendText(svg, texts[index], { class: "mc-chart__value", x: left + barWidth + 6, y: textY });
    if (!barWidth) return null;
    const group = appendSvg(svg, "g", { class: seriesClass(series[0], 0) });
    return appendSvg(group, "path", {
      class: "mc-chart__bar",
      d: barPath({
        x: left,
        y: top,
        width: Math.max(2, barWidth),
        height: BAR_HEIGHT,
        direction: "right"
      })
    });
  });
  const height = labels.length * ROW_HEIGHT;
  appendSvg(svg, "line", { class: "mc-chart__axis", x1: left, x2: left, y1: 0, y2: height });
  return {
    height,
    findIndex: (_, y) => y < 0 || y >= height ? -1 : Math.floor(y / ROW_HEIGHT),
    tooltipPosition: (index) => [left + 40, Math.min((index + 1) * ROW_HEIGHT, height - 20)],
    highlight(index) {
      bars.forEach((bar, position) => bar?.classList.toggle("mc-active", position === index));
    }
  };
}
function shorten(element, maxWidth) {
  let text = element.textContent ?? "";
  while (text.length > 1 && element.getComputedTextLength() > maxWidth) {
    text = text.slice(0, -1);
    element.textContent = `${text}…`;
  }
}
function barPath({ x, y, width, height, direction, rounded = true }) {
  const isHorizontal = direction === "right";
  const maxRadius = isHorizontal ? Math.min(width, height / 2) : Math.min(width / 2, height);
  const r = rounded ? Math.min(CORNER_RADIUS, maxRadius) : 0;
  const corner = (dx, dy) => `a${r} ${r} 0 0 1 ${dx} ${dy}`;
  switch (direction) {
    case "right":
      return `M${x} ${y}h${width - r}${corner(r, r)}v${height - 2 * r}${corner(-r, r)}h${r - width}z`;
    case "down":
      return `M${x} ${y}h${width}v${height - r}${corner(-r, r)}h${2 * r - width}${corner(-r, -r)}z`;
    case "up":
      return `M${x} ${y + height}v${r - height}${corner(r, -r)}h${width - 2 * r}${corner(r, r)}v${height - r}z`;
  }
}

// src/charts/downsample.ts
function downsample(indices, values, getX) {
  const result = [];
  let start = 0;
  while (start < indices.length) {
    const pixel = Math.floor(getX(indices[start]));
    let lowest = indices[start];
    let highest = indices[start];
    let end = start;
    while (end < indices.length && Math.floor(getX(indices[end])) === pixel) {
      const index = indices[end];
      if (values[index] < values[lowest]) lowest = index;
      if (values[index] > values[highest]) highest = index;
      end += 1;
    }
    const visible = /* @__PURE__ */ new Set([indices[start], lowest, highest, indices[end - 1]]);
    result.push(...[...visible].sort((a, b) => a - b));
    start = end;
  }
  return result;
}

// src/charts/line-chart.ts
var PADDING = 6;
var DOT_RADIUS = 5;
var DENSE_FROM = 100;
function lineChart(root, options) {
  return createChart(root, options, "line", drawLineChart);
}
function drawLineChart(context) {
  const { svg, options } = context;
  const { series, labels } = options;
  const allValues = series.flatMap(({ values }) => values);
  const axes = drawAxes(context, allValues, options.zero ?? options.area);
  const last = labels.length - 1;
  const firstX = axes.left + PADDING;
  const plotWidth = axes.right - axes.left - 2 * PADDING;
  const getX = (index) => last < 1 ? (axes.left + axes.right) / 2 : firstX + index / last * plotWidth;
  axes.drawLabels(getX);
  axes.drawLimits();
  series.forEach((item, index) => {
    const group = appendSvg(svg, "g", { class: seriesClass(item, index) });
    drawSeries(group, item, axes, getX, options.area);
  });
  const marker = appendSvg(svg, "g", { visibility: "hidden" });
  const crosshair = appendSvg(marker, "line", {
    class: "mc-chart__cross",
    y1: axes.top,
    y2: axes.bottom
  });
  const dots = series.map(
    (item, index) => drawDot(appendSvg(marker, "g", { class: seriesClass(item, index) }), 0, 0)
  );
  return {
    height: options.height,
    findIndex(x) {
      if (x < axes.left - 2 * PADDING) return -1;
      return clamp(Math.round((x - firstX) / plotWidth * last), 0, last);
    },
    tooltipPosition: (index) => [getX(index), axes.top],
    highlight(index) {
      marker.setAttribute("visibility", index < 0 ? "hidden" : "visible");
      if (index < 0) return;
      const x = getX(index);
      setAttributes(crosshair, { x1: x, x2: x });
      series.forEach(({ values }, position) => {
        const value = values[index];
        const dot = dots[position];
        dot.setAttribute("display", isNumber(value) ? "inline" : "none");
        if (isNumber(value)) setAttributes(dot, { cx: x, cy: axes.getY(value) });
      });
    }
  };
}
function drawSeries(group, { values }, axes, getX, area = false) {
  const segments = findSegments(values);
  const numbers = values;
  const zeroY = clamp(axes.getY(0), axes.top, axes.bottom);
  const lineClass = values.length > DENSE_FROM ? "mc-chart__line mc-chart__line--dense" : "mc-chart__line";
  for (const segment of segments) {
    const isDenserThanPixels = segment.length > axes.right - axes.left;
    const indices = isDenserThanPixels ? downsample(segment, numbers, getX) : segment;
    const points = indices.map(
      (index) => `${getX(index).toFixed(1)} ${axes.getY(numbers[index]).toFixed(1)}`
    );
    const line = `M${points.join("L")}`;
    const startX = getX(segment[0]);
    const endX = getX(segment[segment.length - 1]);
    if (area) {
      const path = `${line}L${endX} ${zeroY}L${startX} ${zeroY}Z`;
      appendSvg(group, "path", { class: "mc-chart__area", d: path });
    }
    appendSvg(group, "path", { class: lineClass, d: line });
    if (segment.length === 1) drawDot(group, startX, axes.getY(numbers[segment[0]]), 4);
  }
  const lastIndex = segments.at(-1)?.at(-1);
  if (lastIndex !== void 0) {
    drawDot(group, getX(lastIndex), axes.getY(numbers[lastIndex]));
  }
}
function findSegments(values) {
  const segments = [];
  values.forEach((value, index) => {
    if (!isNumber(value)) return;
    const continuesLine = index > 0 && isNumber(values[index - 1]);
    if (continuesLine) segments[segments.length - 1].push(index);
    else segments.push([index]);
  });
  return segments;
}
function drawDot(parent, x, y, radius = DOT_RADIUS) {
  return appendSvg(parent, "circle", { class: "mc-chart__dot", r: radius, cx: x, cy: y });
}

// src/charts/sparkline.ts
var WIDTH = 100;
var HEIGHT = 28;
var PADDING2 = 3;
function sparkline(root, values) {
  const numbers = values.filter(isNumber);
  const lowest = Math.min(...numbers);
  const range = Math.max(...numbers) - lowest || 1;
  const lastIndex = Math.max(1, values.length - 1);
  let isLineStart = true;
  let path = "";
  values.forEach((value, index) => {
    if (!isNumber(value)) {
      isLineStart = true;
      return;
    }
    const x = index / lastIndex * WIDTH;
    const y = HEIGHT - PADDING2 - (value - lowest) / range * (HEIGHT - 2 * PADDING2);
    path += `${isLineStart ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
    isLineStart = false;
  });
  root.replaceChildren();
  const svg = appendSvg(root, "svg", {
    class: "mc-spark",
    viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
    preserveAspectRatio: "none",
    "aria-hidden": "true"
  });
  appendSvg(svg, "path", { d: path });
}
export {
  barChart,
  downsample,
  lineChart,
  sparkline,
  ticks,
  timeTicks
};
