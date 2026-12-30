# Progress

Native elements for tasks and measurements, and a spinner for everything else.

## Progress

Without a `value`, the bar shows that something is happening.

```html demo
<label>Uploading <progress value="64" max="100"></progress></label>
<label>Preparing <progress></progress></label>
```

## Meter

`<meter>` shows a level. Its colour follows from `low`, `high` and `optimum`.

```html demo
<label>Memory <meter max="100" low="60" high="85" optimum="20" value="35"></meter></label>
<label>Disk <meter max="100" low="60" high="85" optimum="20" value="72"></meter></label>
<label>CPU <meter max="100" low="60" high="85" optimum="20" value="94"></meter></label>
```

## Ring

`.ring` shows a percentage as a circle. It can't be a `<progress>`, so set the value twice: `--as-value` for the look, and ARIA attributes for screen readers. `--as-size` sets the size, `5rem` by default.

```html demo
<div class="row">
  <div class="ring" style="--as-value: 72" role="progressbar" aria-valuenow="72" aria-label="Storage used">72%</div>
  <div class="ring success" style="--as-value: 100; --as-size: 3.5rem" role="progressbar" aria-valuenow="100" aria-label="Profile complete">100%</div>
</div>
```

## Skeleton

`.skeleton` keeps the place of content that is still loading. Put in text of a likely length, since it only sets the size. `inert` hides it from screen readers.

```html demo
<article inert>
  <h3 class="skeleton">A title of this length</h3>
  <p class="skeleton">And a paragraph that takes up about two lines on most screens, so that nothing jumps once the real text arrives in its place.</p>
  <button class="skeleton">Continue</button>
</article>
```

## Spinner

`aria-busy="true"` adds a spinner to any element.

```html demo
<p aria-busy="true">Loading orders</p>
<button aria-busy="true">Saving</button>
```
