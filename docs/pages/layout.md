# Layout

Landmark elements lay out the page. Four classes cover most of the rest.

## Page shell

Direct children of `<body>` stretch across the window while their content stays centred at `--width`. No wrapper is needed.

```html
<body>
  <header>…</header>  <!-- sticky bar: first item left, the rest right -->
  <main>…</main>
  <footer>…</footer>
</body>
```

You can also use several `<section>` elements in place of `<main>` content to build full-width bands.

## Grid

`.grid` fits as many equal columns as it can. `--min` sets the smallest column width, `16rem` by default.

```html demo
<div class="grid" style="--min: 9rem">
  <div class="sunk">One</div>
  <div class="sunk">Two</div>
  <div class="sunk">Three</div>
</div>
```

## Row

`.row` places things side by side and wraps when it runs out of space.

```html demo
<div class="row">
  <button>Save</button>
  <button class="soft">Preview</button>
  <span class="muted">Saved a minute ago</span>
</div>
```

## Sidebar

`.sidebar` puts an `<aside>` before or after the content, depending on the order in the HTML. The aside sticks while scrolling, and stacks on small screens. `--aside` sets its width.

```html
<main class="sidebar" style="--aside: 14rem">
  <aside><nav>…</nav></aside>
  <div>…</div>
</main>
```

## Hero

`.hero` centres an introduction and enlarges its heading.

```html demo
<section class="hero">
  <h1>Grow something</h1>
  <p>Seeds, soil and quiet encouragement.</p>
  <div class="row"><button class="large">Start planting</button></div>
</section>
```
