# Contributing to Angelside

The code base is meant to stay small. [AGENTS.md](AGENTS.md) explains how it fits together: the commands, the folders, the CSS rules, the known pitfalls and what to check in the browser. It applies to people as much as to coding agents.

## Example: a new component

Create `src/components/ribbon.css`:

```css
@layer angelside.components {
  .ribbon {
    padding: calc(var(--as-space) * 0.5);
    border-radius: var(--as-radius);
    color: var(--as-filled-text-color);
    background: var(--as-filled-background);
    box-shadow: var(--as-filled-shadow);
  }
}
```

Then follow the steps under "Adding or changing a component" in [AGENTS.md](AGENTS.md).

## Releasing

Raise the version, which also commits and tags it, and push both:

```shell
npm version minor   # or patch, major
git push --follow-tags
```

Then create a GitHub release from that tag. [publish.yml](.github/workflows/publish.yml) publishes it to npm. A release marked as pre-release goes to the `next` tag on npm, and `latest` stays as it is.
