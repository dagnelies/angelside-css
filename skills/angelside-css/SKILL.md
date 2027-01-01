---
name: angelside-css
description: Build and style web pages with Angelside CSS, a small classless-first CSS framework without JavaScript. Use when a project links angelside.css or angelside.min.css, imports angelside-css, or uses --as-* custom properties, and when the user asks for a page, form, dashboard or landing page made with Angelside.
---

# Angelside CSS

Plain semantic HTML is already styled. Write the right element first, add a class from this file only when HTML has no element for it, and write your own CSS last.

## Rules

1. Use only the classes listed here. Do not guess names from Bootstrap, Tailwind or Pico: there is no `.btn`, `.container`, `.grid`, `.alert` or `.primary`.
2. Don't add wrappers for width or padding. Children of `<body>` centre their own content.
3. Don't restyle what is already styled. No resets, no custom button, input or card CSS.
4. In your own CSS, use the `--as-*` tokens for colours, shadows and gaps, never fixed values. That keeps dark mode and theming working.
5. `role` has no effect on the look. Add it only for accessibility.
6. No JavaScript is needed for tabs, dialogs, menus, accordions, tooltips, carousels, comparison sliders, navbars or colour modes. Only showing a toast takes a line.

## Setup

One stylesheet. Look for `angelside.min.css` in the project, for `angelside-css` in `package.json`, or for a copy of the source with `core.css` and `components/`. If none is there and the project has a bundler, run `npm install angelside-css` and put `@import "angelside-css";` in its CSS. Otherwise download https://dagnelies.github.io/angelside-css/dist/angelside.min.css into the project.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Acme</title>
  <link rel="stylesheet" href="angelside.min.css">
</head>
<body>
  <header>
    <a href="/">Acme</a>
    <nav aria-label="Main"><ul>
      <li><a href="/" aria-current="page">Home</a></li>
      <li><a href="/about">About</a></li>
    </ul></nav>
  </header>
  <main>…</main>
  <footer>…</footer>
</body>
</html>
```

The header is a sticky bar: first item left, the rest right. For full-width bands, put several `<section>` elements directly in `<body>`.

To load only parts, import `core.css` from the copied source, followed by `components/<name>.css`. Some names are easy to miss: `checkbox.css` (also radio and switch), `range.css`, `one-time-code.css`, `group.css`, `ring.css`, `skeleton.css`, `spinner.css`, `stars.css`. `navbar.css` also needs `nav.css`, `menu.css` and `button.css`.

## Elements that need no class

| Write | Get |
| --- | --- |
| `<button>` | Primary button. `type="reset"` is a secondary one |
| `<article>` | Card, with optional `<header>` and `<footer>`. A first `<img>` runs to the edges |
| `<label>Email <input type="email"> <small>Help</small></label>` | Field. The control goes inside the label |
| `<fieldset>` with `<legend>` | Bordered group of fields |
| `<nav><ul>` | Horizontal menu; vertical inside `<aside>` or `<dialog>` |
| `<nav><ol>` | Breadcrumb |
| `<details><summary>` | Accordion. Neighbours join; the same `name` keeps one open |
| `<header><button popovertarget="menu">Menu</button> <nav popover id="menu">` | Header links that fold into a menu on phones. The button comes right before the `<nav>` |
| `<select>` | Field with a styled list. For icons, start it with `<button><selectedcontent></selectedcontent></button>` |
| `<input autocomplete="one-time-code">` | A line per digit. Number of digits: `--as-digits`, default 6 |
| `<figure><table>` | Table that scrolls sideways on phones. With `max-height` on the figure, the header stays in view |
| `<figure><blockquote>` + `<figcaption>` | Customer review |
| `<progress>`, `<meter>` | Bars. Without `value`, progress is animated |
| `<h1>` | Title with a gradient. Wrap an emoji in it in `<span>`, or it loses its colours |
| `<hgroup>` | Heading with a subtitle in `<p>` |
| `<hr>`, `<kbd>`, `<mark>`, `<pre><code>`, `<blockquote>`, `<dl>` | Styled as you would expect |

Because `<article>` is a card, put long-form text straight into `<main>`.

## State comes from attributes

| Attribute | Effect |
| --- | --- |
| `aria-current` | Current item in any `<nav>`, `.list`, `.tree` or `.steps` |
| `aria-busy="true"` | Spinner, on any element |
| `aria-pressed="true"` | Pressed button |
| `aria-invalid="true"` / `"false"` | Field with an error / accepted field. The `<small>` in the label turns red on error |
| `aria-selected="true"` on `<tr>` | Highlighted row |
| `aria-sort` on `<th>` with a `<button>` | Sort arrow. The sorting itself is up to you |
| `disabled` | Dimmed control |
| `data-tooltip="Text"` | Tooltip, on focusable elements only |
| `data-theme="light"` / `"dark"` | Forces a mode, on `<html>` or any element |

Native validation shows by itself once a field was used.

## Classes

**Colour**, on any element, for it and its content: `.success` `.warning` `.danger` `.info` `.neutral`. The default is the primary colour, so there is no class for it.

**Buttons**: `.soft` (secondary), `.ghost` (tertiary), `.small`, `.large`. `.button` gives a link the same look. `.group` joins buttons, or a field and its button.

**Layout**

| Class | Use |
| --- | --- |
| `.cols-1-2-3` | Equal columns on small, medium (48rem) and large (64rem) screens |
| `.cols-auto` | Columns as wide as their content, wrapping. For fields and figures, not for text |
| `.row` | Side by side, wrapping |
| `.with-sidebar` | `<aside>` next to one content element. Width: `--as-aside` |
| `.split` | Two halves, such as text and picture |
| `.hero` | Centred introduction with a large `<h1>` |

These are all the column classes: `.cols-2`, `.cols-3`, `.cols-1-2`, `.cols-1-3`, `.cols-2-3`, `.cols-1-1-2`, `.cols-1-1-3`, `.cols-1-2-3`, `.cols-2-2-3`. The last number carries on to larger screens. There is no four-column class.

**Components**

| Class | Use |
| --- | --- |
| `.note` | Message with an icon: `<p class="note warning">`. Add `role="status"` or `role="alert"` if a script inserts it |
| `.badge` | Short status label |
| `.switch` | On a checkbox: `<input type="checkbox" class="switch">` |
| `.tabs` | See below |
| `.steps` | How it works: `<ol class="steps"><li><h3>…</h3><p>…</p></li></ol>`. With `aria-current="step"` on one `<li>` it shows progress, as in a checkout: earlier ones are ticked |
| `.card` | Card look on another element. `<a class="card">` lifts on hover |
| `.featured` | On one card, to make it stand out |
| `.avatar` | On an `<img>` or initials. Size: `--as-size` |
| `.divider` | `<div class="divider">or</div>` |
| `.striped` | On a `<table>` |
| `.pagination` | On a `<nav>` with a `<ul>` |
| `.drawer` | On a `<dialog>` that slides in from the side |
| `.checks` | Ticked `<ul>` |
| `.raised`, `.sunk` | The two plain surfaces |
| `.muted`, `.visually-hidden` | Secondary text; text for screen readers only |

**Form controls**

| Class | Use |
| --- | --- |
| `.horizontal` | On the direct parent of the labels (`<form>`, `<article>`, `<fieldset>`): labels beside their fields, above them on phones. Label width: `--as-label`, default `9rem` |
| `.input-group` | Unit, icon or button inside a field: `<label>Price <span class="input-group"><span>€</span><input type="number"></span></label>`. Not the same as `.group` |
| `.chips` | Pills: `<fieldset class="chips">` with `<label><input type="checkbox"> Basil</label>` items. Radios work too |
| `.rating` | `<fieldset class="rating">` with a `<legend>` and one bare `<input type="radio" aria-label="1 star">` per star, all with the same `name` |
| `.dropzone` | `<label class="dropzone"><strong>or drop files here</strong> <input type="file" multiple></label>` |

**Data and content**

| Class | Use |
| --- | --- |
| `.list` | Rows: `<ul class="list"><li><span class="avatar">AL</span> <div><strong>Ada</strong> <small>Owner</small></div> <button class="soft small">Edit</button></li></ul>`. A lone `<a>` in a row makes all of it clickable |
| `.calendar` | `<table class="calendar">`, one `<tr>` per week, `<th abbr="Monday">Mo</th>` in the head, `colspan` to skip to the first day. Today: `aria-current="date"` on the `<td>`. A day is text, an `<a>` (has something to open; a colour class on the `<td>` colours it), a `<label><input type="radio" name="day" value="2026-04-09">9</label>` to pick one, or a `<button aria-pressed>` for scripts |
| `.tree` | Nested `<ul class="tree">`. A branch is `<li><details><summary>src</summary><ul>…</ul></details></li>` |
| `.timeline` | `<ol class="timeline"><li class="success"><time>9:41</time> <strong>Delivered</strong> <p>…</p></li></ol>` |
| `.chat` | `<ol class="chat"><li class="sent"><p>Hello</p> <small>9:41</small></li></ol>`. `.sent` marks your own |
| `.toasts` | One container, `<div class="toasts" role="status"></div>`. Append an element to show it for `--as-duration`, default 6s. Add `.stay` to errors, with a close button |
| `.ring` | `<div class="ring" style="--as-value: 72" role="progressbar" aria-valuenow="72" aria-label="Storage used">72%</div>` |
| `.skeleton` | On placeholder elements, inside a parent with `inert` |

**Landing pages**

| Class | Use |
| --- | --- |
| `.cta` | Panel in the primary colour. Use `.soft` buttons on it |
| `.icon` | Tile for an emoji or inline `<svg>`. Size: `--as-size` |
| `.stats` | `<dl class="stats"><div><dt>Teams</dt><dd>4,200</dd></div></dl>` |
| `.carousel` | Its children become slides. Slide width: `--as-slide`. Give it `role="region"` and an `aria-label` |
| `.compare` | Before and after with a handle to drag. Exactly three children: the left version, the right version (images, or any markup with `inert`), and `<input type="range" aria-label="…" oninput="this.parentElement.style.setProperty('--as-cut', this.value + '%')">`. The `oninput` is only for browsers without scroll-driven animations. To start elsewhere than the middle, set `value="25"` and `--as-cut: 25%` on the `.compare` |
| `.stars` | `<span class="stars" style="--as-stars: 4.5" role="img" aria-label="4.5 out of 5 stars"></span>` |
| `.phone`, `.browser` | Frame for a screenshot or markup. `data-url` fills the browser's address bar. Add `inert` to markup that is only a picture |
| `.reveal` | Appears on scroll. Add `.left`, `.right` or `.zoom`; `.now` plays on load, delayed by `--as-delay` |

## Patterns

Card with actions:

```html
<article>
  <header><h3>Team plan</h3> <span class="badge">Current</span></header>
  <p>Up to ten people.</p>
  <footer><button class="ghost">Compare</button> <button>Upgrade</button></footer>
</article>
```

Tabs are radio buttons, then one `<section>` each, six at most. Without sections they are a segmented control. Each set needs its own `name`:

```html
<div class="tabs">
  <label><input type="radio" name="product" checked> Overview</label>
  <label><input type="radio" name="product"> Details</label>
  <section>…</section>
  <section>…</section>
</div>
```

Dialog:

```html
<button command="show-modal" commandfor="confirm">Delete project</button>
<dialog id="confirm" closedby="any" aria-labelledby="confirm-title">
  <header><h3 id="confirm-title">Delete this project?</h3></header>
  <p>This can't be undone.</p>
  <form method="dialog" class="row">
    <button class="danger">Delete project</button>
    <button class="soft">Keep it</button>
  </form>
</dialog>
```

For browsers without `command`, call `showModal()` from a script.

Dropdown menu, and any other popover:

```html
<button class="soft" popovertarget="actions">Actions</button>
<menu popover id="actions">
  <li><button>Rename</button></li>
  <li><hr></li>
  <li><button class="danger">Delete</button></li>
</menu>
```

Colour mode follows the system. This adds a switcher without a script; the name must be `theme`:

```html
<fieldset class="tabs" aria-label="Colour mode">
  <label><input type="radio" name="theme" value="auto" checked> Auto</label>
  <label><input type="radio" name="theme" value="light"> Light</label>
  <label><input type="radio" name="theme" value="dark"> Dark</label>
</fieldset>
```

## Theming

Set these on `:root`. Everything else is computed from them.

```css
:root {
  --as-primary: #b4552d;
  --as-radius: 0.3rem;  /* default 0.75rem */
  --as-space: 0.7rem;   /* default 0.85rem; padding and gaps */
  --as-depth: 0.6;      /* default 1; 0 is flat, 2 is dramatic */
  --as-width: 60rem;    /* default 72rem; page content */
}
```

Also available: `--as-font`, `--as-font-heading`, `--as-font-mono`, and the colours `--as-success`, `--as-warning`, `--as-danger`, `--as-info`.

From 48rem wide, `1rem` is 15px, to keep pages compact. Phones keep 16px.

To theme one part, set them in its `style` attribute. When you set them from a stylesheet instead, also add an empty `data-theme` attribute to that element. Without it, the derived colours keep their old values.

## Your own CSS

Angelside lives in cascade layers, so any unlayered rule of yours wins, whatever its specificity. No `!important`.

The end of each token's name is the CSS property it is for.

| Token | Use |
| --- | --- |
| `--as-page-background` `--as-raised-background-color` | Page and raised surface, as flat colours |
| `--as-text-color` `--as-text-color-muted` `--as-border-color` | Text, secondary text, borders |
| `--as-primary-text-color` `--as-tinted-background` `--as-tinted-border-color` | Primary colour as text on the page, as a pale background, and as the border of that |
| `--as-filled-text-color` | Text on `--as-filled-background` |

Each kind of surface has one background and one shadow:

| Kind | `background` | `box-shadow` |
| --- | --- | --- |
| Raised, such as a card | `--as-raised-background` | `--as-raised-shadow` |
| Small and raised, such as a soft button | `--as-raised-background` | `--as-control-shadow` |
| Small and in the primary colour, such as a button | `--as-filled-background` | `--as-filled-shadow` |
| Floating above the page, such as a menu | `--as-raised-background` | `--as-floating-shadow` |
| Carved in, such as a field | `--as-sunk-background` | `--as-sunk-shadow` |

```css
.panel {
  padding: calc(var(--as-space) * 1.5);
  border-radius: var(--as-radius);
  background: var(--as-raised-background);
  box-shadow: var(--as-raised-shadow);
}
```

Use `--as-primary-text-color`, not `--as-primary`, for coloured text: it stays readable in both modes. For other colours, give both values: `light-dark(#fff4e0, #33260f)`.

## Before you finish

- Every class you used is listed here or defined in the project's own CSS.
- Every control has a `<label>` or an `aria-label`.
- The page works in light and dark mode, and at 380px wide without sideways scrolling.
