# Colours

Five classes change the primary colour for an element and everything in it. They work the same on every component.

## Colour classes

```html demo
<div class="row">
  <button>Default</button>
  <button class="success">Success</button>
  <button class="warning">Warning</button>
  <button class="danger">Danger</button>
  <button class="info">Info</button>
  <button class="neutral">Neutral</button>
</div>
```

## On any component

```html demo
<p role="note" class="warning"><strong>Storage is almost full.</strong> Remove old backups.</p>
<div class="row">
  <span class="badge success">Paid</span>
  <span class="badge danger">Overdue</span>
  <button class="soft danger">Delete</button>
</div>
```

## On a group

```html demo
<article class="danger">
  <h3>Close account</h3>
  <p>This removes all projects. <a href="#">Export them first</a>.</p>
  <button>Close account</button>
</article>
```

## Add your own

A colour class only sets `--primary`. Add `data-theme` where you use it, so that the derived shades are recomputed:

```css
.plum { --primary: #8b3a8f; }
```

```html
<button class="plum" data-theme>Plum</button>
```
