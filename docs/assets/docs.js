// Docs only: Angelside itself ships no JavaScript.
const $ = (selector) => document.querySelector(selector);

/* Remember the colour mode */
for (const radio of document.querySelectorAll("[name=theme]")) {
  radio.addEventListener("change", () => { try { localStorage.theme = radio.value } catch {} });
}

/* Copy buttons */
for (const block of document.querySelectorAll(".code")) {
  const button = Object.assign(document.createElement("button"), { className: "copy soft small", type: "button", textContent: "Copy" });
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(block.querySelector("pre").textContent);
      button.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(block.querySelector("pre"));
      button.textContent = "Press Ctrl+C";
    }
    setTimeout(() => (button.textContent = "Copy"), 1600);
  });
  block.append(button);
}

/* Previews are only for looking: their placeholder links and forms go nowhere */
for (const type of ["click", "submit"]) {
  document.addEventListener(type, (event) => {
    const target = event.target.closest(type === "click" ? '.preview a[href="#"]' : '.preview form:not([method="dialog"])');
    if (target) event.preventDefault();
  });
}

/* Search */
const dialog = $("#site-search");
const input = dialog.querySelector("input");
const list = $("#results");
const hint = $("#search-hint");

function find(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return window.searchIndex
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const page = entry.page.toLowerCase();
      const text = entry.text.toLowerCase();
      let score = 0;
      for (const word of words) {
        const points = (title.startsWith(word) ? 12 : title.includes(word) ? 8 : 0) + (page.includes(word) ? 3 : 0) + (text.includes(word) ? 1 : 0);
        if (!points) return { score: 0 };
        score += points;
      }
      return { entry, score: score + (entry.title === entry.page ? 2 : 0) };
    })
    .filter((result) => result.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ entry }) => ({ ...entry, excerpt: excerpt(entry.text, words[0]) }));
}

function excerpt(text, word) {
  const start = Math.max(0, text.toLowerCase().indexOf(word) - 30);
  return (start ? "…" : "") + text.slice(start, start + 110);
}

function select(index) {
  const links = [...list.querySelectorAll("a")];
  links.forEach((link, i) => link.setAttribute("aria-selected", i === index));
  links[index]?.scrollIntoView({ block: "nearest" });
}

function render() {
  const results = find(input.value);
  list.replaceChildren(...results.map(({ title, page, url, excerpt }) => {
    const item = document.createElement("li");
    const link = Object.assign(document.createElement("a"), { href: url });
    link.append(
      Object.assign(document.createElement("strong"), { textContent: page === title ? title : `${page}: ${title}` }),
      Object.assign(document.createElement("small"), { textContent: excerpt }),
    );
    item.append(link);
    return item;
  }));
  select(0);
  hint.textContent = results.length ? "" : input.value.trim() ? "Nothing found. Try an element name, such as “dialog” or “checkbox”." : "Type an element, class or property name.";
}

input.addEventListener("input", render);
input.addEventListener("keydown", (event) => {
  const links = [...list.querySelectorAll("a")];
  const current = links.findIndex((link) => link.getAttribute("aria-selected") === "true");
  if (event.key === "ArrowDown") select((current + 1) % links.length);
  else if (event.key === "ArrowUp") select((current - 1 + links.length) % links.length);
  else if (event.key === "Enter") links[current]?.click();
  else return;
  event.preventDefault();
});
list.addEventListener("click", () => dialog.close());
render();

addEventListener("keydown", (event) => {
  const typing = event.target.closest?.("input, textarea, select, [contenteditable]");
  const wanted = (event.key === "/" && !typing) || (event.key === "k" && (event.ctrlKey || event.metaKey));
  if (!wanted || dialog.open) return;
  event.preventDefault();
  dialog.showModal();
  input.select();
});

/* Older browsers without command="" */
if (!("command" in HTMLButtonElement.prototype)) {
  for (const button of document.querySelectorAll("[command=show-modal]")) {
    button.addEventListener("click", () => document.getElementById(button.getAttribute("commandfor")).showModal());
  }
}

/* Comparisons, in browsers without scroll-driven animations */
document.addEventListener("input", ({ target }) => {
  if (target.matches(".compare > input")) target.parentElement.style.setProperty("--as-cut", `${target.value}%`);
});

/* Playground */
const playground = $(".playground");
if (playground) {
  const code = playground.querySelector("pre");
  const knobs = [...playground.querySelectorAll("[data-knob]")];
  const styled = $(".compare iframe + iframe"); // a document of its own, so it needs the properties too
  const roots = () => [document.documentElement, styled?.contentDocument?.documentElement].filter(Boolean);
  const update = () => {
    const lines = [];
    for (const knob of knobs) {
      const value = knob.value + (knob.dataset.unit ?? "");
      for (const root of roots()) root.style.setProperty(knob.dataset.knob, value);
      knob.parentElement.querySelector("output").value = value;
      lines.push(`  ${knob.dataset.knob}: ${value};`);
    }
    code.textContent = `:root {\n${lines.join("\n")}\n}`;
  };
  playground.addEventListener("input", ({ target }) => {
    if (target.name === "preset") target.value.split(" ").forEach((value, i) => (knobs[i].value = value));
    else for (const preset of playground.elements.preset) preset.checked = false;
    update();
  });
  styled?.addEventListener("load", update);
  playground.addEventListener("reset", () => setTimeout(update));
  update();
}
