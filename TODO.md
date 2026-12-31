# TODO

## Publish on npm

Before publishing:

- [ ] Check that the name `angelside-css` is free on npm
- [ ] Add `repository`, `homepage`, `bugs` and `keywords` to `package.json`
- [ ] Decide on the first version (now `0.1.0`)
- [ ] Run `npm pack --dry-run` and check that it lists `dist/`, `src/` and `skills/`
- [ ] Install the packed file in an empty project, and test `@import "angelside-css"`, `angelside-css/min`, `angelside-css/core.css` and `angelside-css/components/button.css` with a bundler
- [ ] Run `npm publish`
- [ ] Consider a GitHub action that publishes on each release

Once it is published, replace the "Coming soon" messages:

- [ ] `docs/home.html`: the last line of the page
- [ ] `docs/pages/getting-started.md`: the npm section, and package paths under "Import only some components"
- [ ] `README.md`: "Install" and the import example
- [ ] `skills/angelside-css/SKILL.md`: "Setup", which tells agents not to install from npm
- [ ] Mention a CDN link, as jsDelivr and unpkg serve npm packages

## Browsers

- [ ] Test in Safari
- [ ] Test in Firefox thoroughly
