# Angelside CSS

**Featherlight simplicity.** A small, classless-first CSS framework. Buttons and cards are raised, fields and code are carved in. No JavaScript.

Run `npm install` and `npm run build` once to create `dist/`, then link the stylesheet:

```html
<link rel="stylesheet" href="dist/angelside.min.css">
```

```html
<article>
  <header><h3>Invite a teammate</h3></header>
  <label>Email <input type="email" required></label>
  <footer><button type="reset">Cancel</button> <button>Send invite</button></footer>
</article>
```

Theme it with a few properties:

```css
:root { --as-primary: #b4552d; --as-radius: 0.3rem; --as-depth: 0.6; }
```

Import only what you need:

```css
@import "angelside-css/core.css";
@import "angelside-css/components/button.css";
```

## Coding agents

`skills/angelside-css/SKILL.md` teaches an agent the framework. Copy the `skills/angelside-css` folder into your project's skills folder, such as `.claude/skills/` for Claude Code.

## Development

```shell
npm install
npm run build   # dist/ (framework) and site/ (docs and demos)
```

Then open `site/index.html`. See [CONTRIBUTING.md](CONTRIBUTING.md) for the project structure and how to add a component.

## Licence

[MIT](LICENSE)
