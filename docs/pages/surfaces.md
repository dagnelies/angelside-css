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

The page has a repeating pattern of gentle waves. It fades with `--depth`. For a plain page, set your own background:

```css
body { background: var(--paper); }
```

## In your own CSS

```css
.panel {
  background: linear-gradient(var(--surface-lit), var(--surface));
  box-shadow: var(--raise-2);
}

.slot {
  background: var(--well);
  box-shadow: var(--sink);
}
```

`--raise-1` suits small controls, `--raise-2` cards, and `--raise-3` things that float above the page.
