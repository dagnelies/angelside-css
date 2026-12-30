# Tooltip

`data-tooltip` shows a short hint on hover and keyboard focus.

## Usage

```html demo
<div class="row">
  <button data-tooltip="Copies the link to your clipboard">Share</button>
  <button class="soft" data-tooltip="Last saved at 14:02">Save</button>
</div>
```

Use it on things that can receive focus, such as buttons and links. Touch screens have no hover, so don't put anything essential in a tooltip. For longer content, use a [popover](menu.html).
