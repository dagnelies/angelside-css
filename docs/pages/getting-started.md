# Getting started

Angelside is one stylesheet, {{size}} gzipped. There is no JavaScript and no build step.

## Install

In a copy of the repository, run `npm install` and `npm run build`. Then copy `dist/angelside.min.css` into your project and link it:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="angelside.min.css">
  </head>
  <body>
    <header>
      <a href="/">Acme</a>
      <nav>
        <ul>
          <li><a href="/" aria-current="page">Home</a></li>
          <li><a href="/about">About</a></li>
        </ul>
      </nav>
    </header>
    <main>
      <h1>Hello</h1>
      <button>Press me</button>
    </main>
  </body>
</html>
```

That page is complete: a sticky header, centred content and dark mode are already in place.

## Import only some components

Every component is a separate file in `src/components`. Import `core.css` first, then what you need:

```css
@import "angelside-css/core.css";
@import "angelside-css/components/button.css";
@import "angelside-css/components/form.css";
```

These paths are for a bundler, which finds the package and flattens the imports. Without one, copy `src/` into your project and import the files by relative path, such as `./src/core.css`. Components depend on the core and not on each other. The one exception is the [navbar](navbar.html), which is made of `nav.css`, `menu.css` and `button.css`.

| Part | Contains |
| --- | --- |
| `core.css` | Tokens, typography, surfaces, page layout |
| `components/*.css` | One file per component, named as in the sidebar |

Some pages cover several components, each with a file of its own:

| Page | Files |
| --- | --- |
| [Button](button.html) | `button.css`, `group.css` |
| [Form](form.html) | `form.css`, `checkbox.css` (also radio and switch), `range.css`, `one-time-code.css` |
| [Progress](progress.html) | `progress.css` (also meter), `ring.css`, `skeleton.css`, `spinner.css` |
| [Review](review.html) | `review.css`, `stars.css` |

## Use it with a coding agent

The folder `skills/angelside-css` holds a skill that teaches coding agents the elements, classes and tokens. Copy it into the skills folder of your project. For Claude Code, that is `.claude/skills/`:

```shell
cp -r angelside-css/skills/angelside-css your-project/.claude/skills/
```

## How it is organised

- **Elements first.** `<button>`, `<article>`, `<dialog>` and friends need no class.
- **Attributes next.** State comes from HTML and ARIA: `disabled`, `aria-current`, `aria-busy`.
- **Classes last.** They cover [variants](button.html), [colours](colors.html) and the things HTML has no element for, such as a [note](note.html) or a [switch](form.html).

## Override anything

All rules live in cascade layers, so your own unlayered CSS always wins, whatever its specificity:

```css
button { text-transform: uppercase; }
```

## Browser support

Angelside targets current versions of Chrome, Edge, Safari and Firefox. It relies on `light-dark()`, `color-mix()`, relative colours, `:has()` and nesting.

Six newer features degrade gracefully:

| Feature | Without it |
| --- | --- |
| Anchor positioning | [Menus](menu.html) open centred on the screen |
| `command` attribute | [Dialogs](dialog.html) need one line of script to open |
| `::details-content` | [Accordions](details.html) open without animating |
| `appearance: base-select` | [Selects](select.html) open the browser's own list |
| `::scroll-button`, `::scroll-marker` | [Carousels](carousel.html) have a scrollbar instead of arrows and dots |
| Scroll-driven animations | [Reveals](reveal.html) are visible from the start |
