# Light and dark

Angelside follows the operating system by default. There is nothing to set up.

## Force a mode

Use `data-theme` on the page, or on any part of it:

```html
<html data-theme="dark">
```

```html demo
<div class="cols-1-2-2">
  <div data-theme="light" class="raised">
    <p>Always light.</p>
    <button>Save</button>
  </div>
  <div data-theme="dark" class="raised">
    <p>Always dark.</p>
    <button>Save</button>
  </div>
</div>
```

## A switcher without JavaScript

Radio buttons named `theme` with the values `light` and `dark` control the page, wherever you put them. The one in the header of this site works this way.

```html
<fieldset class="tabs">
  <label><input type="radio" name="theme" value="auto" checked> Auto</label>
  <label><input type="radio" name="theme" value="light"> Light</label>
  <label><input type="radio" name="theme" value="dark"> Dark</label>
</fieldset>
```

CSS can't remember the choice on the next page. If you need that, store it with two lines of script, or render `data-theme` on the server.

## Your own colours

Give both values to `light-dark()`:

```css
.promo { background: light-dark(#fff4e0, #33260f); }
```
