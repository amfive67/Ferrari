/* =========================================================
   Ferrari Models Archive — core UI
   ========================================================= */

document.documentElement.classList.add("js");
document.body.classList.add("is-loading");

const STORE = {
  favorites: "ferrariArchive.favorites.v1",
  compare: "ferrariArchive.compare.v1",
  builds: "ferrariArchive.builds.v1"
};

function readStoredArray(key) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function readStoredObject(key) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "{}");
    return value && typeof value === "object" && !Array.isArray(value)
      ? value
      : {};
  } catch {
    return {};
  }
}

function writeStoredArray(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage can be unavailable — the UI still works for this session */
  }
}

function writeStoredObject(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage can be unavailable — the UI still works for this session */
  }
}

const savedBuilds = Object.fromEntries(
  Object.entries(readStoredObject(STORE.builds)).filter(([id]) => FA.byId[id])
);

const savedFavorites = readStoredArray(STORE.favorites).filter(
  (id) => FA.byId[id]
);

const savedCompare = [...new Set(readStoredArray(STORE.compare))]
  .filter((id) => FA.byId[id])
  .slice(0, 3);

const state = {
  filter: "All models",
  query: "",
  favorites: new Set(savedFavorites),
  compare: savedCompare,
  builds: savedBuilds,
  currentModelId: null,
  galleryIndex: 0,
  builderId: FA.models[0].id,
  paintIndex: 0,
  trimIndex: 0,
  menuOpen: false,
  introDone: false,
  openOverlays: [],
  paletteIndex: -1,
  paletteItems: [],
  chatBusy: false
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(pointer: fine)");

/* ---------- tiny helpers ---------- */
function $(selector, scope = document) {
  return scope.querySelector(selector);
}

function $$(selector, scope = document) {
  return [...scope.querySelectorAll(selector)];
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return map[character];
  });
}

function scrollBehavior() {
  return reduceMotion.matches ? "auto" : "smooth";
}

/* ---------- toasts ---------- */
function showToast(message, icon = "check") {
  const stack = $("#toastStack");
  if (!stack) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML =
    `<span class="toast-icon"><svg class="icon" aria-hidden="true"><use href="#i-${icon}"></use></svg></span>` +
    `<p></p>`;
  toast.querySelector("p").textContent = message;
  stack.append(toast);

  while (stack.children.length > 3) {
    stack.firstElementChild.remove();
  }

  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 420);
  }, 3400);
}

/* ---------- overlays ---------- */
function dismissToasts() {
  const stack = $("#toastStack");
  if (stack) stack.replaceChildren();
}

function syncBodyLock() {
  document.body.classList.toggle(
    "is-locked",
    state.menuOpen || state.openOverlays.length > 0
  );
}

function openOverlay(id, options = {}) {
  const overlay = document.getElementById(id);
  if (!overlay) return;

  if (!overlay.classList.contains("is-open")) {
    dismissToasts();
  }

  if (!state.openOverlays.includes(id)) {
    state.openOverlays.push(id);
  }

  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");

  const active = document.activeElement;
  overlay._returnFocus =
    options.returnFocus ||
    (active instanceof HTMLElement && active !== document.body ? active : null);

  syncBodyLock();

  window.clearTimeout(overlay._focusTimer);
  overlay._focusTimer = window.setTimeout(() => {
    const explicit =
      typeof options.focus === "string"
        ? overlay.querySelector(options.focus)
        : options.focus;

    const target =
      explicit ||
      overlay.querySelector(".panel-close") ||
      overlay.querySelector("input") ||
      overlay;

    if (target && typeof target.focus === "function") {
      target.focus({ preventScroll: true });
    }
  }, 90);
}

function closeOverlay(id, options = {}) {
  const overlay = document.getElementById(id);
  if (!overlay || !overlay.classList.contains("is-open")) return;

  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
  window.clearTimeout(overlay._focusTimer);

  state.openOverlays = state.openOverlays.filter((item) => item !== id);
  syncBodyLock();

  const returnFocus = overlay._returnFocus;
  overlay._returnFocus = null;

  if (options.restore === false) return;

  window.setTimeout(() => {
    const canRestore =
      returnFocus &&
      returnFocus.isConnected &&
      returnFocus.offsetParent !== null &&
      !returnFocus.closest('.overlay[aria-hidden="true"]');

    const target = canRestore
      ? returnFocus
      : $(".brand") || document.body;

    target.focus({ preventScroll: true });
  }, 110);
}

function closeSiblingOverlays(exceptId) {
  ["searchOverlay", "favoritesOverlay", "compareOverlay"].forEach((id) => {
    if (id !== exceptId) closeOverlay(id, { restore: false });
  });
}

/* ---------- model cards ---------- */
function modelCardTemplate(model, index) {
  const favorite = state.favorites.has(model.id);
  const compared = state.compare.includes(model.id);

  return `
    <article class="model-card" data-id="${model.id}" data-reveal style="--d:${Math.min(index, 5) * 45}ms">
      <div class="card-media">
        <img class="card-img" src="${model.image}" alt="Ferrari ${model.name} — ${escapeHTML(model.tag)}" loading="${index < 2 ? "eager" : "lazy"}" decoding="async" />
        <div class="card-shade" aria-hidden="true"></div>
        <div class="card-top">
          <span class="card-family"><i aria-hidden="true"></i>${model.family}</span>
          <button class="card-heart ${favorite ? "is-active" : ""}" type="button" data-fav="${model.id}" aria-pressed="${favorite}" aria-label="${favorite ? "Remove" : "Save"} ${model.name}${favorite ? " from" : " to"} your garage">
            <svg class="icon" aria-hidden="true"><use href="#i-heart"></use></svg>
          </button>
        </div>
        <div class="card-body">
          <p class="card-meta">${model.year} / ${escapeHTML(model.tag)}</p>
          <h3 class="card-title">${model.name}</h3>
          <div class="card-stats">
            <div class="card-stat-row">
              <div class="cstat"><span>Power</span><strong>${model.power}</strong></div>
              <div class="cstat"><span>0—100</span><strong>${model.zeroToSixty}</strong></div>
            </div>
            <button class="card-open" type="button" data-dossier="${model.id}" aria-label="Open the ${model.name} dossier">
              Dossier
              <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>
            </button>
          </div>
        </div>
      </div>
      <div class="card-foot">
        <p class="card-blurb">${escapeHTML(model.blurb)}</p>
        <button class="compare-btn ${compared ? "is-active" : ""}" type="button" data-compare="${model.id}" aria-pressed="${compared}">
          <svg class="icon" aria-hidden="true"><use href="#i-${compared ? "check" : "plus"}"></use></svg>
          <span>${compared ? "Added" : "Compare"}</span>
        </button>
      </div>
    </article>`;
}

function renderCards() {
  const grid = $("#modelGrid");
  if (!grid) return;
  grid.innerHTML = FA.models.map(modelCardTemplate).join("");
}

function renderFilters() {
  const filters = $("#filters");
  if (!filters) return;

  filters.innerHTML = FA.filters
    .map(
      (filter) =>
        `<button class="filter-pill ${filter === state.filter ? "is-active" : ""}" type="button" data-filter="${filter}" aria-pressed="${filter === state.filter}">${filter}</button>`
    )
    .join("");
}

function updateFilterPills() {
  $$("[data-filter]").forEach((button) => {
    const active = button.dataset.filter === state.filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function applyFilters(animate = true) {
  const grid = $("#modelGrid");
  if (!grid) return;

  const query = state.query.trim().toLowerCase();
  const cards = $$(".model-card", grid);
  const firstRects = new Map();

  if (animate && !reduceMotion.matches) {
    cards.forEach((card) => {
      if (!card.classList.contains("is-hidden")) {
        firstRects.set(card, card.getBoundingClientRect());
      }
    });
  }

  let visible = 0;

  cards.forEach((card) => {
    const model = FA.byId[card.dataset.id];
    if (!model) return;

    const haystack =
      `${model.name} ${model.family} ${model.year} ${model.tag} ${model.engine}`.toLowerCase();

    const matchesFilter =
      state.filter === "All models" || model.family === state.filter;
    const matchesQuery = !query || haystack.includes(query);
    const show = matchesFilter && matchesQuery;

    card.classList.toggle("is-hidden", !show);
    if (show) visible += 1;
  });

  cards.forEach((card) => card.classList.remove("is-featured"));

  if (state.filter === "All models" && !query) {
    const firstVisible = cards.find(
      (card) => !card.classList.contains("is-hidden")
    );
    if (firstVisible) firstVisible.classList.add("is-featured");
  }

  const visibleCount = $("#visibleCount");
  const toolbarCount = $("#toolbarCount");
  const emptyState = $("#emptyState");

  if (visibleCount) visibleCount.textContent = String(visible);
  if (toolbarCount) {
    toolbarCount.textContent = `${pad2(visible)} / ${pad2(FA.models.length)}`;
  }
  if (emptyState) emptyState.hidden = visible > 0;

  if (animate && !reduceMotion.matches) {
    cards.forEach((card) => {
      if (card.classList.contains("is-hidden")) return;

      const first = firstRects.get(card);
      const last = card.getBoundingClientRect();

      if (first) {
        const dx = first.left - last.left;
        const dy = first.top - last.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          card.animate(
            [
              { transform: `translate(${dx}px, ${dy}px)` },
              { transform: "translate(0, 0)" }
            ],
            {
              duration: 520,
              easing: "cubic-bezier(.22,.9,.24,1)"
            }
          );
        }
      } else {
        card.animate(
          [
            { opacity: 0, transform: "translateY(16px) scale(.986)" },
            { opacity: 1, transform: "translateY(0) scale(1)" }
          ],
          {
            duration: 520,
            easing: "cubic-bezier(.16,1,.3,1)"
          }
        );
      }
    });
  }
}

function resetFilters() {
  state.filter = "All models";
  state.query = "";
  const input = $("#filterSearch");
  if (input) input.value = "";
  updateFilterPills();
  applyFilters();
}

/* ---------- favorites ---------- */
function toggleFavorite(id) {
  const model = FA.byId[id];
  if (!model) return;

  const removing = state.favorites.has(id);
  if (removing) {
    state.favorites.delete(id);
    delete state.builds[id];
    writeStoredObject(STORE.builds, state.builds);
  } else {
    state.favorites.add(id);
  }

  writeStoredArray(STORE.favorites, [...state.favorites]);
  updateFavoriteUI();

  showToast(
    removing
      ? `${model.name} removed from your garage`
      : `${model.name} saved to your garage`,
    removing ? "x" : "heart"
  );
}

function updateFavoriteUI() {
  const count = state.favorites.size;
  const headerTrigger = $("#favoritesTrigger");

  $$("[data-favorite-count]").forEach((badge) => {
    badge.textContent = String(count);
    badge.hidden = count === 0;
  });

  if (headerTrigger) {
    headerTrigger.classList.toggle("has-favorites", count > 0);
    headerTrigger.setAttribute(
      "aria-label",
      count > 0 ? `Open saved models, ${count} saved` : "Open saved models"
    );
  }

  $$("[data-fav]").forEach((button) => {
    const model = FA.byId[button.dataset.fav];
    if (!model) return;
    const active = state.favorites.has(model.id);
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute(
      "aria-label",
      `${active ? "Remove" : "Save"} ${model.name}${active ? " from" : " to"} your garage`
    );
  });

  const saveButton = $("#dossierSave");
  const current = FA.byId[state.currentModelId];
  if (saveButton && current) {
    const active = state.favorites.has(current.id);
    saveButton.classList.toggle("is-active", active);
    saveButton.setAttribute("aria-pressed", String(active));
    const label = saveButton.querySelector("span");
    if (label) label.textContent = active ? "Saved" : "Save";
    saveButton.setAttribute(
      "aria-label",
      active
        ? `Remove ${current.name} from your garage`
        : `Save ${current.name} to your garage`
    );
  }

  if ($("#favoritesOverlay")?.classList.contains("is-open")) {
    renderFavorites();
  }
}

function renderFavorites() {
  const list = $("#favoritesList");
  const footNote = $("#favoriteFootNote");
  const clearButton = $("#clearFavorites");
  if (!list) return;

  const models = [...state.favorites]
    .map((id) => FA.byId[id])
    .filter(Boolean);

  if (!models.length) {
    list.innerHTML = `
      <div class="drawer-empty">
        <span class="drawer-empty-icon"><svg class="icon" aria-hidden="true"><use href="#i-heart"></use></svg></span>
        <h3>Your garage is quiet.</h3>
        <p>Save a chassis with the heart icon and it will wait for you here.</p>
        <a class="btn btn--outline" href="#collection" data-close-overlay="favoritesOverlay">
          Browse the collection
          <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg>
        </a>
      </div>`;
  } else {
    list.innerHTML = models
      .map(
        (model, index) => {
          const build = state.builds[model.id];
          const paint = build
            ? FA.paints.find((item) => item.name === build.paint)
            : null;

          return `
        <article class="fav-item" style="animation-delay:${index * 40}ms">
          <button class="fav-thumb" type="button" data-dossier="${model.id}" aria-label="Open ${model.name} dossier">
            <img src="${model.image}" alt="" loading="lazy" />
          </button>
          <div class="fav-info">
            <p class="fav-family">${model.family} · ${model.year}</p>
            <h3 class="fav-name">${model.name}</h3>
            <p class="fav-specs">${model.power} · 0—100 ${model.zeroToSixty}</p>
            ${
              build
                ? `<p class="fav-build"><i style="background:${paint?.value || "#333"}"></i>${escapeHTML(build.paint)} / ${escapeHTML(build.trim)}</p>`
                : ""
            }
            <button class="fav-open" type="button" data-dossier="${model.id}">
              Open dossier
              <svg class="icon" aria-hidden="true" style="width:10px;height:10px"><use href="#i-arrow-up-right"></use></svg>
            </button>
          </div>
          <button class="fav-remove" type="button" data-remove-fav="${model.id}" aria-label="Remove ${model.name} from garage">
            <svg class="icon" aria-hidden="true"><use href="#i-trash"></use></svg>
          </button>
        </article>`;
        }
      )
      .join("");
  }

  if (footNote) {
    footNote.textContent = models.length
      ? `${models.length} chassis saved`
      : "Nothing saved yet.";
  }

  if (clearButton) clearButton.hidden = models.length === 0;
}

function clearFavorites() {
  if (!state.favorites.size) return;
  state.favorites.clear();
  state.builds = {};
  writeStoredArray(STORE.favorites, []);
  writeStoredObject(STORE.builds, {});
  updateFavoriteUI();
  renderFavorites();
  showToast("Garage cleared.", "check");
}

/* ---------- comparison ---------- */
function toggleCompare(id) {
  const model = FA.byId[id];
  if (!model) return;

  const index = state.compare.indexOf(id);

  if (index >= 0) {
    state.compare.splice(index, 1);
    updateCompareUI();
    showToast(`${model.name} removed from the shortlist`, "x");
    return;
  }

  if (state.compare.length >= 3) {
    showToast("The shortlist holds three chassis — remove one to add another.", "compare");
    return;
  }

  state.compare.push(id);
  writeStoredArray(STORE.compare, state.compare);
  updateCompareUI();

  showToast(
    state.compare.length === 3
      ? "Shortlist complete — three chassis pinned."
      : `${model.name} added to the shortlist`,
    "compare"
  );
}

function updateCompareUI() {
  const count = state.compare.length;
  writeStoredArray(STORE.compare, state.compare);

  $$("[data-compare-count]").forEach((badge) => {
    badge.textContent = String(count);
    badge.hidden = count === 0;
  });

  const trigger = $("#compareTrigger");
  if (trigger) {
    trigger.setAttribute(
      "aria-label",
      count ? `Open comparison, ${count} selected` : "Open comparison"
    );
  }

  $$(".compare-btn[data-compare]").forEach((button) => {
    const active = state.compare.includes(button.dataset.compare);
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
    const label = button.querySelector("span");
    if (label) label.textContent = active ? "Added" : "Compare";
    const use = button.querySelector("use");
    if (use) use.setAttribute("href", active ? "#i-check" : "#i-plus");
  });

  const compareButton = $("#dossierCompare");
  const current = FA.byId[state.currentModelId];
  if (compareButton && current) {
    const active = state.compare.includes(current.id);
    compareButton.classList.toggle("is-active", active);
    compareButton.setAttribute("aria-pressed", String(active));
    const label = compareButton.querySelector("span");
    if (label) label.textContent = active ? "In shortlist" : "Compare";
  }

  const dock = $("#compareDock");
  if (dock) {
    const visible = count > 0;
    dock.classList.toggle("is-visible", visible);
    dock.setAttribute("aria-hidden", String(!visible));

    const dockCount = $("#dockCount");
    if (dockCount) dockCount.textContent = String(count);

    const thumbs = $("#dockThumbs");
    if (thumbs) {
      thumbs.innerHTML = state.compare
        .map((id) => FA.byId[id])
        .filter(Boolean)
        .map(
          (model) =>
            `<img src="${model.image}" alt="${model.name}" title="${model.name}" />`
        )
        .join("");
    }
  }

  const compareOverlay = $("#compareOverlay");
  if (compareOverlay?.classList.contains("is-open")) {
    if (!count) {
      closeOverlay("compareOverlay");
    } else {
      renderCompare();
    }
  }
}

function openCompare() {
  if (!state.compare.length) {
    showToast("Pin up to three chassis with the compare buttons first.", "compare");
    return;
  }

  renderCompare();
  openOverlay("compareOverlay", { focus: ".compare-panel .panel-close" });
}

function comparisonRows() {
  return [
    {
      label: "Power",
      value: (model) => model.power,
      number: (model) => FA.parseNumeric(model.power),
      best: "max"
    },
    {
      label: "0—100 km/h",
      value: (model) => model.zeroToSixty,
      number: (model) => FA.parseNumeric(model.zeroToSixty),
      best: "min"
    },
    {
      label: "Top speed",
      value: (model) => model.topSpeed,
      number: (model) => FA.parseNumeric(model.topSpeed),
      best: "max"
    },
    {
      label: "Engine",
      value: (model) => model.engine
    },
    {
      label: "Drivetrain",
      value: (model) => model.drivetrain
    },
    {
      label: "Dry weight",
      value: (model) => model.weight,
      number: (model) => FA.parseNumeric(model.weight),
      best: "min"
    },
    {
      label: "Indicative price",
      value: (model) => model.price
    }
  ];
}

function renderCompare() {
  const content = $("#compareContent");
  if (!content) return;

  const models = state.compare
    .map((id) => FA.byId[id])
    .filter(Boolean);

  if (!models.length) {
    content.innerHTML = "";
    return;
  }

  const head = models
    .map(
      (model) => `
      <div class="compare-cell">
        <div class="compare-head-cell">
          <button class="compare-model" type="button" data-dossier="${model.id}">
            <img class="compare-model-img" src="${model.image}" alt="" loading="lazy" />
            <span>
              <span class="compare-model-family">${model.family} · ${model.year}</span>
              <span class="compare-model-name">${model.name}</span>
            </span>
          </button>
          <button class="compare-remove" type="button" data-remove-compare="${model.id}" aria-label="Remove ${model.name} from shortlist">
            <svg class="icon" aria-hidden="true"><use href="#i-x"></use></svg>
          </button>
        </div>
      </div>`
    )
    .join("");

  const rows = comparisonRows()
    .map((row) => {
      let bestValue = null;

      if (row.number && models.length > 1) {
        const values = models.map(row.number);
        bestValue =
          row.best === "max"
            ? Math.max(...values)
            : Math.min(...values);
      }

      const cells = models
        .map((model) => {
          const isBest =
            row.number &&
            models.length > 1 &&
            row.number(model) === bestValue;

          return `
          <div class="compare-cell">
            <div class="compare-value ${isBest ? "is-best" : ""}">
              <span>${row.value(model)}</span>
              ${isBest ? `<span class="best-mark" title="Strongest figure in this shortlist" aria-label="Strongest figure">◆</span>` : ""}
            </div>
          </div>`;
        })
        .join("");

      return `
      <div class="compare-row">
        <div class="compare-label">${row.label}</div>
        ${cells}
      </div>`;
    })
    .join("");

  content.innerHTML = `
    <div class="compare-table" style="--cols:${models.length}">
      <div class="compare-row compare-row--head">
        <div class="compare-label">Chassis</div>
        ${head}
      </div>
      ${rows}
    </div>`;
}

/* ---------- dossier ---------- */
function showDossier(id, trigger = null) {
  closeSiblingOverlays("dossierOverlay");
  openDossier(id, trigger);
}

function openDossier(id, trigger = null) {
  const model = FA.byId[id];
  if (!model) return;

  state.currentModelId = id;
  state.galleryIndex = 0;
  populateDossier(model);
  setGalleryView(0, false);

  openOverlay("dossierOverlay", {
    returnFocus: trigger,
    focus: ".panel-close"
  });

  const body = $("#dossierBody");
  if (body) body.scrollTop = 0;
}

function populateDossier(model) {
  const title = $("#dossierTitle");
  const family = $("#dossierFamily");
  const year = $("#dossierYear");
  const tag = $("#dossierTag");
  const blurb = $("#dossierBlurb");
  const image = $("#dossierImage");
  const stats = $("#dossierStats");
  const engine = $("#engineSpecs");
  const engineLabel = $("#dossierEngineLabel");
  const price = $("#dossierPrice");
  const thumbs = $("#dossierThumbs");
  const counter = $("#dossierCounter");

  if (title) title.textContent = model.name;
  if (family) family.textContent = model.family;
  if (year) year.textContent = model.year;
  if (tag) tag.textContent = model.tag;
  if (blurb) blurb.textContent = model.blurb;
  if (engineLabel) engineLabel.textContent = model.engine;
  if (price) price.textContent = model.price;

  if (image) {
    image.src = model.image;
    image.alt = `Ferrari ${model.name} — ${model.tag}`;
  }

  if (stats) {
    const statRows = [
      ["Power", model.power],
      ["0—100 km/h", model.zeroToSixty],
      ["Top speed", model.topSpeed],
      ["Dry weight", model.weight]
    ];

    stats.innerHTML = statRows
      .map(
        ([label, value]) =>
          `<div class="dstat"><span>${label}</span><strong>${value}</strong></div>`
      )
      .join("");
  }

  if (engine) {
    engine.innerHTML = FA.engineSpecsFor(model)
      .map(
        (row) =>
          `<div class="engine-row"><span>${row.label}</span><strong>${row.value}</strong></div>`
      )
      .join("");
  }

  if (thumbs) {
    thumbs.innerHTML = FA.galleryViews
      .map(
        (view, index) => `
        <button class="dossier-thumb ${index === 0 ? "is-active" : ""}" type="button" data-gallery="${index}" aria-label="${view.label}" aria-pressed="${index === 0}">
          <img src="${model.image}" alt="" style="object-position:${view.position}" />
        </button>`
      )
      .join("");
  }

  if (counter) {
    const index = FA.models.findIndex((item) => item.id === model.id);
    counter.textContent = `${pad2(index + 1)} / ${pad2(FA.models.length)}`;
  }

  updateFavoriteUI();
  updateCompareUI();
}

function setGalleryView(index, animate = true) {
  const model = FA.byId[state.currentModelId];
  const image = $("#dossierImage");
  const count = $("#galleryCount");
  if (!model || !image) return;

  const views = FA.galleryViews;
  const nextIndex = ((index % views.length) + views.length) % views.length;
  state.galleryIndex = nextIndex;
  const view = views[nextIndex];

  if (!animate) {
    image.style.transition = "none";
  }

  image.style.objectPosition = view.position;
  image.style.transform = `scale(${view.scale})`;

  if (!animate) {
    requestAnimationFrame(() => {
      image.style.transition = "";
    });
  }

  $$(".dossier-thumb").forEach((thumb, thumbIndex) => {
    const active = thumbIndex === nextIndex;
    thumb.classList.toggle("is-active", active);
    thumb.setAttribute("aria-pressed", String(active));
  });

  if (count) {
    count.textContent = `${pad2(nextIndex + 1)} / ${pad2(views.length)}`;
  }
}

function stepDossier(direction) {
  const index = FA.models.findIndex((model) => model.id === state.currentModelId);
  if (index < 0) return;

  const next =
    FA.models[(index + direction + FA.models.length) % FA.models.length];

  state.currentModelId = next.id;
  state.galleryIndex = 0;
  populateDossier(next);
  setGalleryView(0, false);

  const body = $("#dossierBody");
  if (body) {
    body.scrollTop = 0;
    if (!reduceMotion.matches) {
      body.animate(
        [
          { opacity: 0.35, transform: "translateY(8px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 360, easing: "cubic-bezier(.16,1,.3,1)" }
      );
    }
  }
}

/* ---------- scroll chrome ---------- */
function initScrollUI() {
  const header = $("#siteHeader");
  const progress = $("#scrollProgress");
  const sections = ["collection", "philosophy", "history", "atelier", "intel", "concierge"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = $$("[data-nav]");

  const parallaxItems = $$("[data-parallax]").map((element) => ({
    element,
    speed: Number(element.dataset.parallax) || 0.06,
    section: element.closest("section")
  }));

  let ticking = false;

  const update = () => {
    const y = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
    }

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(y / max, 1) : 0;
      progress.style.width = `${ratio * 100}%`;
    }

    let currentSection = "";
    const offset = Math.min(window.innerHeight * 0.34, 260);

    sections.forEach((section) => {
      if (section.offsetTop <= y + offset) currentSection = section.id;
    });

    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${currentSection}`;
      link.classList.toggle("is-active", active);

      if (active) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (!reduceMotion.matches) {
      parallaxItems.forEach(({ element, speed, section }) => {
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (rect.bottom < -160 || rect.top > window.innerHeight + 160) return;
        const middle = rect.top + rect.height / 2 - window.innerHeight / 2;
        element.style.transform = `translate3d(0, ${-middle * speed}px, 0)`;
      });
    }

    ticking = false;
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

function initHeroMotion() {
  const hero = $(".hero");
  const media = $("#heroMedia");
  if (!hero || !media || reduceMotion.matches) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let pointerInside = false;

  if (finePointer.matches && window.innerWidth > 960) {
    hero.addEventListener(
      "pointermove",
      (event) => {
        const rect = hero.getBoundingClientRect();
        targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
        targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
        pointerInside = true;
      },
      { passive: true }
    );

    hero.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      pointerInside = false;
    });
  }

  const frame = () => {
    const y = window.scrollY || 0;
    const heroHeight = hero.offsetHeight;

    if (y < heroHeight + 200) {
      currentX += (targetX - currentX) * 0.055;
      currentY += (targetY - currentY) * 0.055;
      const scrollShift = y * 0.075;
      media.style.transform = `translate3d(${currentX.toFixed(2)}px, ${(currentY + scrollShift).toFixed(2)}px, 0)`;
    } else if (pointerInside) {
      pointerInside = false;
    }

    requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
}

/* ---------- platform keycaps ---------- */
function initKeycaps() {
  const isMac = /mac|iphone|ipad|ipod/i.test(
    navigator.platform || navigator.userAgent
  );

  $$(".keycap").forEach((keycap) => {
    keycap.textContent = isMac ? "⌘K" : "Ctrl K";
  });
}

/* ---------- magnetic buttons ---------- */
function initMagnetic() {
  if (reduceMotion.matches || !finePointer.matches) return;

  $$(".magnetic").forEach((element) => {
    const pull = 7;

    element.addEventListener(
      "pointermove",
      (event) => {
        const rect = element.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * pull;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * pull;

        element.style.setProperty("--mag-x", `${x.toFixed(2)}px`);
        element.style.setProperty("--mag-y", `${y.toFixed(2)}px`);
      },
      { passive: true }
    );

    element.addEventListener("pointerleave", () => {
      element.style.setProperty("--mag-x", "0px");
      element.style.setProperty("--mag-y", "0px");
    });
  });
}

/* ---------- compare dock occlusion ---------- */
function initDockOcclusion() {
  const dock = $("#compareDock");
  const footer = $(".footer");
  if (!dock || !footer || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const footerVisible = entries.some(
        (entry) => entry.isIntersecting && entry.intersectionRatio > 0.04
      );
      dock.classList.toggle("is-occluded", footerVisible);
    },
    { threshold: [0, 0.04, 0.18] }
  );

  observer.observe(footer);
}

/* ---------- reveals ---------- */
function initReveals() {
  const elements = $$("[data-reveal]");

  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    elements.forEach((element) => element.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -7% 0px" }
  );

  elements.forEach((element) => observer.observe(element));
}

/* ---------- intro ---------- */
function initIntro() {
  const intro = $("#intro");
  if (!intro) {
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
    return;
  }

  let seen = false;
  try {
    seen = window.sessionStorage.getItem("ferrariArchive.intro") === "seen";
  } catch {
    seen = false;
  }

  const finish = () => {
    if (state.introDone) return;
    state.introDone = true;

    intro.classList.add("is-done");
    intro.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");

    try {
      window.sessionStorage.setItem("ferrariArchive.intro", "seen");
    } catch {
      /* no-op */
    }

    window.setTimeout(() => {
      intro.hidden = true;
    }, 1150);
  };

  if (seen || reduceMotion.matches) {
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
    intro.hidden = true;
    state.introDone = true;
    return;
  }

  intro.addEventListener("click", finish);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" || event.key === "Enter") finish();
  }, { once: true });

  const started = performance.now();
  const fontsReady = document.fonts?.ready || Promise.resolve();

  fontsReady.finally(() => {
    const held = performance.now() - started;
    const remaining = Math.max(420, 1650 - held);
    window.setTimeout(finish, remaining);
  });

  window.setTimeout(finish, 2800);
}

/* ---------- boot ---------- */
function boot() {
  renderCards();
  renderFilters();
  renderFavorites();
  renderIntel();
  renderTimeline();
  renderAtelierControls();
  loadSavedBuild(state.builderId);
  updateAtelierUI(false);
  updateFavoriteUI();
  updateCompareUI();

  initUIExtras();

  applyFilters(false);
  initReveals();
  initScrollUI();
  initHeroMotion();
  initKeycaps();
  initMagnetic();
  initDockOcclusion();
  initIntro();

  const preload = () => {
    FA.models.forEach((model) => {
      const image = new Image();
      image.src = model.image;
    });
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(preload, { timeout: 2200 });
  } else {
    window.setTimeout(preload, 1100);
  }
}

document.addEventListener("DOMContentLoaded", boot);
