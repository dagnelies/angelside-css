# Input group

`.input-group` turns an input and what belongs to it into one field: an icon, a unit or a button.

## Units

Use `<span>` elements, since a `<label>` can't hold a `<div>`.

```html demo
<div class="cols-1-2">
  <label>Price
    <span class="input-group"><span>€</span><input type="number" value="49"><span>per month</span></span>
  </label>
  <label>Address
    <span class="input-group"><span>https://</span><input type="text" placeholder="example.com"></span>
  </label>
</div>
```

## Icon

```html demo
<div class="input-group">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4"/></svg>
  <input type="search" placeholder="Search orders" aria-label="Search orders">
</div>
```

## Button

```html demo
<label>Invite link
  <span class="input-group"><input type="text" value="https://example.com/join/4f2a" readonly><button type="button" class="soft">Copy</button></span>
</label>
```

To put a button next to a field instead of inside it, use a [group](button.html).

## Validation

It works as on any [form](form.html) field.

```html demo
<label>Discount
  <span class="input-group"><input type="number" value="140" aria-invalid="true"><span>%</span></span>
  <small>Enter a number up to 100.</small>
</label>
```
