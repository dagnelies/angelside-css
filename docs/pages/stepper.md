# Stepper

`.stepper` on an `<ol>` shows how far along someone is, such as in a checkout.

## Usage

Mark the current step with `aria-current="step"`. Those before it are ticked off by themselves.

```html demo
<ol class="stepper">
  <li><a href="#">Basket</a></li>
  <li><a href="#">Address</a></li>
  <li aria-current="step">Payment</li>
  <li>Review</li>
</ol>
```

Link the finished steps if people can go back. Keep the names short, as all steps stay side by side on phones.

To explain how something works, use [steps](steps.html) instead.
