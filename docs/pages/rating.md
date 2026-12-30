# Rating

`.rating` holds one radio button per star. It is an ordinary form field, so it works with the keyboard and is sent with the form.

## Usage

```html demo
<fieldset class="rating">
  <legend>How was your stay?</legend>
  <input type="radio" name="stay" value="1" aria-label="1 star">
  <input type="radio" name="stay" value="2" aria-label="2 stars">
  <input type="radio" name="stay" value="3" aria-label="3 stars" checked>
  <input type="radio" name="stay" value="4" aria-label="4 stars">
  <input type="radio" name="stay" value="5" aria-label="5 stars">
</fieldset>
```

Any number of stars works. Leave out `checked` to start empty, and add `required` to the radio buttons to ask for an answer.

To show a rating that can't be changed, use [`.stars`](review.html).
