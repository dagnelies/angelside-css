# Select

`<select>` is styled, and so is its list where the browser allows it. No class is needed.

## Basic

```html demo
<label>Country
  <select>
    <option>Belgium</option>
    <option>Germany</option>
    <option>Luxembourg</option>
    <option disabled>Atlantis</option>
  </select>
</label>
```

## Groups

```html demo
<label>Meeting room
  <select>
    <optgroup label="Ground floor">
      <option>Aspen</option>
      <option>Birch</option>
    </optgroup>
    <optgroup label="First floor">
      <option>Cedar</option>
    </optgroup>
  </select>
</label>
```

## Icons and descriptions

Options can hold more than text. Start with a `<button>` that contains `<selectedcontent>`, so that the closed field shows the icon too. Descriptions in `<small>` appear only in the list.

```html demo
<label>Plan
  <select>
    <button><selectedcontent></selectedcontent></button>
    <option value="solo"><span aria-hidden="true">🌱</span> <span>Solo <small>For one person</small></span></option>
    <option value="team"><span aria-hidden="true">🌿</span> <span>Team <small>Up to ten people</small></span></option>
    <option value="company"><span aria-hidden="true">🌳</span> <span>Company <small>No limits</small></span></option>
  </select>
</label>
```

## Older browsers

The styled list relies on `appearance: base-select`. Browsers without it open their own list and show the options as plain text, so make sure they still read well.
