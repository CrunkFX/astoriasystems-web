# Mercy UI

Mercy UI is a CSS design system for data-heavy business applications. It is not intended for marketing pages.

## Workflow

1. Identify the users and their most frequent task. If the request does not say, state your assumption.
2. Choose a layout: list with side panel (default), dashboard for an overview, Kanban for work in stages, Gantt or schedule for planning, or a single form.
3. Build with the classes in `components.md`. Do not invent `mc-` classes.
4. Take colours, spacing and radii only from the `--mc-*` variables. No hex values in screens.
5. Check the result against `checklist.md` and fix what fails.

Put `mercy.css` and, if you need behaviour, `mercy.js` and `mercy-charts.js` next to the page. If the result must be one single file, paste the CSS into a `<style>` element. In React, Vue, Blazor and others use the same class names.

## Page skeleton

```html
<!doctype html>
<html lang="en" data-mc-theme="light">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Orders</title><link rel="stylesheet" href="mercy.css"></head>
<body class="mc" style="margin:0;height:100dvh">
  <div class="mc-shell">
    <header class="mc-shell__head"><span class="mc-brand">Orders</span><div class="mc-shell__end"><!-- search, user --></div></header>
    <nav class="mc-nav" aria-label="Main"><div><p class="mc-nav__title">Sales</p><a class="mc-nav__item" href="#" aria-current="page">Orders</a></div></nav>
    <main class="mc-shell__main">
      <div class="mc-pagehead"><h1 class="mc-pagehead__title">Orders</h1><p class="mc-pagehead__sub">12 open</p><div class="mc-pagehead__actions"><button class="mc-button mc-button--primary">Create order</button></div></div>
      <div class="mc-workspace mc-workspace--open">
        <section class="mc-card"><div class="mc-toolbar"><!-- search, filter --></div><div class="mc-tablewrap"><table class="mc-table"><!-- rows --></table></div></section>
        <aside class="mc-card mc-panel" aria-label="Order"><div class="mc-card__head"><h2 class="mc-card__title">Order 1042</h2></div><div class="mc-panel__body"><!-- facts or form --></div><div class="mc-panel__foot"><!-- actions --></div></aside>
      </div>
    </main>
    <footer class="mc-shell__status"><span>Production</span></footer>
  </div>
</body>
</html>
```

Themes: `data-mc-theme="light | soft | warm | dim | dark"`; without the attribute the system decides. `data-mc-density="comfortable"` gives larger rows and controls. On the same element: `data-mc-accent="blue | violet | graphite"`, `data-mc-radius="none | round"`, `data-mc-scale="110 | 120 | 130"`.

## Rules

**Layout**
- List and record stay visible together. Edit in the side panel, not in a dialog.
- The page head is one line: title, short fact, actions.
- Lists and records are read-only by default. Show fields only while editing.
- Sheet and drawer: for a short task without a list, or on narrow screens. Popover: for filters and small choices.
- Separate areas with lines and spacing. Use shadows only for floating elements.

**Colour**
- Use the accent colour for selection, focus and the primary action only.
- A state is a dot and a word. Only warning and error get a filled area.
- Do not convey information by colour alone.

**Charts**
- Change over time: line. Comparison: bars, sorted by value unless the order has a meaning. Parts of a whole: share or stacked columns. A single number: key figure, no chart.
- One value axis per chart. Two units need two charts.
- Give each series a fixed `color` so it stays the same when the data is filtered.
- More than eight series: combine the rest as "Other" or use several charts.
- Show limits with `limits`. Do not use warning and error colours for ordinary series.
- Put filters above all charts they apply to.

**Actions**
- One primary button per area.
- Buttons name the activity: "Save order", never "Yes", "No" or "OK".
- Ask back only if the step cannot be undone, and name the object in the question.

**Language**
- Messages say what happened, then what to do. No codes without a sentence.
- Success messages disappear after six seconds, errors stay until closed.
- Use the terms the users use.

**Keyboard**
- Arrow keys, Home and End move through lists, Enter opens, Escape closes, Ctrl+S (Cmd+S) saves.
- Everything that can be dragged also works with the keyboard.
- Focus is always visible and returns to where it came from.

**Data**
- Numbers align right and use the same number of decimals.
- More than about ten options: searchable select instead of a plain one.
- Include empty, loading and error states.
- Use realistic sample data, and mark it as sample data.

## Reviewing an existing screen

Check the screen against the checklist. List the findings by impact, each with a concrete change. Leave parts that work unchanged.
