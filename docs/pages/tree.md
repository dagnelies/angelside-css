# Tree

`.tree` on a `<ul>` shows nested files or categories. Branches are `<details>` elements, so they open and close by themselves.

## Usage

```html demo
<ul class="tree">
  <li>
    <details open>
      <summary>📁 src</summary>
      <ul>
        <li>
          <details>
            <summary>📁 components</summary>
            <ul>
              <li>📄 <a href="#">button.css</a></li>
              <li>📄 <a href="#">card.css</a></li>
            </ul>
          </details>
        </li>
        <li>📄 <a href="#" aria-current="page">core.css</a></li>
      </ul>
    </details>
  </li>
  <li>📄 <a href="#">README.md</a></li>
</ul>
```

Mark the open item with `aria-current`. Leaves can be links or plain text.

The emojis are optional.

The <kbd>Tab</kbd> key moves through the branches and links. The arrow keys of a desktop file tree would need a script.
