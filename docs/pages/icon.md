# Icon

`.icon` puts an emoji or an inline `<svg>` on a small tile. It takes the usual [colour classes](colors.html).

## Feature list

```html demo
<div class="cols-1-2-2">
  <article>
    <span class="icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>
    </span>
    <h3>Fast</h3>
    <p>Ready before you are.</p>
  </article>
  <article>
    <span class="icon success" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6zM9 12l2 2 4-4"/></svg>
    </span>
    <h3>Safe</h3>
    <p>Your data stays yours.</p>
  </article>
</div>
```

SVG icons drawn with `currentColor` follow the tile's colour. `--as-size` sets the size, `3rem` by default.
