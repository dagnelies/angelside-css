# Accordion

`<details>` opens and closes by itself.

## Single

```html demo
<details>
  <summary>What does shipping cost?</summary>
  <p>Nothing above € 50. Below that, € 4.90.</p>
</details>
```

## Group

Neighbours join together. Give them the same `name` to keep only one open.

```html demo
<details name="faq" open>
  <summary>Can I return an item?</summary>
  <p>Yes, within 30 days.</p>
</details>
<details name="faq">
  <summary>Do you repair things?</summary>
  <p>Yes, for as long as we can find the parts.</p>
</details>
<details name="faq">
  <summary>Where are you based?</summary>
  <p>In Ghent, next to the canal.</p>
</details>
```
