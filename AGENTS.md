# Angelside CSS

Featherlight simplicity: a small, classless-first CSS framework. One idea drives the look: a single light from above, so things are either raised (buttons, cards) or carved in (inputs, code). Priorities, in order: little markup for users, a small code base, beauty.

## Commands

```shell
npm install
npm run build   # writes dist/ (framework) and site/ (docs + demos)
npm run dev     # rebuilds on change
```

Open `site/index.html` directly; no server is needed. Never edit `dist/` or `site/`: both are generated.

## Layout

- `src/core/`: `tokens.css` (public properties, colour classes, derived tokens), `base.css` (reset, typography), `surface.css`, `layout.css`
- `src/components/`: one file per component, imported by `src/angelside.css`
- `docs/pages/*.md`: docs, one page per component. `docs/assets/` holds styles and scripts for the docs site only
- `docs/home.html`, `components.html` (every component at a glance), `templates.html`, `blocks.md`: the other pages of the site, also in `MAIN` in `build.mjs`
- `docs/compare.html`: the page behind the slider on the home page, shown with and without the stylesheet
- `demos/*.html`: complete example pages, shown on the Templates page. The Markdown one is `README.md`, converted by the build
- `skills/angelside-css/SKILL.md`: written by hand, for agents that build pages with the framework
- `build.mjs`: the whole build, including the docs navigation (`NAV`)

## CSS rules

- No JavaScript in the framework. The docs site may use some.
- Style the native element first, and its state through attributes (`disabled`, `aria-current`, `aria-busy`). When HTML has no element for it, add a class.
- Never select on `role`: it is there for accessibility, not styling. Demos and docs use it only where screen readers need it.
- Use tokens for colours and shadows, and `calc(var(--as-space) * n)` for gaps. Multiply effects by `--as-depth`; at `0` the design must be flat.
- Every custom property starts with `--as-`, private ones included, so that none clash with the user's own.
- Name derived tokens after what they are for, ending in the CSS property: `--as-raised-shadow`, `--as-border-color`. The look is `raised`, `floating`, `sunk`, `filled` (primary colour) or `tinted` (pale primary colour).
- New public properties are a last resort. Derive with `color-mix()`, `calc()` or relative colours instead.
- Components depend on the core, never on each other: each must work with only `core.css` loaded. Only `navbar.css` builds on others: nav, menu and button.
- Put rules in the existing layers: `angelside.tokens`, `angelside.base`, `angelside.components`, `angelside.utilities`.
- Wrap element selectors in `:where()` when other components restyle them.
- Comments say why, not what.

## Pitfalls

- A custom property resolves `var()` where it is declared. Tokens derived from `--as-primary` or `--as-depth` are therefore declared again on the selector lists in `tokens.css`. Add new derived tokens there, not on `:root` alone. The `[style*="--as-primary:"]` selectors need their colon, or any inline style that mentions a token derives again and loses the exceptions of `.warning`.
- `:where()` has zero specificity, so within one layer it loses to a plain element selector such as `h3`, whatever the order.
- Resetting margins on children breaks `<dialog>` and `[popover]`, which use `margin: auto` to centre. Exclude them, as `.cols-*` and `.row` do.
- Vendor pseudo-elements (`::-webkit-*`, `::-moz-*`) can't share a selector list.

## Adding or changing a component

1. Edit `src/components/<name>.css`. If it is new, import it in `src/angelside.css`.
2. Update `docs/pages/<name>.md`. If it is new, add its slug to `NAV` in `build.mjs`, an icon to `docs/icons.mjs`, and an example to the card of its category in `docs/components.html`, in the order of `NAV`, under a `<!-- component: slug -->` comment, which the build uses to check that none is missing. The links to the docs in the card's footer come from `NAV`.
3. Update `skills/angelside-css/SKILL.md`, which teaches agents to use the framework, if classes, attributes or public properties changed.
4. Run `npm run build`.

In the docs, a code block marked `html demo` is rendered above its source. Its ids share the page with heading ids, and the build fails on duplicates. In `docs/blocks.md`, `html block` also folds the source away, and `html frame 12rem` renders it in an iframe of that height, for what only works directly in `<body>`. Blocks use the framework's classes only. Docs use British spelling and short, plain sentences.

## Checking

There is no automated test suite. Look at the affected docs page and the demos in a browser:

- light and dark mode, and about 380px wide without sideways scrolling
- `--as-depth` at 0 and 2, and a light primary colour such as `#ffd43b` (the playground on the Customize page sets these)
- keyboard focus, and text contrast of about 4.5:1, including on gradients

So far Edge has been tested, and Firefox briefly. Safari has not.
