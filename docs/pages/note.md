# Note

`.note` sets a message apart. Add a [colour class](colors.html) to say what kind it is.

## Kinds

```html demo
<p class="note">Drafts are saved automatically.</p>
<p class="note info"><strong>New.</strong> You can now export to CSV.</p>
<p class="note success"><strong>Payment received.</strong> Thank you.</p>
<p class="note warning"><strong>Your card expires soon.</strong> Update it before June.</p>
<p class="note danger"><strong>Upload failed.</strong> The file is larger than 20 MB.</p>
```

The icon follows the colour class. Without one, it is the same as for `info`.

## Messages that appear later

A note that is part of the page from the start needs nothing more. If a script adds or changes it, a `role` makes screen readers announce it. The look stays the same.

| Role | When |
| --- | --- |
| `status` | It can wait, such as "Saved" |
| `alert` | It is urgent, such as an error |
