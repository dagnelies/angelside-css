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

The page has a repeating pattern of gentle waves. It fades with `--as-depth`. For a plain page, set your own background:

```css
body { background: var(--as-paper); }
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
