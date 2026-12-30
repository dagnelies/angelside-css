# Navbar

A page `<header>` whose links fold into a menu on small screens. No class and no script are needed.

## Usage

Add `popover` and an id to the `<nav>`, and put a button for it right before. From `48rem` up, the links are in a row and the button is hidden.

```html
<body>
  <header>
    <a href="/">Acme</a>
    <button class="ghost" popovertarget="main-menu">Menu</button>
    <nav popover id="main-menu" aria-label="Main">
      <ul>
        <li><a href="/" aria-current="page">Home</a></li>
        <li><a href="/pricing">Pricing</a></li>
        <li><a href="/about">About</a></li>
      </ul>
    </nav>
    <a class="button" href="/signup">Sign up</a>
  </header>
</body>
```

On a wide screen:

<iframe src="demos/navbar.html" title="Navbar on a wide screen" style="width: 100%; height: 9rem; border: 1px solid var(--as-border-color); border-radius: var(--as-radius)"></iframe>

On a phone:

<iframe src="demos/navbar.html" title="Navbar on a phone" style="width: 22rem; height: 20rem; border: 1px solid var(--as-border-color); border-radius: var(--as-radius)"></iframe>

## Submenus

A [dropdown menu](menu.html) works inside, in both sizes:

```html
<li>
  <button class="ghost" popovertarget="products">Products</button>
  <menu popover id="products">
    <li><a href="/desks">Desks</a></li>
    <li><a href="/chairs">Chairs</a></li>
  </menu>
</li>
```

For two or three short links, leave out the button and `popover`. They fit on a phone as they are.
