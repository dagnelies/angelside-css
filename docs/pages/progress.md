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

## Spinner

`aria-busy="true"` adds a spinner to any element.

```html demo
<p aria-busy="true">Loading orders</p>
<button aria-busy="true">Saving</button>
```
