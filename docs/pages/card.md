# Card

`<article>` is a card.

## Basic

```html demo
<article>
  <h3>Weekly report</h3>
  <p>Visits rose for the third week in a row.</p>
  <button>Open report</button>
</article>
```

## Header and footer

```html demo
<article>
  <header>
    <h3>Team plan</h3>
    <span class="badge">Current</span>
  </header>
  <p>Up to ten people, with shared projects.</p>
  <footer>
    <button class="ghost">Compare</button>
    <button>Upgrade</button>
  </footer>
</article>
```

An image placed first in the card runs to its edges.

## Featured

`.featured` makes one card stand out among its neighbours, such as the plan you recommend.

```html demo
<div class="cols-1-2-2">
  <article>
    <h3>Solo</h3>
    <p>For one person.</p>
    <footer><button class="soft">Choose Solo</button></footer>
  </article>
  <article class="featured">
    <h3>Team</h3>
    <p>For up to ten people.</p>
    <footer><button>Choose Team</button></footer>
  </article>
</div>
```

## Pricing

A list with `.checks` and a `.featured` card make a pricing table.

```html demo
<div class="cols-1-2-2">
  <article>
    <h3>Solo</h3>
    <h2>€ 9 <small>a month</small></h2>
    <ul class="checks"><li>One budget</li><li>Two cards</li></ul>
    <footer><button class="soft">Choose Solo</button></footer>
  </article>
  <article class="featured">
    <h3>Team</h3>
    <h2>€ 29 <small>a month</small></h2>
    <ul class="checks"><li>Unlimited budgets</li><li>Cards for everyone</li></ul>
    <footer><button>Choose Team</button></footer>
  </article>
</div>
```

## Empty state

`.sunk` and `.hero` together say that there is nothing here yet, and what to do about it.

```html demo
<div class="sunk hero">
  <h3>No invoices yet</h3>
  <p>They appear here once you send the first one.</p>
  <div class="row"><button>New invoice</button></div>
</div>
```

## Card links

`.card` turns other elements into cards. Links lift on hover. In [columns](layout.html), cards share the same height.

```html demo
<div class="cols-1-2-2">
  <a href="#" class="card">
    <h3>Guides</h3>
    <p class="muted">Step by step.</p>
  </a>
  <a href="#" class="card">
    <h3>Reference</h3>
    <p class="muted">Every detail.</p>
  </a>
</div>
```
