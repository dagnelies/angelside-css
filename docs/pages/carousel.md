# Carousel

`.carousel` puts its children in a row that you swipe or scroll. Each one snaps into place.

## Slides

```html demo
<div class="carousel" role="region" aria-label="Customer stories">
  <article><h3>Studio Nord</h3><p>Closed the books in a day instead of a week.</p></article>
  <article><h3>Atelier Vos</h3><p>Found two subscriptions nobody used.</p></article>
  <article><h3>Maison Klein</h3><p>Stopped collecting receipts in a shoebox.</p></article>
</div>
```

## Several at once

`--as-slide` sets the width of a slide. On narrower screens, a slide is never wider than the carousel.

```html demo
<div class="carousel" style="--as-slide: 14rem" role="region" aria-label="Desks">
  <article><h4>Ash</h4><p>€ 640</p></article>
  <article><h4>Oak</h4><p>€ 720</p></article>
  <article><h4>Walnut</h4><p>€ 890</p></article>
  <article><h4>Cherry</h4><p>€ 810</p></article>
  <article><h4>Beech</h4><p>€ 590</p></article>
</div>
```

Images work too, directly or in a `<ul>`.

## Arrows and dots

The browser makes them from CSS. Where it can't yet, the carousel still scrolls and shows a scrollbar instead.

Screen readers hear "Previous" and "Next" for the arrows. For a page in another language, translate them:

```css
.carousel::scroll-button(left) { content: "‹" / "Précédent"; }
.carousel::scroll-button(right) { content: "›" / "Suivant"; }
```

It never moves by itself. Slides that change on their own are hard to read and easy to miss.
