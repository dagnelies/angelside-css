# Surfaces

Angelside has two materials. Raised things can be picked up or pressed. Carved things hold content. Components choose for you, and two classes give you the same surfaces directly.

## Raised and sunk

```html demo
<div class="cols-1-2">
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
body { background: var(--as-raised-background-color); }
```

A picture works too. This site shows a sky, under a veil of `--as-page-background` that keeps the text readable:

```css
body {
  background:
    linear-gradient(color-mix(in oklab, var(--as-page-background) 50%, transparent) 0 0),
    url("sky.webp") center / cover fixed;
}
```

## In your own CSS

Each kind of surface has one background and one shadow:

| Kind | `background` | `box-shadow` |
| --- | --- | --- |
| Raised, such as a card | `--as-raised-background` | `--as-raised-shadow` |
| Small and raised, such as a soft button | `--as-raised-background` | `--as-control-shadow` |
| Small and in the primary colour, such as a button | `--as-filled-background` | `--as-filled-shadow` |
| Floating above the page, such as a menu | `--as-raised-background` | `--as-floating-shadow` |
| Carved in, such as a field | `--as-sunk-background` | `--as-sunk-shadow` |

Text on `--as-filled-background` takes `--as-filled-text-color`.

```css
.panel {
  background: var(--as-raised-background);
  box-shadow: var(--as-raised-shadow);
}

.slot {
  background: var(--as-sunk-background);
  box-shadow: var(--as-sunk-shadow);
}
```

