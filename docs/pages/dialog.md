# Dialog

`<dialog>` is a modal window. A button opens it with `command` and `commandfor`, without a script.

## Modal

A form with `method="dialog"` closes it. `closedby="any"` also lets people click outside.

```html demo
<button command="show-modal" commandfor="confirm">Delete project</button>

<dialog id="confirm" closedby="any" aria-labelledby="confirm-title">
  <header><h3 id="confirm-title">Delete this project?</h3></header>
  <p>Its files are removed for everyone. This can't be undone.</p>
  <form method="dialog" class="row">
    <button class="danger">Delete project</button>
    <button class="soft">Keep it</button>
  </form>
</dialog>
```

`--dialog` sets the width, `32rem` by default.

## Drawer

`.drawer` slides in from the side. Menus inside it are vertical.

```html demo
<button class="soft" command="show-modal" commandfor="mailbox">Open menu</button>

<dialog id="mailbox" class="drawer" closedby="any" aria-label="Menu">
  <nav>
    <ul>
      <li><a href="#" aria-current="page">Inbox</a></li>
      <li><a href="#">Archive</a></li>
      <li><a href="#">Settings</a></li>
    </ul>
  </nav>
  <form method="dialog"><button class="soft">Close</button></form>
</dialog>
```

## Older browsers

Where `command` is missing, open the dialog yourself:

```html
<button onclick="document.getElementById(confirm_dialog.showModal()#39;confirmconfirm_dialog.showModal()#39;).showModal()">Delete project</button>
```
