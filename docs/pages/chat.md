# Chat

`.chat` on an `<ol>` shows a conversation. Each `<p>` is a bubble, and `.sent` marks your own messages.

## Usage

```html demo
<ol class="chat">
  <li>
    <span class="avatar info">GH</span>
    <p>Did the kiln reach temperature?</p>
    <small>Grace, 9:41</small>
  </li>
  <li class="sent">
    <p>Yes, just after eight.</p>
    <p>I'll open it tomorrow.</p>
    <small>Read 9:43</small>
  </li>
  <li>
    <span class="avatar info">GH</span>
    <p aria-busy="true">Typing</p>
  </li>
</ol>
```

The picture and the small print are optional.
