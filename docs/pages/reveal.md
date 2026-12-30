# Reveal

`.reveal` makes an element appear as it scrolls into view. It is CSS alone.

## Directions

Scroll inside the box to see them. On a page, they follow the page's own scrolling.

```html demo
<div class="sunk" style="height: 16rem; overflow: auto" tabindex="0" role="region" aria-label="Reveal examples">
  <p style="margin-bottom: 14rem">Scroll down</p>
  <article class="reveal">Rises</article>
  <article class="reveal left">From the left</article>
  <article class="reveal right">From the right</article>
  <article class="reveal zoom">Grows</article>
</div>
```

The effect follows the scroll position, so it also plays backwards.

## On load

Things at the top of the page are in view from the start. Add `.now` to play the effect once when the page opens, and `--as-delay` to stagger it.

```html
<h1 class="reveal now">One budget for everyone</h1>
<p class="reveal now" style="--as-delay: 0.15s">Before anyone has to ask.</p>
```

## When it stays still

Visitors who prefer reduced motion see everything at once. So do browsers without scroll-driven animations, except for `.now`, which works everywhere.
