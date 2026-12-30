# Tabs

`.tabs` holds radio buttons, followed by one `<section>` for each. The browser keeps track of the selection.

## Panels

```html demo
<div class="tabs">
  <label><input type="radio" name="tabs" checked> Overview</label>
  <label><input type="radio" name="tabs"> Details</label>
  <label><input type="radio" name="tabs"> Reviews</label>
  <section>A folding desk made of ash.</section>
  <section>120 × 60 cm, 18 kg.</section>
  <section>Four stars from 212 people.</section>
</div>
```

Give each set its own `name`. Up to six panels are supported. Arrow keys move between tabs.

## Segmented control

Leave out the sections to get a compact choice for a form.

```html demo
<fieldset class="tabs">
  <label><input type="radio" name="view" checked> Day</label>
  <label><input type="radio" name="view"> Week</label>
  <label><input type="radio" name="view"> Month</label>
</fieldset>
```

<p class="note"><strong>Accessibility.</strong> Screen readers announce a group of radio buttons rather than tabs. If you need the full ARIA tab pattern, it requires JavaScript.</p>
