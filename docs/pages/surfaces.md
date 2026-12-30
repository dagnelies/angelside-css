# Surfaces

Angelside has two materials. Raised things can be picked up or pressed. Carved things hold content. Components choose for you, and two classes give you the same surfaces directly.

## Raised and sunk

```html demo
<div class="cols-1-2-2">
  <div class="raised">Raised</div>
  <div class="sunk">Sunk</div>
</div>
```

They nest well:

```html demo
<div class="raised">
  <p>Total for March</p>
  <div class="sunk"><strong>€ 4,208.50</strong></div>
</div>
```

## Page background

The page is plain, with a slight tint of the primary colour. To change it, set your own background:

```css
body { background: var(--as-surface); }
```

A picture works too. This site shows a sky, under a veil of `--as-paper` that keeps the text readable:

```css
body {
  background:
    linear-gradient(color-mix(in oklab, var(--as-paper) 50%, transparent) 0 0),
    url("sky.webp") center / cover fixed;
}
```

## In your own CSS

```css
.panel {
  background: linear-gradient(var(--as-surface-lit), var(--as-surface));
  box-shadow: var(--as-raise-2);
}

.slot {
  background: var(--as-well);
  box-shadow: var(--as-sink);
}
```

`--as-raise-1` suits small controls, `--as-raise-2` cards, and `--as-raise-3` things that float above the page.
