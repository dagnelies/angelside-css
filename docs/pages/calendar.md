# Calendar

`.calendar` on a `<table>` shows a month, with a row per week.

## A month

Mark today with `aria-current="date"`. Days with something to open are links, and a [colour class](colors.html) on the cell colours them. A `colspan` skips the days before the first.

```html demo
<table class="calendar">
  <caption>April 2026</caption>
  <thead><tr><th abbr="Monday">Mo</th><th abbr="Tuesday">Tu</th><th abbr="Wednesday">We</th><th abbr="Thursday">Th</th><th abbr="Friday">Fr</th><th abbr="Saturday">Sa</th><th abbr="Sunday">Su</th></tr></thead>
  <tbody>
    <tr><td colspan="2"></td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
    <tr><td>6</td><td>7</td><td>8</td><td aria-current="date">9</td><td>10</td><td>11</td><td>12</td></tr>
    <tr><td>13</td><td><a href="#">14</a></td><td>15</td><td>16</td><td class="success"><a href="#">17</a></td><td>18</td><td>19</td></tr>
    <tr><td>20</td><td>21</td><td>22</td><td class="danger"><a href="#">23</a></td><td>24</td><td>25</td><td>26</td></tr>
    <tr><td>27</td><td>28</td><td>29</td><td>30</td></tr>
  </tbody>
</table>
```

The full weekday in `abbr` is for screen readers. HTML is happy without `</td>` and `</tr>`, if you write the table by hand.

## Pick a day

Put a radio button in a label in each cell, all with the same `name`. The choice is then sent with the form, without a script. Use checkboxes for several days. `disabled` takes a day out.

In a [card](card.html), the calendar drops its own frame and fills the width. Changing the month is up to you, with links or a script.

```html demo
<article style="max-width: 22rem">
  <header>
    <button class="ghost small" aria-label="Previous month">←</button>
    <h3 id="pick-month">April 2026</h3>
    <button class="ghost small" aria-label="Next month">→</button>
  </header>
  <table class="calendar" aria-labelledby="pick-month">
    <thead><tr><th abbr="Monday">Mo</th><th abbr="Tuesday">Tu</th><th abbr="Wednesday">We</th><th abbr="Thursday">Th</th><th abbr="Friday">Fr</th><th abbr="Saturday">Sa</th><th abbr="Sunday">Su</th></tr></thead>
    <tbody>
      <tr><td colspan="2"></td><td><label><input type="radio" name="day" value="2026-04-01" disabled>1</label></td><td><label><input type="radio" name="day" value="2026-04-02" disabled>2</label></td><td><label><input type="radio" name="day" value="2026-04-03" disabled>3</label></td><td><label><input type="radio" name="day" value="2026-04-04" disabled>4</label></td><td><label><input type="radio" name="day" value="2026-04-05" disabled>5</label></td></tr>
      <tr><td><label><input type="radio" name="day" value="2026-04-06" disabled>6</label></td><td><label><input type="radio" name="day" value="2026-04-07" disabled>7</label></td><td><label><input type="radio" name="day" value="2026-04-08" disabled>8</label></td><td aria-current="date"><label><input type="radio" name="day" value="2026-04-09">9</label></td><td><label><input type="radio" name="day" value="2026-04-10">10</label></td><td><label><input type="radio" name="day" value="2026-04-11">11</label></td><td><label><input type="radio" name="day" value="2026-04-12">12</label></td></tr>
      <tr><td><label><input type="radio" name="day" value="2026-04-13">13</label></td><td><label><input type="radio" name="day" value="2026-04-14">14</label></td><td><label><input type="radio" name="day" value="2026-04-15">15</label></td><td><label><input type="radio" name="day" value="2026-04-16" checked>16</label></td><td><label><input type="radio" name="day" value="2026-04-17">17</label></td><td><label><input type="radio" name="day" value="2026-04-18" disabled>18</label></td><td><label><input type="radio" name="day" value="2026-04-19" disabled>19</label></td></tr>
      <tr><td><label><input type="radio" name="day" value="2026-04-20">20</label></td><td><label><input type="radio" name="day" value="2026-04-21">21</label></td><td><label><input type="radio" name="day" value="2026-04-22">22</label></td><td><label><input type="radio" name="day" value="2026-04-23">23</label></td><td><label><input type="radio" name="day" value="2026-04-24">24</label></td><td><label><input type="radio" name="day" value="2026-04-25">25</label></td><td><label><input type="radio" name="day" value="2026-04-26">26</label></td></tr>
      <tr><td><label><input type="radio" name="day" value="2026-04-27">27</label></td><td><label><input type="radio" name="day" value="2026-04-28">28</label></td><td><label><input type="radio" name="day" value="2026-04-29">29</label></td><td><label><input type="radio" name="day" value="2026-04-30">30</label></td></tr>
    </tbody>
  </table>
</article>
```

If a script handles the choice, use a `<button>` per day, and `aria-pressed="true"` on the chosen one.

To ask for a date the visitor already knows, such as a birthday, `<input type="date">` in a [form](form.html) is quicker.
