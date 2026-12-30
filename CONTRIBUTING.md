# Contributing to Angelside

The code base is meant to stay small. [AGENTS.md](AGENTS.md) explains how it fits together: the commands, the folders, the CSS rules, the known pitfalls and what to check in the browser. It applies to people as much as to coding agents.

## Example: a new component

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

Then follow the steps under "Adding or changing a component" in [AGENTS.md](AGENTS.md).
