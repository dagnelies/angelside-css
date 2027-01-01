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
| `--as-depth` | `1` | Strength of all shadows and gradients. `0` is flat, `2` is dramatic |
| `--as-radius` | `0.75rem` | Corners. Cards are a bit rounder, small controls a bit tighter |
| `--as-space` | `0.75rem` | Padding, gaps and margins |
| `--as-width` | `72rem` | Maximum width of page content |
| `--as-font` `--as-font-heading` `--as-font-mono` | System fonts | Typefaces |

```css
:root {
  --as-primary: #b4552d;
  --as-radius: 0.3rem;
  --as-depth: 0.6;
}
```

On screens from `48rem` wide, `1rem` is 15px instead of 16px, so that pages stay compact. For larger text everywhere, set `html { font-size: 100%; }`.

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

Use these in your own CSS to stay in tune with the theme. [Surfaces](surfaces.html) shows which background and shadow belong together.

The end of each name is the CSS property it is for, such as `border-color`.

| Token | Use |
| --- | --- |
| `--as-page-background` `--as-raised-background-color` `--as-sunk-background` | Page, raised surface, carved surface, as flat colours |
| `--as-raised-background` | `--as-raised-background-color` with light on its top edge, for `background` |
| `--as-text-color` `--as-text-color-muted` `--as-border-color` | Text, secondary text, borders |
| `--as-primary-text-color` `--as-tinted-background` `--as-tinted-border-color` | Primary colour as text on the page, as a pale background, and as the border of that |
| `--as-filled-background` `--as-filled-text-color` | Things filled with the primary colour, and text on them |
| `--as-control-shadow` `--as-filled-shadow` `--as-raised-shadow` `--as-floating-shadow` `--as-sunk-shadow` | Small things, small things in the primary colour, cards, things that float above the page, carved things |
