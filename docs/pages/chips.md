# Chips

`.chips` shows checkboxes or radio buttons as pills, for filters and short choices.

## Several choices

```html demo
<fieldset class="chips">
  <legend>Toppings</legend>
  <label><input type="checkbox" checked> Basil</label>
  <label><input type="checkbox"> Olives</label>
  <label><input type="checkbox" checked> Capers</label>
  <label><input type="checkbox" disabled> Truffle</label>
</fieldset>
```

## One choice

Use radio buttons with the same `name`.

```html demo
<fieldset class="chips">
  <legend>Size</legend>
  <label><input type="radio" name="size"> S</label>
  <label><input type="radio" name="size" checked> M</label>
  <label><input type="radio" name="size"> L</label>
</fieldset>
```

For two to four options that belong tightly together, a [segmented control](tabs.html) is an alternative. For a label that can't be clicked, use a [badge](badge.html).
