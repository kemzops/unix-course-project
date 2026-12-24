/* ============================================================
   Restaurant Recommendation System — Frontend JS
   ============================================================ */

(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const RESTAURANTS = [
    { id: 1, name: "Shawarma House", cuisine: "Middle Eastern", price: 1, rating: 4.7, dietary: ["halal"], neighborhood: "Old City", emoji: "🥙", description: "Authentic shawarma and falafel, served hot and fast." },
    { id: 2, name: "Bella Napoli", cuisine: "Italian", price: 2, rating: 4.5, dietary: ["vegetarian"], neighborhood: "Downtown", emoji: "🍕", description: "Wood-fired pizzas and fresh pasta made daily." },
    { id: 3, name: "Sushi Zen", cuisine: "Japanese", price: 3, rating: 4.8, dietary: [], neighborhood: "Marina", emoji: "🍣", description: "Omakase and hand-rolled sushi from the day's catch." },
    { id: 4, name: "Green Bowl", cuisine: "Healthy", price: 2, rating: 4.3, dietary: ["vegetarian", "vegan"], neighborhood: "University", emoji: "🥗", description: "Salads, grain bowls, and cold-pressed juices." },
    { id: 5, name: "Taco Fiesta", cuisine: "Mexican", price: 1, rating: 4.4, dietary: [], neighborhood: "Old City", emoji: "🌮", description: "Street tacos, burritos, and fresh guacamole." },
    { id: 6, name: "Curry Leaf", cuisine: "Indian", price: 2, rating: 4.6, dietary: ["halal", "vegetarian"], neighborhood: "Downtown", emoji: "🍛", description: "Slow-cooked curries and tandoori classics." },
    { id: 7, name: "Burger Barn", cuisine: "American", price: 1, rating: 4.2, dietary: [], neighborhood: "University", emoji: "🍔", description: "Smash burgers, crinkle fries, and milkshakes." },
    { id: 8, name: "Pho Saigon", cuisine: "Vietnamese", price: 1, rating: 4.5, dietary: [], neighborhood: "Old City", emoji: "🍜", description: "Fragrant pho and bánh mì, family recipe." },
    { id: 9, name: "Le Jardin", cuisine: "French", price: 4, rating: 4.9, dietary: ["vegetarian"], neighborhood: "Marina", emoji: "🥐", description: "Fine dining with a seasonal tasting menu." },
    { id: 10, name: "Kebab King", cuisine: "Middle Eastern", price: 2, rating: 4.4, dietary: ["halal"], neighborhood: "Downtown", emoji: "🍢", description: "Grilled kebabs and mezze platters." },
    { id: 11, name: "Noodle Express", cuisine: "Chinese", price: 1, rating: 4.1, dietary: [], neighborhood: "University", emoji: "🥡", description: "Hand-pulled noodles and dumplings." },
    { id: 12, name: "Sweet Tooth", cuisine: "Desserts", price: 2, rating: 4.7, dietary: ["vegetarian"], neighborhood: "Marina", emoji: "🍰", description: "Cakes, pastries, and specialty coffee." },
  ];

  const $ = (sel, root = document) => root.querySelector(sel);

  function stars(rating) { return `★ ${rating.toFixed(1)}`; }
  function priceLabel(price) { return "$".repeat(price); }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function restaurantCard(r, reason = "") {
    const dietBadges = r.dietary.length
      ? r.dietary.map((d) => `<span class="badge">${escapeHtml(d)}</span>`).join("")
      : "";
    const reasonHtml = reason
      ? `<p class="restaurant-card__reason">${escapeHtml(reason)}</p>`
      : "";

    return `
      <article class="restaurant-card">
        <div class="restaurant-card__emoji" aria-hidden="true">${r.emoji}</div>
        <div class="restaurant-card__body">
          <header class="restaurant-card__header">
            <h3 class="restaurant-card__name">${escapeHtml(r.name)}</h3>
            <span class="restaurant-card__rating" aria-label="Rating">${stars(r.rating)}</span>
          </header>
          <p class="restaurant-card__cuisine">${escapeHtml(r.cuisine)} · ${priceLabel(r.price)} · ${escapeHtml(r.neighborhood)}</p>
          <p class="restaurant-card__desc">${escapeHtml(r.description)}</p>
          ${dietBadges ? `<div class="restaurant-card__badges">${dietBadges}</div>` : ""}
          ${reasonHtml}
        </div>
      </article>
    `;
  }

  function uniqueSorted(key) {
    return Array.from(new Set(RESTAURANTS.map((r) => r[key]))).sort();
  }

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

  /* Typing effect */
  function typeInto(el, lines, opts = {}) {
    if (!el) return;
    if (prefersReduced) {
      el.textContent = lines.join("\n");
      return;
    }
    const speed = opts.speed ?? 22;
    const lineDelay = opts.lineDelay ?? 260;
    const startDelay = opts.startDelay ?? 400;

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

  /* HOME */
  const homeDemoEl = $("#terminal-demo");
  if (homeDemoEl) {
    typeInto(homeDemoEl, [
      "$ taste recommend --cuisine=italian --budget=$$",
      "✔ Top match: Bella Napoli (4.5★) · Downtown · Wood-fired pizza",
      "$ taste recommend --dietary=vegan --budget=$$",
      "✔ Top match: Green Bowl (4.3★) · University · Salads & bowls",
      "$ taste recommend --halal --area=\"Old City\"",
      "✔ Top match: Shawarma House (4.7★) · Authentic shawarma",
      "$ taste recommend --top-rated",
      "✔ Top match: Le Jardin (4.9★) · Marina · Fine dining",
    ], { speed: 18, startDelay: 500 });
  }

  const featuredGrid = $("#featured-restaurants");
  if (featuredGrid) {
    const featured = [...RESTAURANTS].sort((a, b) => b.rating - a.rating).slice(0, 4);
    featuredGrid.innerHTML = featured.map((r) => restaurantCard(r)).join("");
  }

  const statRestaurants = $("#stat-restaurants");
  if (statRestaurants) {
    statRestaurants.textContent = String(RESTAURANTS.length);
    $("#stat-cuisines").textContent = String(uniqueSorted("cuisine").length);
    $("#stat-neighborhoods").textContent = String(uniqueSorted("neighborhood").length);
    const avg = RESTAURANTS.reduce((s, r) => s + r.rating, 0) / RESTAURANTS.length;
    $("#stat-rating").textContent = avg.toFixed(1);
  }

  /* RESTAURANTS */
  const restaurantListEl = $("#restaurant-list");
  if (restaurantListEl) {
    const cuisineSelect = $("#filter-cuisine");
    const priceSelect = $("#filter-price");
    const neighborhoodSelect = $("#filter-neighborhood");
    const dietarySelect = $("#filter-dietary");
    const resultsCount = $("#results-count");
    const emptyState = $("#empty-state");

    uniqueSorted("cuisine").forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      cuisineSelect.appendChild(opt);
    });
    uniqueSorted("neighborhood").forEach((n) => {
      const opt = document.createElement("option");
      opt.value = n;
      opt.textContent = n;
      neighborhoodSelect.appendChild(opt);
    });

    function applyFilters() {
      const cuisine = cuisineSelect.value;
      const price = priceSelect.value;
      const neighborhood = neighborhoodSelect.value;
      const dietary = dietarySelect.value;

      const filtered = RESTAURANTS.filter((r) => {
        if (cuisine && r.cuisine !== cuisine) return false;
        if (price && String(r.price) !== price) return false;
        if (neighborhood && r.neighborhood !== neighborhood) return false;
        if (dietary && !r.dietary.includes(dietary)) return false;
        return true;
      });

      if (filtered.length === 0) {
        restaurantListEl.innerHTML = "";
        emptyState.hidden = false;
        resultsCount.textContent = "No matches";
        return;
      }

      emptyState.hidden = true;
      resultsCount.textContent = `${filtered.length} restaurant${filtered.length === 1 ? "" : "s"}`;
      restaurantListEl.innerHTML = filtered.map((r) => restaurantCard(r)).join("");
    }

    [cuisineSelect, priceSelect, neighborhoodSelect, dietarySelect].forEach((el) => {
      el.addEventListener("change", applyFilters);
    });

    applyFilters();
  }

  /* RECOMMEND */
  const quizForm = $("#quiz-form");
  if (quizForm) {
    const cuisinesContainer = $("#quiz-cuisines");
    const neighborhoodSelect = $("#quiz-neighborhood");
    const resultsSection = $("#quiz-results");
    const resultsList = $("#quiz-results-list");
    const resultsReason = $("#quiz-reason");
    const quizEmpty = $("#quiz-empty");

    uniqueSorted("cuisine").forEach((c) => {
      const label = document.createElement("label");
      label.className = "quiz-option";
      label.innerHTML = `
        <input type="checkbox" name="cuisine" value="${c}" />
        <span class="quiz-option__body">${escapeHtml(c)}</span>
      `;
      cuisinesContainer.appendChild(label);
    });

    uniqueSorted("neighborhood").forEach((n) => {
      const opt = document.createElement("option");
      opt.value = n;
      opt.textContent = n;
      neighborhoodSelect.appendChild(opt);
    });

    function scoreRestaurant(r, prefs) {
      let score = 0;
      const reasons = [];

      if (prefs.cuisines.length === 0) {
        score += 1;
      } else if (prefs.cuisines.includes(r.cuisine)) {
        score += 4;
        reasons.push(`matches ${r.cuisine}`);
      }

      if (prefs.budget) {
        const b = Number(prefs.budget);
        if (r.price === b) {
          score += 3;
          reasons.push(`budget ${"$".repeat(b)}`);
        } else if (Math.abs(r.price - b) === 1) {
          score += 1;
        } else {
          score -= 2;
        }
      }

      if (prefs.dietary.length > 0) {
        const allMatch = prefs.dietary.every((d) => r.dietary.includes(d));
        if (allMatch) {
          score += 4;
          reasons.push(prefs.dietary.join(" + "));
        } else {
          score -= 5;
        }
      }

      if (prefs.neighborhood) {
        if (r.neighborhood === prefs.neighborhood) {
          score += 3;
          reasons.push(`in ${r.neighborhood}`);
        } else {
          score -= 1;
        }
      }

      score += r.rating * 0.5;
      return { score, reasons };
    }

    quizForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(quizForm);
      const prefs = {
        cuisines: formData.getAll("cuisine"),
        budget: formData.get("budget") || "",
        dietary: formData.getAll("dietary"),
        neighborhood: formData.get("neighborhood") || "",
      };

      const scored = RESTAURANTS
        .map((r) => ({ restaurant: r, ...scoreRestaurant(r, prefs) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

      resultsSection.hidden = false;

      if (scored.length === 0) {
        resultsList.innerHTML = "";
        quizEmpty.hidden = false;
        resultsReason.textContent = "Try relaxing one of your preferences.";
        resultsSection.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
        return;
      }

      quizEmpty.hidden = true;

      const parts = [];
      if (prefs.cuisines.length) parts.push(`cuisine: ${prefs.cuisines.join(" / ")}`);
      if (prefs.budget) parts.push(`budget: ${"$".repeat(Number(prefs.budget))}`);
      if (prefs.dietary.length) parts.push(`dietary: ${prefs.dietary.join(" + ")}`);
      if (prefs.neighborhood) parts.push(`in ${prefs.neighborhood}`);
      resultsReason.textContent = parts.length
        ? `Based on your preferences — ${parts.join(", ")}.`
        : "Top-rated picks regardless of preferences.";

      resultsList.innerHTML = scored
        .map((x) => restaurantCard(x.restaurant, x.reasons.length ? `Why: ${x.reasons.join(", ")}.` : ""))
        .join("");

      resultsSection.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
    });
  }
})();