# Extending Angelside

The code base is meant to stay small. This is how it fits together.

## Project structure

```text
src/
  angelside.css       imports everything
  core.css            imports the four core files
  core/               tokens, base, surface, layout
  components/         one file per component
docs/                 pages in Markdown, template, styles
demos/                complete example pages
build.mjs             writes dist/ and site/
```

## Add a component

Create `src/components/rating.css`:

```css
@layer angelside.components {
  .rating {
    padding: calc(var(--as-space) * 0.5);
    border-radius: var(--as-radius);
    color: var(--as-on-primary);
    background: var(--as-fill);
    box-shadow: var(--as-raise-1);
  }
}
```

Then import it in `src/angelside.css`, document it in `docs/pages/rating.md`, and add `rating` to the `NAV` list in `build.mjs`, with an icon in `docs/icons.mjs`. Code blocks marked `html demo` show the result above the source.

## House rules

- Style the element, and its state through attributes such as `disabled` or `aria-busy`. When HTML has no element for it, add a class. Never style a `role`.
- Never write a fixed colour or shadow. Use the [tokens](customize.html), so that dark mode, `--as-depth` and colour classes keep working.
- Express every gap as `calc(var(--as-space) * n)`.
- Depend on the core only, never on another component.
- Wrap element selectors in `:where()` when other components need to restyle them.

## Commands

```shell
npm install
npm run build   # write dist/ and site/
npm run dev     # the same, again on every change
```

Open `site/index.html` directly in a browser. No server is needed.
