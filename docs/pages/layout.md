# Layout

Landmark elements lay out the page. A few classes cover most of the rest.

## Page shell

Direct children of `<body>` stretch across the window while their content stays centred at `--as-width`. No wrapper is needed.

```html
<body>
  <header>…</header>  <!-- sticky bar: first item left, the rest right -->
  <main>…</main>
  <footer>…</footer>
</body>
```

You can also use several `<section>` elements in place of `<main>` content to build full-width bands.

## Columns

`.cols-1-2-3` makes one column on small screens, two on medium and three on large ones.

```html demo
<div class="cols-1-2-3">
  <div class="sunk">One column on small screens</div>
  <div class="sunk">Two columns on medium screens</div>
  <div class="sunk">Three columns on large screens</div>
</div>
```

The three numbers stand for:

| Number | Screen |
| --- | --- |
| First | Small, such as phones |
| Second | Medium, from `48rem` |
| Third | Large, from `64rem` |

The last number carries on to larger screens, so you can leave out repeats:

| Short | Same as |
| --- | --- |
| `.cols-2` | `.cols-2-2-2` |
| `.cols-3` | `.cols-3-3-3` |
| `.cols-1-2` | `.cols-1-2-2` |
| `.cols-1-3` | `.cols-1-3-3` |
| `.cols-2-3` | `.cols-2-3-3` |

`.cols-1-1-2`, `.cols-1-1-3`, `.cols-1-2-3` and `.cols-2-2-3` have no short form. Three columns is the most, and the number can only grow with the screen.

## Automatic columns

`.cols-auto` makes each column as wide as its content, shares out the space that is left, and wraps when the columns no longer fit.

```html demo
<div class="cols-auto">
  <label>Street <input type="text"></label>
  <label>Postcode <input type="text"></label>
  <label>City <input type="text"></label>
</div>
```

It suits short content, such as fields or figures. A long paragraph wants a whole row for itself, so use numbered columns for text.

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

`.with-sidebar` puts an `<aside>` before or after the content, depending on the order in the HTML. The aside sticks while scrolling, and stacks on small screens. `--as-aside` sets its width.

```html
<main class="with-sidebar" style="--as-aside: 14rem">
  <aside><nav>…</nav></aside>
  <div>…</div>
</main>
```

## Split

`.split` puts two things side by side, such as text and a picture. They stack on small screens. Swap them in the HTML to change sides.

```html demo
<div class="split">
  <div>
    <h3>See where it went</h3>
    <p>Every payment lands in a budget by itself.</p>
    <button class="soft">Learn more</button>
  </div>
  <div class="browser" data-url="tidepool.example" inert>
    <label>Travel <progress value="46" max="100"></progress></label>
    <label>Software <progress value="78" max="100"></progress></label>
  </div>
</div>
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
