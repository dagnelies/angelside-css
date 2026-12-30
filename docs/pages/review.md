# Review

A `<figure>` with a `<blockquote>` is a review. No class is needed.

## Basic

```html demo
<figure>
  <blockquote>We stopped asking who paid for what.</blockquote>
  <figcaption><strong>Ines Aalto</strong> <small>Studio manager</small></figcaption>
</figure>
```

## With picture and stars

Put an [avatar](avatar.html) first in the caption. In [columns](layout.html), the authors line up along the bottom.

```html demo
<div class="cols-1-2-2">
  <figure>
    <span class="stars" role="img" aria-label="5 out of 5 stars"></span>
    <blockquote>Set up during lunch, used by everyone the same afternoon.</blockquote>
    <figcaption><span class="avatar">TR</span> <strong>Tomás Reyes</strong> <small>Founder, Alto</small></figcaption>
  </figure>
  <figure>
    <span class="stars" style="--as-stars: 4" role="img" aria-label="4 out of 5 stars"></span>
    <blockquote>Clear and quick. I would like more export formats, but the CSV has everything our accountant needs.</blockquote>
    <figcaption><span class="avatar info">YM</span> <strong>Yuki Mori</strong> <small>Finance lead</small></figcaption>
  </figure>
</div>
```

## Stars

`--as-stars` takes any number from 0 to 5. Say the rating in `aria-label`.

```html demo
<p><span class="stars" style="--as-stars: 4.6" role="img" aria-label="4.6 out of 5 stars"></span> 4.6 from 212 reviews</p>
```
