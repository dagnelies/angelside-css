# Form

Put the control inside its `<label>`. That is all the structure a field needs.

## Fields

Add help text with `<small>`.

```html demo
<form>
  <label>Name <input type="text" placeholder="Ada Lovelace"></label>
  <label>Email <input type="email"> <small>We only write about your order.</small></label>
  <label>Country
    <select>
      <option>Belgium</option>
      <option>Germany</option>
      <option>Luxembourg</option>
    </select>
  </label>
  <label>Message <textarea></textarea></label>
</form>
```

## Horizontal

`.horizontal` puts the labels beside their fields, aligned towards them. Set it on the element that directly holds the labels: a `<form>`, a card or a `<fieldset>`. On phones, the labels move back above the fields.

```html demo
<form class="horizontal">
  <label>Name <input type="text" placeholder="Ada Lovelace"></label>
  <label>Email <input type="email"> <small>We only write about your order.</small></label>
  <label>Country
    <select>
      <option>Belgium</option>
      <option>Germany</option>
      <option>Luxembourg</option>
    </select>
  </label>
  <label>Message <textarea></textarea></label>
  <label><input type="checkbox"> Send me a copy</label>
  <div class="row"><button>Send</button> <button type="reset">Clear</button></div>
</form>
```

`--as-label` sets the width of the labels, `9rem` by default. Checkboxes and buttons line up with the fields.

## Side by side

```html demo
<div class="cols-2">
  <label>City <input type="text"></label>
  <label>Postcode <input type="text"></label>
</div>
```

## Checkbox, radio and switch

Add `.switch` to a checkbox to turn it into a switch.

```html demo
<div class="cols-1-3">
  <div>
    <label><input type="checkbox" checked> Newsletter</label>
    <label><input type="checkbox"> Product updates</label>
    <label><input type="checkbox" disabled> Unavailable</label>
  </div>
  <div>
    <label><input type="radio" name="plan" checked> Monthly</label>
    <label><input type="radio" name="plan"> Yearly</label>
  </div>
  <div>
    <label><input type="checkbox" class="switch" checked> Wi-Fi</label>
    <label><input type="checkbox" class="switch"> Bluetooth</label>
  </div>
</div>
```

## Range, colour and file

```html demo
<label>Volume <input type="range" value="60"></label>
<label>Colour <input type="color" value="#087cbc"></label>
<label>Attachment <input type="file"></label>
```

## One-time code

An input with `autocomplete="one-time-code"` shows a line under each digit. Phones offer the code from a text message. `--as-digits` sets the number of digits, `6` by default.

```html demo
<label>Code <input type="text" autocomplete="one-time-code" inputmode="numeric" maxlength="6" value="482"></label>
```

## Validation

Native validation shows up once someone has used the field. Set `aria-invalid` when your server decides. The `<small>` text of an invalid field turns red, so it can hold the error message.

```html demo
<label>Email <input type="email" value="ada@" aria-invalid="true"> <small>Enter a complete email address.</small></label>
<label>Username <input type="text" value="ada" aria-invalid="false"></label>
```

## Fieldset

```html demo
<fieldset>
  <legend>Delivery</legend>
  <label><input type="radio" name="delivery" checked> Standard <small>3 to 5 days</small></label>
  <label><input type="radio" name="delivery"> Express <small>Tomorrow</small></label>
</fieldset>
```
