# List

`.list` on a `<ul>` makes rows on one surface, for people, files or settings.

## Usage

Put the text in a `<div>`. What comes after it moves to the end of the row.

```html demo
<ul class="list">
  <li>
    <span class="avatar">AL</span>
    <div><strong>Ada Lovelace</strong> <small>Owner</small></div>
    <button class="soft small">Edit</button>
  </li>
  <li>
    <span class="avatar info">GH</span>
    <div><strong>Grace Hopper</strong> <small>Member since March</small></div>
    <button class="soft small">Edit</button>
  </li>
</ul>
```

## Links

When a link is the only thing in a row, the whole row is clickable. `aria-current` marks the open one.

```html demo
<ul class="list">
  <li><a href="#" aria-current="true"><div><strong>Kiln repair</strong> <small>The new coil arrives on Tuesday.</small></div> <small>9:41</small></a></li>
  <li><a href="#"><div><strong>Glaze order</strong> <small>Two buckets of celadon, please.</small></div> <span class="badge">3</span></a></li>
</ul>
```

## Settings

```html demo
<ul class="list">
  <li><label for="summary">Daily summary</label> <input type="checkbox" class="switch" id="summary" checked></li>
  <li><label for="mentions">Mentions</label> <input type="checkbox" class="switch" id="mentions"></li>
</ul>
```
