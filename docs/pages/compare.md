# Compare

`.compare` lays two versions of the same thing on top of each other, with a handle to wipe between them.

## Pictures

The first child is on the left of the handle, the second on the right. The range input moves the handle, and it works with a mouse, a finger and the arrow keys. On touch screens, swiping next to the handle scrolls the page as usual.

```html demo
<div class="compare">
  <img src="assets/backgrounds/day-sky-1080p.webp" alt="A blue sky with clouds">
  <img src="assets/backgrounds/night-sky-1080p.webp" alt="A night sky with a moon">
  <input type="range" aria-label="Compare day and night">
</div>
```

Use pictures of the same size. The second one is cropped to fit if they differ.

## Markup

Any two elements will do. Add `inert` when they are only there to be looked at, so that nobody clicks or tabs into the hidden part.

```html demo
<div class="compare">
  <div data-theme="light" style="padding: 2rem; text-align: center" inert>
    <h3>Good evening</h3>
    <p>Your train leaves from platform 4 at 18:20.</p>
    <button>Show ticket</button> <button class="soft">Later</button>
  </div>
  <div data-theme="dark" style="padding: 2rem; text-align: center" inert>
    <h3>Good evening</h3>
    <p>Your train leaves from platform 4 at 18:20.</p>
    <button>Show ticket</button> <button class="soft">Later</button>
  </div>
  <input type="range" aria-label="Compare light and dark">
</div>
```

## Where it starts

The handle starts in the middle. To start elsewhere, set the same number twice: `value` for the input, and `--as-cut` for browsers that need the script below.

```html
<div class="compare" style="--as-cut: 25%">
  …
  <input type="range" value="25" aria-label="Compare before and after">
</div>
```

## Browsers without scroll-driven animations

The handle follows the input through a scroll-driven animation, without any script. In browsers that can't do that yet, it stays where it started. This line makes it move there too, and changes nothing elsewhere:

```html
<input type="range" aria-label="Compare before and after"
  oninput="this.parentElement.style.setProperty('--as-cut', this.value + '%')">
```
