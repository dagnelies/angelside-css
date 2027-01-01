# <img src="docs/assets/logo.svg" alt="" width="36" height="36" align="center"> Angelside CSS

**Featherlight simplicity.** A small, classless-first CSS framework. Buttons and cards are raised, fields and code are carved in. No JavaScript.

[Documentation and demos](https://dagnelies.github.io/angelside-css/)

- **Small footprint:** about 12 kB gzipped for everything, without dependencies
- **Small CSS:** a source short enough to read
- **Modular imports:** one file per component
- **By AI, for AI:** built with coding agents, and comes with a skill for them
- **Mobile first:** one column on phones, more when there is room
- **Light and dark:** both built in
- **Easy to override:** everything sits in cascade layers

## Install

Download [angelside.min.css](https://dagnelies.github.io/angelside-css/dist/angelside.min.css) and link it:

```html
<link rel="stylesheet" href="angelside.min.css">
```

Or link it from a CDN:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/angelside-css@0.1/dist/angelside.min.css">
```

Or install it from npm, and import it in your CSS if you use a bundler:

```shell
npm install angelside-css
```

```css
@import "angelside-css";
```

## Use

Write plain HTML:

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
