# Timeline

`.timeline` on an `<ol>` lists what happened, and when.

## Usage

A [colour class](colors.html) on an entry colours its bead.

```html demo
<ol class="timeline">
  <li class="success">
    <time datetime="2026-03-14T16:20">Today, 16:20</time>
    <strong>Delivered</strong>
    <p>Left with the neighbours at number 12.</p>
  </li>
  <li>
    <time datetime="2026-03-14T08:05">Today, 8:05</time>
    <strong>Out for delivery</strong>
  </li>
  <li class="neutral">
    <time datetime="2026-03-12">12 March</time>
    <strong>Order received</strong>
  </li>
</ol>
```
