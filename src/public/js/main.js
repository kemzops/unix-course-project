(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, root = document) => root.querySelector(sel);

  /* Year */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Mobile nav */
  const toggle = $(".nav__toggle");
  const links = $("#nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => {
      if (e.target instanceof HTMLAnchorElement) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Terminal typing effect */
  function typeInto(el, lines, opts = {}) {
    if (!el) return;
    if (prefersReduced) {
      el.textContent = lines.join("\n");
      return;
    }
    const speed = opts.speed ?? 20;
    const lineDelay = opts.lineDelay ?? 250;
    const startDelay = opts.startDelay ?? 350;

    const cursor = document.createElement("span");
    cursor.className = "cursor";
    cursor.textContent = "▋";

    const buffer = [""];
    let line = 0;
    let char = 0;

    function render() {
      el.textContent = buffer.join("\n");
      el.appendChild(cursor);
    }

    function tick() {
      if (line >= lines.length) return;
      const current = lines[line] || "";
      if (char < current.length) {
        buffer[line] += current[char++];
        render();
        setTimeout(tick, speed);
      } else {
        line++;
        char = 0;
        buffer[line] = "";
        render();
        setTimeout(tick, lineDelay);
      }
    }

    el.textContent = "";
    render();
    setTimeout(tick, startDelay);
  }

  const demoEl = $("#terminal-demo");
  if (demoEl) {
    typeInto(demoEl, [
      "$ synonym search --word=happy",
      "✔ Found 4 synonyms: joyful, cheerful, glad, content",
      "$ synonym search --word=fast",
      "✔ Found 4 synonyms: quick, rapid, swift, speedy",
      "$ synonym search --word=smart",
      "✔ Found 4 synonyms: intelligent, clever, bright, wise",
    ]);
  }

  /* Synonym Search GUI */
  const form = $("#synonym-form");
  const input = $("#word-input");
  const resultsBox = $("#synonym-results");
  const resultsTitle = $("#results-title");
  const resultsCategory = $("#results-category");
  const synonymsList = $("#synonyms-list");
  const resultsMessage = $("#results-message");
  const emptyBox = $("#results-empty");
  const errorBox = $("#results-error");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function searchWord(word) {
    const clean = word.trim().toLowerCase();
    if (!clean) return;

    resultsBox.hidden = true;
    emptyBox.hidden = true;
    errorBox.hidden = true;

    try {
      const res = await fetch(`/api/synonyms?word=${encodeURIComponent(clean)}`);
      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();

      if (!data.found || !data.synonyms || data.synonyms.length === 0) {
        emptyBox.hidden = false;
        return;
      }

      resultsTitle.textContent = `Synonyms for "${data.word}"`;
      resultsCategory.textContent = data.category || "General";
      synonymsList.innerHTML = data.synonyms
        .map(
          (syn) => `
          <div class="synonym-card">
            <span class="synonym-card__word">${escapeHtml(syn)}</span>
          </div>`
        )
        .join("");

      resultsMessage.textContent = `Found ${data.synonyms.length} synonym(s).`;
      resultsBox.hidden = false;
    } catch (err) {
      console.error(err);
      errorBox.hidden = false;
    }
  }

  if (form && input) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      searchWord(input.value);
    });

    document.querySelectorAll("[data-word]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const w = chip.getAttribute("data-word") || "";
        input.value = w;
        searchWord(w);
      });
    });
  }
})();