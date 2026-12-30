# Note

Messages use the role that describes them, plus a [colour class](colors.html).

## Kinds

```html demo
<p role="note">Drafts are saved automatically.</p>
<p role="note" class="info"><strong>New.</strong> You can now export to CSV.</p>
<p role="note" class="success"><strong>Payment received.</strong> Thank you.</p>
<p role="note" class="warning"><strong>Your card expires soon.</strong> Update it before June.</p>
<p role="note" class="danger"><strong>Upload failed.</strong> The file is larger than 20 MB.</p>
```

The icon follows the colour class. Without one, it is the same as for `info`.

## Which role

| Role | When |
| --- | --- |
| `note` | It is part of the page from the start |
| `status` | It appears later and can wait, such as "Saved" |
| `alert` | It appears later and is urgent, such as an error |

Screen readers announce `status` and `alert` when their content changes.
