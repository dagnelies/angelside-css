# TODO

## Publish on npm

Before publishing:

- [x] Check that the name `angelside-css` is free on npm
- [x] Add `repository`, `homepage`, `bugs` and `keywords` to `package.json`
- [x] Decide on the first version (now `0.1.0`)
- [x] Run `npm pack --dry-run` and check that it lists `dist/`, `src/` and `skills/`
- [x] Install the packed file in an empty project, and test `@import "angelside-css"`, `angelside-css/min`, `angelside-css/core.css` and `angelside-css/components/button.css` with a bundler
- [x] Run `npm publish`
- [x] Consider a GitHub action that publishes on each release

Once it is published, replace the "Coming soon" messages:

- [x] `docs/home.html`: the last line of the page
- [x] `docs/pages/getting-started.md`: the npm section, and package paths under "Import only some components"
- [x] `README.md`: "Install" and the import example
- [x] `skills/angelside-css/SKILL.md`: "Setup", which tells agents not to install from npm
- [x] Mention a CDN link, as jsDelivr and unpkg serve npm packages

Automatic releases (see "Releasing" in `CONTRIBUTING.md`):

- [ ] Add `publish.yml` as a trusted publisher on npmjs.com, at most two days before the first release that uses it

## Browsers

- [ ] Test in Safari
- [ ] Test in Firefox thoroughly
