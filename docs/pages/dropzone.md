# Dropzone

`.dropzone` on the `<label>` of a file input makes a large area to click or drop files on.

## Usage

```html demo
<label class="dropzone">
  <strong>or drop your receipts here</strong>
  <small>PDF or image, up to 20 MB each</small>
  <input type="file" multiple>
</label>
```

The browser shows the chosen files next to its button, in the visitor's language. Listing them one by one, with previews or upload progress, takes a script.

`accept` limits what the file picker offers, but browsers may ignore it for dropped files. Always check them on the server.
