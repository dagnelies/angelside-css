# Contributing to Angelside

The code base is meant to stay small. This is how it fits together.

## Commands

```shell
npm install
npm run build   # write dist/ and site/
npm run dev     # the same, again on every change
```

Open `site/index.html` directly in a browser. No server is needed. Never edit `dist/` or `site/`, since both are generated.

## Project structure

```text
src/
  angelside.css       imports everything
  core.css            imports the four core files
  core/               tokens, base, surface, layout
  components/         one file per component
docs/                 pages in Markdown, blocks, template, styles
demos/                complete example pages, shown as templates
skills/               teaches coding agents to use the framework
build.mjs             writes dist/ and site/
```

## Add a component

Create `src/components/ribbon.css`:

```css
@layer angelside.components {
  .ribbon {
    padding: calc(var(--as-space) * 0.5);
    border-radius: var(--as-radius);
    color: var(--as-on-primary);
    background: var(--as-fill);
    box-shadow: var(--as-raise-1);
  }
}
```

Then:

1. Import it in `src/angelside.css`.
2. Document it in `docs/pages/ribbon.md`. Code blocks marked `html demo` show the result above the source.
3. Add `ribbon` to the `NAV` list in `build.mjs`, an icon to `docs/icons.mjs`, and an example to `docs/components.html`.
4. Mention it in `skills/angelside-css/SKILL.md`.
5. Run `npm run build` and look at the result in a browser.

## House rules

[AGENTS.md](AGENTS.md) has the full CSS rules, the known pitfalls and what to check in the browser. They apply to people as much as to coding agents. In short:

- Style the element, and its state through attributes. Add a class when HTML has no element for it. Never style a `role`.
- Never write a fixed colour, shadow or gap. Use the `--as-*` tokens.
- Depend on the core only, never on another component.
