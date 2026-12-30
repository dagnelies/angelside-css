# Menu and popover

The `popover` attribute makes any element float. The button that opens it names it in `popovertarget`.

## Dropdown menu

```html demo
<button class="soft" popovertarget="actions">Actions</button>

<menu popover id="actions">
  <li><button>Rename <kbd>F2</kbd></button></li>
  <li><button>Duplicate</button></li>
  <li><a href="#">Open in new tab</a></li>
  <li><hr></li>
  <li><button class="danger">Delete</button></li>
</menu>
```

It opens below its button, or above when there is no room. Clicking outside or pressing <kbd>Esc</kbd> closes it.

## Popover

```html demo
<button class="ghost" popovertarget="billing-info">What is this?</button>

<div popover id="billing-info">
  <strong>Billing period</strong>
  <p>Runs from the first to the last day of the month.</p>
</div>
```
