# Blocks

Building blocks for common parts of a page. Open the code below a block, copy it and change the words. They use Angelside alone, without any extra CSS.

## Page

### Site header

Put it directly in `<body>`. On phones, the links fold into a menu.

```html frame 13rem
<header>
  <a href="#">Acme</a>
  <button class="ghost" popovertarget="main-menu">Menu</button>
  <nav popover id="main-menu" aria-label="Main">
    <ul>
      <li><a href="#" aria-current="page">Home</a></li>
      <li><a href="#">Products</a></li>
      <li><a href="#">Pricing</a></li>
      <li><a href="#">About</a></li>
    </ul>
  </nav>
  <a class="button" href="#">Sign up</a>
</header>
```

### Page heading

```html block
<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="#">Home</a></li>
    <li><a href="#">Projects</a></li>
    <li aria-current="page">Harbour office</li>
  </ol>
</nav>
<br>
<div class="row">
  <hgroup style="flex: auto">
    <h1>Harbour office</h1>
    <p>Started in March, due in October</p>
  </hgroup>
  <div class="row">
    <button class="soft">Share</button>
    <button>New task</button>
  </div>
</div>
```

### Site footer

Put it directly in `<body>`, too.

```html frame 24rem
<footer>
  <div class="cols-2-2-3">
    <div>
      <strong>Acme</strong>
      <p>Furniture that outlives its owners.</p>
    </div>
    <nav aria-label="Shop">
      <strong>Shop</strong>
      <p><a href="#">Desks</a><br><a href="#">Chairs</a><br><a href="#">Lamps</a></p>
    </nav>
    <nav aria-label="Company">
      <strong>Company</strong>
      <p><a href="#">About</a><br><a href="#">Jobs</a><br><a href="#">Contact</a></p>
    </nav>
  </div>
  <hr>
  <small>© Acme. <a href="#">Privacy</a> · <a href="#">Terms</a></small>
</footer>
```

## Introduction

### Centred hero

```html block
<section class="hero">
  <span class="badge">New: shared calendars</span>
  <h1>Plan the week in one sitting</h1>
  <p>Everyone's tasks, meetings and days off, side by side.</p>
  <div class="row">
    <a class="button large" href="#">Start free</a>
    <a class="button soft large" href="#">See how it works</a>
  </div>
</section>
```

### Hero with picture

```html block
<section class="split">
  <div>
    <h1>Know what is left</h1>
    <p>Every payment lands in the right budget by itself, so nobody has to ask.</p>
    <div class="row">
      <a class="button large" href="#">Start free</a>
      <a class="button ghost large" href="#">Watch the tour</a>
    </div>
  </div>
  <div class="browser" data-url="budgets.example" inert>
    <h3>Budgets</h3>
    <label>Travel <progress value="46" max="100"></progress></label>
    <label>Software <progress value="78" max="100"></progress></label>
    <label>Events <progress value="24" max="100"></progress></label>
  </div>
</section>
```

### Call to action

```html block
<section class="cta">
  <h2>Try it on your next project</h2>
  <p>Free for up to three people. No credit card needed.</p>
  <div class="row"><a class="button soft large" href="#">Create an account</a></div>
</section>
```

### Newsletter

```html block
<section class="split raised">
  <div>
    <h2>One letter a month</h2>
    <p>New pieces and workshop dates. Nothing else.</p>
  </div>
  <form>
    <label>Email
      <span class="input-group"><input type="email" placeholder="ada@example.com" required><button>Subscribe</button></span>
      <small>Unsubscribe with one click.</small>
    </label>
  </form>
</section>
```

## Presentation

### Features

```html block
<section>
  <h2>Made for small teams</h2>
  <div class="cols-1-3">
    <article>
      <span class="icon" aria-hidden="true">⚡</span>
      <h3>Quick to learn</h3>
      <p>Most people need one lunch break.</p>
    </article>
    <article>
      <span class="icon success" aria-hidden="true">🔒</span>
      <h3>Private</h3>
      <p>Your data stays in the region you choose.</p>
    </article>
    <article>
      <span class="icon warning" aria-hidden="true">📦</span>
      <h3>Easy to leave</h3>
      <p>Export everything, whenever you like.</p>
    </article>
  </div>
</section>
```

### Feature with details

```html block
<section class="split">
  <div class="phone" inert>
    <h3>Good morning</h3>
    <article>
      <small>Tasks today</small>
      <h2>3 of 8</h2>
      <progress value="3" max="8"></progress>
    </article>
    <p class="note success">Invoice sent.</p>
    <label><input type="checkbox" class="switch" checked> Daily summary</label>
  </div>
  <div>
    <h2>Your day on one screen</h2>
    <p>Open the app and see what matters, in the order it matters.</p>
    <ul class="checks">
      <li>Works without a connection</li>
      <li>Reminds you only once</li>
      <li>Quiet after six</li>
    </ul>
    <a class="button soft" href="#">Get the app</a>
  </div>
</section>
```

### Figures

```html block
<dl class="stats">
  <div><dt>Teams</dt><dd>4,200</dd></div>
  <div><dt>Tasks finished</dt><dd>1.8 M</dd></div>
  <div><dt>Average setup</dt><dd>9 min</dd></div>
</dl>
```

### How it works

```html block
<section>
  <h2>How it works</h2>
  <ol class="steps">
    <li><h3>Sketch</h3><p>Send us a drawing, however rough.</p></li>
    <li><h3>Build</h3><p>We make it in four to six weeks.</p></li>
    <li><h3>Enjoy</h3><p>We deliver it and carry it upstairs.</p></li>
  </ol>
</section>
```

### Pricing

```html block
<section>
  <h2>Pricing</h2>
  <div class="cols-1-3">
    <article>
      <header><h3>Solo</h3></header>
      <h2>Free</h2>
      <ul class="checks"><li>One project</li><li>1 GB of files</li></ul>
      <footer><button class="soft">Choose Solo</button></footer>
    </article>
    <article class="featured">
      <header><h3>Team</h3> <span class="badge">Popular</span></header>
      <h2>€ 6 <small>per person, monthly</small></h2>
      <ul class="checks"><li>Unlimited projects</li><li>100 GB of files</li><li>Shared calendars</li></ul>
      <footer><button>Choose Team</button></footer>
    </article>
    <article>
      <header><h3>Company</h3></header>
      <h2>€ 11 <small>per person, monthly</small></h2>
      <ul class="checks"><li>Everything in Team</li><li>Single sign-on</li></ul>
      <footer><button class="soft">Choose Company</button></footer>
    </article>
  </div>
</section>
```

### Reviews

```html block
<section>
  <h2>What customers say</h2>
  <div class="cols-1-2">
    <figure>
      <span class="stars" role="img" aria-label="5 out of 5 stars"></span>
      <blockquote>The desk arrived on time and fits to the millimetre.</blockquote>
      <figcaption><span class="avatar">IA</span> <strong>Ines Aalto</strong> <small>Studio manager</small></figcaption>
    </figure>
    <figure>
      <span class="stars" style="--as-stars: 4" role="img" aria-label="4 out of 5 stars"></span>
      <blockquote>Lovely work. I would have liked more kinds of wood to choose from.</blockquote>
      <figcaption><span class="avatar info">TR</span> <strong>Tomás Reyes</strong> <small>Architect</small></figcaption>
    </figure>
  </div>
</section>
```

### Team

```html block
<section>
  <h2>The people behind it</h2>
  <div class="cols-1-3">
    <article>
      <div class="row">
        <span class="avatar" style="--as-size: 3.5rem">MV</span>
        <div><strong>Mara Voss</strong><br><small>Founder</small></div>
      </div>
    </article>
    <article>
      <div class="row">
        <span class="avatar success" style="--as-size: 3.5rem">KJ</span>
        <div><strong>Kofi Jansen</strong><br><small>Workshop</small></div>
      </div>
    </article>
    <article>
      <div class="row">
        <span class="avatar info" style="--as-size: 3.5rem">YM</span>
        <div><strong>Yuki Mori</strong><br><small>Design</small></div>
      </div>
    </article>
  </div>
</section>
```

### Questions

```html block
<section>
  <h2>Questions</h2>
  <details name="questions" open>
    <summary>Can I return an item?</summary>
    <p>Yes, within 30 days. We collect it at your door.</p>
  </details>
  <details name="questions">
    <summary>Do you repair things?</summary>
    <p>Yes, for as long as we can find the parts.</p>
  </details>
  <details name="questions">
    <summary>Do you deliver abroad?</summary>
    <p>To most of Europe, in about two weeks.</p>
  </details>
</section>
```

### Articles

```html block
<section>
  <h2>From the journal</h2>
  <div class="cols-1-3">
    <a class="card" href="#">
      <span class="badge">Materials</span>
      <h3>Why ash bends</h3>
      <p class="muted">Steam, patience and long fibres.</p>
      <small>12 March · 4 min</small>
    </a>
    <a class="card" href="#">
      <span class="badge info">Workshop</span>
      <h3>A new roof</h3>
      <p class="muted">It took a summer, and three ladders.</p>
      <small>2 March · 6 min</small>
    </a>
    <a class="card" href="#">
      <span class="badge success">Care</span>
      <h3>Oil or wax?</h3>
      <p class="muted">The answer is in how you use the table.</p>
      <small>18 February · 3 min</small>
    </a>
  </div>
</section>
```

## Forms

### Sign in

```html block
<section class="split">
  <div>
    <h2>Welcome back</h2>
    <p>Since your last visit:</p>
    <ul class="checks"><li>Shared calendars</li><li>Faster search</li></ul>
  </div>
  <article>
    <form>
      <label>Email <input type="email" autocomplete="email" required></label>
      <label>Password <input type="password" autocomplete="current-password" required></label>
      <label><input type="checkbox"> Keep me signed in</label>
      <div class="row"><button>Sign in</button> <a href="#">Forgot your password?</a></div>
    </form>
    <div class="divider">or</div>
    <p>New here? <a href="#">Create an account</a></p>
  </article>
</section>
```

### Confirmation code

```html block
<article>
  <h3>Check your inbox</h3>
  <p>We sent a six-digit code to ada@example.com.</p>
  <form>
    <label>Code <input type="text" autocomplete="one-time-code" inputmode="numeric" maxlength="6" required></label>
    <div class="row"><button>Confirm</button> <button type="button" class="ghost">Send it again</button></div>
  </form>
</article>
```

### Contact

```html block
<section class="split">
  <div>
    <h2>Talk to us</h2>
    <p>We answer within one working day.</p>
    <address>
      Quay 14, Antwerp<br>
      <a href="mailto:hello@example.com">hello@example.com</a>
    </address>
  </div>
  <form>
    <label>Name <input type="text" autocomplete="name" required></label>
    <label>Email <input type="email" autocomplete="email" required></label>
    <label>Message <textarea required></textarea></label>
    <button>Send message</button>
  </form>
</section>
```

### Profile

```html block
<form>
  <article>
    <header><h3>Profile</h3></header>
    <div class="cols-1-2">
      <label>First name <input type="text" value="Ada" autocomplete="given-name"></label>
      <label>Last name <input type="text" value="Lovelace" autocomplete="family-name"></label>
    </div>
    <label>Web address
      <span class="input-group"><span>example.com/</span><input type="text" value="ada"></span>
    </label>
    <label>About you <textarea></textarea> <small>A sentence or two is enough.</small></label>
    <footer><button type="reset">Undo changes</button> <button>Save profile</button></footer>
  </article>
</form>
```

## Shop

### Products

```html block
<section>
  <h2>New this spring</h2>
  <div class="cols-1-3">
    <article>
      <span class="icon" style="--as-size: 5rem" aria-hidden="true">🪑</span>
      <h3>Folding chair</h3>
      <p><span class="stars" style="--as-stars: 4.5" role="img" aria-label="4.5 out of 5 stars"></span></p>
      <footer><strong>€ 120</strong> <button class="small">Add to basket</button></footer>
    </article>
    <article>
      <span class="icon" style="--as-size: 5rem" aria-hidden="true">🛋️</span>
      <h3>Reading sofa</h3>
      <p><span class="stars" role="img" aria-label="5 out of 5 stars"></span></p>
      <footer><strong>€ 980</strong> <button class="small">Add to basket</button></footer>
    </article>
    <article>
      <span class="icon" style="--as-size: 5rem" aria-hidden="true">🛏️</span>
      <h3>Guest bed</h3>
      <p><span class="stars" style="--as-stars: 4" role="img" aria-label="4 out of 5 stars"></span></p>
      <footer><strong>€ 640</strong> <button class="small">Add to basket</button></footer>
    </article>
  </div>
</section>
```

### Order summary

```html block
<article>
  <header><h3>Your basket</h3> <span class="badge">3 items</span></header>
  <table>
    <tbody>
      <tr><td>Folding chair, 2</td><td>€ 240</td></tr>
      <tr><td>Reading lamp</td><td>€ 85</td></tr>
      <tr><td>Delivery</td><td>Free</td></tr>
    </tbody>
    <tfoot><tr><td>Total</td><td>€ 325</td></tr></tfoot>
  </table>
  <footer><button class="soft">Keep shopping</button> <button>Check out</button></footer>
</article>
```

## Application

### Key figures

```html block
<div class="cols-1-3">
  <article><small>Revenue this month</small><h2>€ 8,420</h2><span class="badge success">12% up</span></article>
  <article><small>Open orders</small><h2>23</h2><span class="badge warning">4 due today</span></article>
  <article><small>Storage</small><h2>78%</h2><progress value="78" max="100" aria-label="Storage used"></progress></article>
</div>
```

### Table with toolbar

```html block
<div class="row">
  <input type="search" placeholder="Search invoices" aria-label="Search invoices">
  <select aria-label="Status"><option>Any status</option><option>Paid</option><option>Due</option></select>
  <button>New invoice</button>
</div>
<figure>
  <table>
    <thead><tr><th>Invoice</th><th>Customer</th><th>Status</th><th>Amount</th></tr></thead>
    <tbody>
      <tr><td><a href="#">1042</a></td><td>Studio Nord</td><td><span class="badge success">Paid</span></td><td>€ 1,200</td></tr>
      <tr><td><a href="#">1041</a></td><td>Atelier Vos</td><td><span class="badge warning">Due</span></td><td>€ 860</td></tr>
      <tr><td><a href="#">1040</a></td><td>Maison Klein</td><td><span class="badge danger">Overdue</span></td><td>€ 2,415</td></tr>
    </tbody>
  </table>
</figure>
<nav class="pagination" aria-label="Pages">
  <ul>
    <li><a href="#" aria-current="page">1</a></li>
    <li><a href="#">2</a></li>
    <li><a href="#">3</a></li>
    <li><a href="#">Next</a></li>
  </ul>
</nav>
```

### Members

```html block
<article>
  <header><h3>Members</h3> <button class="small">Invite</button></header>
  <ul class="list">
    <li>
      <span class="avatar">AL</span>
      <div><strong>Ada Lovelace</strong> <small>ada@example.com</small></div>
      <span class="badge">Owner</span>
    </li>
    <li>
      <span class="avatar info">GH</span>
      <div><strong>Grace Hopper</strong> <small>grace@example.com</small></div>
      <button class="soft small">Edit</button>
    </li>
  </ul>
</article>
```

### Activity

```html block
<article>
  <header><h3>Activity</h3></header>
  <ol class="timeline">
    <li class="success"><time>Today, 16:20</time> <strong>Grace approved the budget</strong></li>
    <li><time>Today, 9:05</time> <strong>Ada added two files</strong> <p>Floor plan and lighting.</p></li>
    <li class="neutral"><time>Monday</time> <strong>Project created</strong></li>
  </ol>
</article>
```

### Notification settings

```html block
<article>
  <header><h3>Notifications</h3></header>
  <ul class="list">
    <li>
      <label for="notify-summary">Daily summary <small>Every morning at eight</small></label>
      <input type="checkbox" class="switch" id="notify-summary" checked>
    </li>
    <li>
      <label for="notify-mentions">Mentions <small>When someone writes your name</small></label>
      <input type="checkbox" class="switch" id="notify-mentions">
    </li>
  </ul>
</article>
```

### Danger zone

```html block
<article class="danger">
  <h3>Delete this project</h3>
  <p>Its files are removed for everyone. This can't be undone.</p>
  <button command="show-modal" commandfor="delete-project">Delete project</button>
</article>
<dialog id="delete-project" closedby="any" aria-labelledby="delete-project-title">
  <header><h3 id="delete-project-title">Delete this project?</h3></header>
  <p>Type its name to confirm.</p>
  <form method="dialog">
    <label>Project name <input type="text" autocomplete="off"></label>
    <div class="row"><button class="danger">Delete project</button> <button class="soft">Keep it</button></div>
  </form>
</dialog>
```

## Messages

### Empty state

```html block
<section class="hero sunk">
  <h2>No projects yet</h2>
  <p>A project holds the files, tasks and people of one piece of work.</p>
  <div class="row"><button>Create a project</button> <button class="ghost">Import one</button></div>
</section>
```

### Page not found

```html block
<section class="hero">
  <h1>Nothing here</h1>
  <p>The page has moved, or it never existed.</p>
  <div class="row"><a class="button" href="#">Go to the home page</a> <a class="button soft" href="#">Contact us</a></div>
</section>
```

### Cookie notice

```html block
<section class="raised">
  <h3>May we count your visit?</h3>
  <p>It tells us which pages are useful. The site works either way.</p>
  <div class="row"><button>Allow</button> <button class="soft">Decline</button> <a href="#">Read more</a></div>
</section>
```

### Comments

```html block
<section>
  <h3>2 comments</h3>
  <article>
    <div class="row"><span class="avatar">IA</span> <strong>Ines Aalto</strong> <small>Yesterday</small></div>
    <p>Does the oil darken over time?</p>
  </article>
  <article>
    <div class="row"><span class="avatar success">KJ</span> <strong>Kofi Jansen</strong> <small>Today</small></div>
    <p>A little, in the first year. After that it stays as it is.</p>
  </article>
  <form>
    <label>Your comment <textarea required></textarea></label>
    <button>Post comment</button>
  </form>
</section>
```
