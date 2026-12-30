# Toast

`.toasts` is a corner of the screen for brief messages. Everything you put in it slides in, stays for six seconds and leaves.

## Usage

Put one empty container on the page. Showing a message means adding an element to it, which takes a line of script. A `<template>` keeps the markup in your HTML.

```html demo
<button onclick="toasts.append(saved.content.cloneNode(true))">Save</button>

<template id="saved">
  <p class="success"><strong>Saved.</strong> Your changes are live.</p>
</template>

<div class="toasts" id="toasts" role="status"></div>
```

`role="status"` on the container makes screen readers announce new messages. The [colour classes](colors.html) set the edge.

The time stops while the pointer or the keyboard focus is on a message. `--as-duration` changes it, on one message or on the container.

## With a button

Add `.stay` to keep a message until it is closed. Do this for errors, and for anything people need to act on.

```html demo
<button class="soft" onclick="toasts.append(failed.content.cloneNode(true))">Upload</button>

<template id="failed">
  <div class="danger stay">
    <p><strong>Upload failed.</strong> The file is too large.</p>
    <button class="ghost small" onclick="this.parentElement.remove()">Close</button>
  </div>
</template>
```

For messages that belong to the page itself, use a [note](note.html).
