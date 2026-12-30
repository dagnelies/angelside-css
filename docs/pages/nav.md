# Navigation

The kind of list inside `<nav>` decides how it looks. Mark the current page with `aria-current="page"`.

## Menu

An unordered list is a horizontal menu.

```html demo
<nav aria-label="Shop">
  <ul>
    <li><a href="#" aria-current="page">Overview</a></li>
    <li><a href="#">Products</a></li>
    <li><a href="#">Orders</a></li>
  </ul>
</nav>
```

## Vertical menu

The same list turns vertical inside an `<aside>` or a [drawer](dialog.html).

```html demo
<aside style="max-width: 14rem">
  <nav aria-label="Settings">
    <ul>
      <li><a href="#" aria-current="page">Profile</a></li>
      <li><a href="#">Security</a></li>
      <li><a href="#">Billing</a></li>
    </ul>
  </nav>
</aside>
```

## Breadcrumb

An ordered list is a trail.

```html demo
<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="#">Home</a></li>
    <li><a href="#">Projects</a></li>
    <li aria-current="page">Angelside</li>
  </ol>
</nav>
```

## Pagination

```html demo
<nav class="pagination" aria-label="Pages">
  <ul>
    <li><a href="#">Previous</a></li>
    <li><a href="#">1</a></li>
    <li><a href="#" aria-current="page">2</a></li>
    <li><a href="#">3</a></li>
    <li><a href="#">Next</a></li>
  </ul>
</nav>
```
