# Customize

A handful of custom properties control the whole look. The rest is computed from them with `color-mix()` and `calc()`.

## Playground

Try the main ones here. They apply to this page as you move them.

{{playground}}

## The knobs

Set them on `:root`, after or before Angelside is loaded.

| Property | Default | Controls |
| --- | --- | --- |
| `--primary` | `#087cbc` | Buttons, links, selection, and the faint tint in every neutral |
| `--success` `--warning` `--danger` `--info` | | The [colour classes](colors.html) |
| `--depth` | `0.8` | Strength of all shadows and gradients. `0` is flat, `2` is dramatic |
| `--radius` | `0.65rem` | Corners. Cards are a bit rounder, small controls a bit tighter |
| `--space` | `0.9rem` | Padding, gaps and margins |
| `--width` | `72rem` | Maximum width of page content |
| `--font` `--font-heading` `--font-mono` | System fonts | Typefaces |

```css
:root {
  --primary: #b4552d;
  --radius: 0.3rem;
  --depth: 0.6;
}
```

Text on the primary colour turns black or white by itself, depending on how light that colour is.

## Theme one part of the page

Set knobs in a `style` attribute and everything inside is recomputed:

```html demo
<article style="--primary: #a8327a; --radius: 1.4rem; --depth: 1.6">
  <h3>A different mood</h3>
  <p>Only this card changes. <a href="#">Links</a> follow too.</p>
  <button>Continue</button>
</article>
```

To do it from a stylesheet, add an empty `data-theme` attribute so that the derived colours are recomputed at that element:

```html
<section class="brand" data-theme>…</section>
```

```css
.brand { --primary: #a8327a; }
```

## Derived tokens

Use these in your own CSS to stay in tune with the theme.

| Token | Use |
| --- | --- |
| `--paper` `--surface` `--surface-lit` `--well` | Page, raised surface, its lit top, carved surface |
| `--ink` `--ink-muted` `--line` | Text, secondary text, borders |
| `--primary-ink` `--primary-soft` `--primary-line` | Primary colour as text, as a pale background, as a border |
| `--fill` `--on-primary` | Primary gradient, and text on top of it |
| `--raise-1` `--raise-2` `--raise-3` `--sink` | Shadows for `box-shadow` |
