# Table

Tables need no class.

## Basic

Wrap a table in `<figure>` and it scrolls sideways on narrow screens instead of breaking the page.

```html demo
<figure>
  <table>
    <thead>
      <tr><th>Invoice</th><th>Customer</th><th>Status</th><th>Amount</th></tr>
    </thead>
    <tbody>
      <tr><td>1042</td><td>Studio Nord</td><td><span class="badge success">Paid</span></td><td>€ 1,200</td></tr>
      <tr><td>1041</td><td>Atelier Vos</td><td><span class="badge warning">Due</span></td><td>€ 860</td></tr>
      <tr aria-selected="true"><td>1040</td><td>Maison Klein</td><td><span class="badge danger">Overdue</span></td><td>€ 2,415</td></tr>
    </tbody>
    <tfoot>
      <tr><td colspan="3">Total</td><td>€ 4,475</td></tr>
    </tfoot>
  </table>
  <figcaption>Invoices for March</figcaption>
</figure>
```

`aria-selected="true"` highlights a row.

## Striped

```html demo
<table class="striped">
  <tbody>
    <tr><th>Width</th><td>120 cm</td></tr>
    <tr><th>Height</th><td>74 cm</td></tr>
    <tr><th>Depth</th><td>60 cm</td></tr>
    <tr><th>Weight</th><td>18 kg</td></tr>
  </tbody>
</table>
```

## Sorting

Put a button or link in the `<th>`, and set `aria-sort` to `ascending`, `descending` or `none`. The arrow follows. Sorting the rows is up to your server or script.

```html demo
<table>
  <thead>
    <tr><th aria-sort="ascending"><button>Customer</button></th><th aria-sort="none"><button>Orders</button></th></tr>
  </thead>
  <tbody>
    <tr><td>Atelier Vos</td><td>12</td></tr>
    <tr><td>Studio Nord</td><td>31</td></tr>
  </tbody>
</table>
```

## Sticky header

Limit the height of the `<figure>`, and the header stays in view while the rows scroll.

```html demo
<figure style="max-height: 12rem">
  <table>
    <thead><tr><th>Day</th><th>Visits</th></tr></thead>
    <tbody>
      <tr><td>Monday</td><td>1,204</td></tr>
      <tr><td>Tuesday</td><td>1,380</td></tr>
      <tr><td>Wednesday</td><td>1,311</td></tr>
      <tr><td>Thursday</td><td>1,502</td></tr>
      <tr><td>Friday</td><td>1,097</td></tr>
      <tr><td>Saturday</td><td>640</td></tr>
    </tbody>
  </table>
</figure>
```
