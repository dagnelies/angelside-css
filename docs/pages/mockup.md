# Mockup

`.phone` and `.browser` frame a preview of your product. Put a screenshot inside, or real markup.

## Phone

```html demo
<div class="phone" inert>
  <h3>Good morning</h3>
  <article>
    <small>Left this month</small>
    <h2>€ 2,140</h2>
    <progress value="46" max="100"></progress>
  </article>
  <label><input type="checkbox" class="switch" checked> Daily summary</label>
  <button>Add receipt</button>
</div>
```

`--as-phone` sets the width, `17rem` by default.

## Browser

`data-url` fills the address bar.

```html demo
<div class="browser" data-url="tidepool.example/budgets" inert>
  <h3>Budgets</h3>
  <div class="cols-2">
    <article><small>Travel</small><h3>€ 2,140</h3></article>
    <article><small>Software</small><h3>€ 310</h3></article>
  </div>
</div>
```

## Screenshot

A single image, video or iframe fills the frame.

```html
<div class="phone"><img src="app.png" alt="The budget overview"></div>
<div class="browser" data-url="example.com"><img src="site.png" alt="The dashboard"></div>
```

Add `inert` when the markup inside is only a picture of your product. It can't be clicked or focused then, and screen readers skip it.
