# Button

`<button>` works on its own. Use `.button` to give a link the same look.

## Variants

```html demo
<div class="row">
  <button>Primary</button>
  <button class="soft">Soft</button>
  <button class="ghost">Ghost</button>
  <a href="#" class="button">Link</a>
</div>
```

`type="reset"` is soft without a class, so forms get a sensible hierarchy.

## Sizes

```html demo
<div class="row">
  <button class="small">Small</button>
  <button>Normal</button>
  <button class="large">Large</button>
</div>
```

## Colours

```html demo
<div class="row">
  <button class="success">Approve</button>
  <button class="soft danger">Reject</button>
  <button class="ghost info">Details</button>
  <button class="neutral">Skip</button>
</div>
```

A `.neutral` button stays close to the page background, in light and dark mode.

## States

```html demo
<div class="row">
  <button disabled>Disabled</button>
  <button aria-busy="true">Saving</button>
  <button class="soft" aria-pressed="true">Pressed</button>
</div>
```

## Group

`.group` joins buttons, or a field and its button. To give the group a name for screen readers, also add `role="group"` and an `aria-label`.

```html demo
<div class="row">
  <div class="group">
    <button class="soft" aria-pressed="true">Left</button>
    <button class="soft">Centre</button>
    <button class="soft">Right</button>
  </div>
  <div class="group">
    <input type="search" placeholder="Search orders" aria-label="Search orders">
    <button>Search</button>
  </div>
</div>
```

## Split button

A group with a [menu](menu.html) for the less common actions. Keep the `<menu>` outside of the group.

```html demo
<div class="group">
  <button>Publish</button>
  <button popovertarget="publish-more" aria-label="More options">▾</button>
</div>
<menu popover id="publish-more">
  <li><button>Schedule</button></li>
  <li><button>Save as draft</button></li>
</menu>
```
