# Typography

Text elements are styled directly, with one consistent vertical rhythm.

## Headings

```html demo
<h1>Heading one</h1>
<h2>Heading two</h2>
<h3>Heading three</h3>
<h4>Heading four</h4>
```

The `<h1>` is lit from above in the primary colour, and plain when `--as-depth` is `0`. Elements inside it keep their own colour, so wrap an emoji in a `<span>`. For a plain title, set `-webkit-text-fill-color: currentColor`.

Add a subtitle with `<hgroup>`:

```html demo
<hgroup>
  <h2>Field notes</h2>
  <p>What we learned on the north slope</p>
</hgroup>
```

## Inline text

```html demo
<p>
  A <a href="#">link</a>, <strong>strong</strong> and <em>emphasised</em> text,
  <mark>a highlight</mark>, <code>inline code</code>, <small>small print</small>
  and a shortcut: <kbd>Ctrl</kbd> + <kbd>K</kbd>.
</p>
```

Use `.muted` for secondary text, and `.visually-hidden` for text meant only for screen readers.

## Quote

```html demo
<blockquote>
  <p>The shadow does half of the work.</p>
  <footer>A stone carver, probably</footer>
</blockquote>
```

## Lists

```html demo
<div class="cols-1-3">
  <ul>
    <li>Raised</li>
    <li>Carved</li>
  </ul>
  <ol>
    <li>Sketch</li>
    <li>Model</li>
  </ol>
  <dl>
    <dt>Feather</dt>
    <dd>Light, strong and shaped by air.</dd>
  </dl>
</div>
```

Add `.checks` to a list to tick off what is included:

```html demo
<ul class="checks">
  <li>Unlimited projects</li>
  <li>Cancel at any time</li>
</ul>
```

## Code block

```html demo
<pre><code>npm run build</code></pre>
```

## Divider

```html demo
<p>Above the groove.</p>
<hr>
<p>Below the groove.</p>
```

An `<hr>` can't hold text. For a divider with a label, use `.divider`:

```html demo
<button>Sign in</button>
<div class="divider">or</div>
<button class="soft">Create an account</button>
```
