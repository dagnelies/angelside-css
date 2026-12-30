# Customize

A handful of custom properties control the whole look. The rest is computed from them with `color-mix()` and `calc()`.

## Playground

Try the main ones here. They apply to this page as you move them.

{{playground}}

## The knobs

Set them on `:root`, after or before Angelside is loaded.

| Property | Default | Controls |
| --- | --- | --- |
| `--as-primary` | `#087cbc` | Buttons, links, selection, and the faint tint in every neutral |
| `--as-success` `--as-warning` `--as-danger` `--as-info` | | The [colour classes](colors.html) |
| `--as-depth` | `0.8` | Strength of all shadows and gradients. `0` is flat, `2` is dramatic |
| `--as-radius` | `0.65rem` | Corners. Cards are a bit rounder, small controls a bit tighter |
| `--as-space` | `0.9rem` | Padding, gaps and margins |
| `--as-width` | `72rem` | Maximum width of page content |
| `--as-font` `--as-font-heading` `--as-font-mono` | System fonts | Typefaces |

```css
:root {
  --as-primary: #b4552d;
  --as-radius: 0.3rem;
  --as-depth: 0.6;
}
```

Text on the primary colour turns black or white by itself, depending on how light that colour is.

## Theme one part of the page

Set knobs in a `style` attribute and everything inside is recomputed:

```html demo
<article style="--as-primary: #a8327a; --as-radius: 1.4rem; --as-depth: 1.6">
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
.brand { --as-primary: #a8327a; }
```

## Derived tokens

Use these in your own CSS to stay in tune with the theme.

| Token | Use |
| --- | --- |
| `--as-paper` `--as-surface` `--as-surface-lit` `--as-well` | Page, raised surface, its lit top, carved surface |
| `--as-face` | Gradient of a raised surface, for `background` |
| `--as-ink` `--as-ink-muted` `--as-line` | Text, secondary text, borders |
| `--as-primary-ink` `--as-primary-soft` `--as-primary-line` | Primary colour as text, as a pale background, as a border |
| `--as-fill` `--as-on-primary` | Primary gradient, and text on top of it |
| `--as-raise-1` `--as-raise-2` `--as-raise-3` `--as-sink` | Shadows for `box-shadow` |
