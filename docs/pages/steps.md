# Steps

`.steps` on an `<ol>` numbers its items and joins them with a line. It explains how something works, or shows how far along someone is.

## How it works

On phones, the steps stand below each other.

```html demo
<ol class="steps">
  <li><h3>Connect</h3><p>Link the cards you already have.</p></li>
  <li><h3>Set budgets</h3><p>One for each team or project.</p></li>
  <li><h3>Relax</h3><p>Receipts file themselves.</p></li>
</ol>
```

## Progress

Mark the current step with `aria-current="step"`, such as in a checkout. Those before it are ticked off by themselves.

```html demo
<ol class="steps">
  <li><a href="#">Basket</a></li>
  <li><a href="#">Address</a></li>
  <li aria-current="step">Payment</li>
  <li>Review</li>
</ol>
```

Link the finished steps if people can go back. Keep the names short, as these steps stay side by side on phones.
