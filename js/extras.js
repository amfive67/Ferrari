/* =========================================================
   Ferrari Models Archive — interactions
   ========================================================= */

/* ---------- intel grid ---------- */
function renderIntel() {
  const grid = $("#intelGrid");
  if (!grid) return;

  grid.innerHTML = FA.facts
    .map(
      (fact, index) => `
      <article class="intel-card">
        <span class="intel-index">${pad2(index + 1)}</span>
        <span class="intel-label">${fact.label}</span>
        <h3 class="intel-value">${fact.value}</h3>
        <p class="intel-copy">${fact.copy}</p>
      </article>`
    )
    .join("");
}

/* ---------- heritage rail ---------- */
function renderTimeline() {
  const track = $("#timelineTrack");
  if (!track) return;

  track.innerHTML = FA.timeline
    .map(
      (item, index) => `
      <article class="timeline-item" role="listitem">
        <span class="tl-year">${item.year}</span>
        <span class="tl-index">${pad2(index + 1)}</span>
        <span class="tl-rule" aria-hidden="true"></span>
        <h3 class="tl-title">${item.title}</h3>
        <p class="tl-copy">${item.copy}</p>
      </article>`
    )
    .join("");

  track.setAttribute("role", "list");
}

function updateRail() {
  const track = $("#timelineTrack");
  const fill = $("#railProgress");
  const prev = $("#railPrev");
  const next = $("#railNext");
  if (!track) return;

  const max = track.scrollWidth - track.clientWidth;
  const ratio = max > 0 ? track.scrollLeft / max : 0;

  if (fill) fill.style.width = `${ratio * 100}%`;
  if (prev) prev.disabled = track.scrollLeft <= 2;
  if (next) next.disabled = track.scrollLeft >= max - 2;
}

function scrollRail(direction) {
  const track = $("#timelineTrack");
  if (!track) return;

  const step = Math.max(290, track.clientWidth * 0.72);
  track.scrollBy({ left: direction * step, behavior: scrollBehavior() });
}

function initRail() {
  const track = $("#timelineTrack");
  if (!track) return;

  const prev = $("#railPrev");
  const next = $("#railNext");

  prev?.addEventListener("click", () => scrollRail(-1));
  next?.addEventListener("click", () => scrollRail(1));

  let drag = null;

  track.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag = {
      x: event.clientX,
      scroll: track.scrollLeft,
      id: event.pointerId
    };
    track.classList.add("is-dragging");
    track.setPointerCapture(event.pointerId);
  });

  track.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    event.preventDefault();
    track.scrollLeft = drag.scroll - (event.clientX - drag.x);
  });

  const endDrag = (event) => {
    if (!drag || (event && event.pointerId !== drag.id)) return;
    drag = null;
    track.classList.remove("is-dragging");
  };

  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("lostpointercapture", endDrag);

  track.addEventListener("scroll", updateRail, { passive: true });

  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollRail(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollRail(-1);
    }
  });

  window.addEventListener("resize", updateRail, { passive: true });
  requestAnimationFrame(updateRail);
}

/* ---------- atelier ---------- */
function renderAtelierControls() {
  const chips = $("#modelChips");
  const swatches = $("#paintSwatches");
  const trims = $("#trimOptions");

  if (chips) {
    chips.innerHTML = FA.models
      .map(
        (model) => `
        <button class="config-chip" type="button" data-builder="${model.id}" aria-pressed="false">
          ${model.name}
        </button>`
      )
      .join("");
  }

  if (swatches) {
    swatches.innerHTML = FA.paints
      .map(
        (paint, index) => `
        <button class="swatch" type="button" data-paint="${index}" aria-pressed="false">
          <span class="swatch-dot" style="background:${paint.value}"></span>
          <span class="swatch-name">${paint.name}</span>
        </button>`
      )
      .join("");
  }

  if (trims) {
    trims.innerHTML = FA.trims
      .map(
        (trim, index) => `
        <button class="trim-option" type="button" data-trim="${index}" aria-pressed="false">
          <span class="trim-dot" style="background:${trim.value}"></span>
          <span class="trim-text"><strong>${trim.name}</strong><small>${trim.detail}</small></span>
        </button>`
      )
      .join("");
  }
}

let previewToken = 0;

function loadSavedBuild(modelId) {
  const build = state.builds[modelId];
  if (!build) return;

  const paintIndex = FA.paints.findIndex((paint) => paint.name === build.paint);
  const trimIndex = FA.trims.findIndex((trim) => trim.name === build.trim);

  if (paintIndex >= 0) state.paintIndex = paintIndex;
  if (trimIndex >= 0) state.trimIndex = trimIndex;
}

function updatePreviewImage(source, animate = true) {
  const image = $("#previewImage");
  if (!image) return;

  if (image.dataset.modelSource === source) return;
  image.dataset.modelSource = source;

  if (!animate || reduceMotion.matches) {
    image.src = source;
    image.classList.remove("is-switching");
    return;
  }

  const token = ++previewToken;
  image.classList.add("is-switching");

  const preload = new Image();
  let revealed = false;

  const reveal = () => {
    if (revealed || token !== previewToken) return;
    revealed = true;
    image.src = source;
    requestAnimationFrame(() => image.classList.remove("is-switching"));
  };

  preload.onload = reveal;
  preload.onerror = reveal;
  preload.src = source;
  window.setTimeout(reveal, 620);
}

function updateAtelierUI(animate = true) {
  const model = FA.byId[state.builderId] || FA.models[0];
  const paint = FA.paints[state.paintIndex] || FA.paints[0];
  const trim = FA.trims[state.trimIndex] || FA.trims[0];

  state.builderId = model.id;
  state.paintIndex = FA.paints.indexOf(paint);
  state.trimIndex = FA.trims.indexOf(trim);

  const preview = $(".atelier-preview");
  const name = $("#previewName");
  const family = $("#previewFamily");
  const spec = $("#previewSpec");
  const dot = $("#previewDot");
  const paintFinish = $("#paintFinish");
  const trimDetail = $("#trimDetail");
  const summary = $("#buildSummary");

  if (preview) preview.style.setProperty("--paint", paint.value);
  if (name) name.textContent = model.name;
  if (family) family.textContent = `${model.family} · ${model.year}`;
  if (spec) spec.textContent = `${paint.name} / ${trim.name}`;
  if (dot) dot.style.background = paint.value;
  if (paintFinish) paintFinish.textContent = paint.finish;
  if (trimDetail) trimDetail.textContent = trim.detail;
  if (summary) summary.textContent = `${model.name} · ${paint.name} / ${trim.name}`;

  $$("[data-builder]").forEach((button) => {
    const active = button.dataset.builder === model.id;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });

  $$("[data-paint]").forEach((button) => {
    const active = Number(button.dataset.paint) === state.paintIndex;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });

  $$("[data-trim]").forEach((button) => {
    const active = Number(button.dataset.trim) === state.trimIndex;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });

  updatePreviewImage(model.image, animate);
}

function saveBuild() {
  const model = FA.byId[state.builderId];
  const paint = FA.paints[state.paintIndex];
  const trim = FA.trims[state.trimIndex];
  if (!model || !paint || !trim) return;

  const alreadySaved = state.favorites.has(model.id);
  if (!alreadySaved) {
    state.favorites.add(model.id);
    writeStoredArray(STORE.favorites, [...state.favorites]);
  }

  state.builds[model.id] = { paint: paint.name, trim: trim.name };
  writeStoredObject(STORE.builds, state.builds);

  updateFavoriteUI();
  showToast(
    `${model.name} — ${paint.name} / ${trim.name} ${alreadySaved ? "updated in" : "saved to"} your garage.`,
    "heart"
  );
}

function resetBuild() {
  state.builderId = FA.models[0].id;
  state.paintIndex = 0;
  state.trimIndex = 0;
  updateAtelierUI();
}

function configureModel(id) {
  const model = FA.byId[id];
  if (!model) return;

  state.builderId = model.id;
  loadSavedBuild(model.id);
  updateAtelierUI();
  closeOverlay("dossierOverlay", { restore: false });

  window.setTimeout(() => {
    $("#atelier")?.scrollIntoView({ behavior: scrollBehavior() });
  }, 330);
}

/* ---------- search palette ---------- */
function openSearchPalette() {
  const input = $("#searchInput");
  if (!input) return;

  input.value = "";
  renderPalette("");
  openOverlay("searchOverlay", {
    returnFocus: document.activeElement,
    focus: "#searchInput"
  });
}

function paletteQuickActions() {
  return [
    {
      label: "Atelier configurator",
      meta: "Compose a first sketch",
      action: "nav",
      target: "#atelier",
      icon: "spark"
    },
    {
      label: "Heritage timeline",
      meta: "Eight eras, since 1947",
      action: "nav",
      target: "#history",
      icon: "route"
    },
    {
      label: "Ask the concierge",
      meta: "Archive intelligence",
      action: "nav",
      target: "#concierge",
      icon: "spark"
    },
    {
      label: "Compare shortlist",
      meta: `${state.compare.length} chassis pinned`,
      action: "compare",
      icon: "compare"
    }
  ];
}

function paletteModelTemplate(model) {
  return `
    <button class="palette-item" type="button" data-action="dossier" data-id="${model.id}">
      <img class="palette-media" src="${model.image}" alt="" loading="lazy" />
      <span class="palette-info">
        <span class="palette-name">${model.name}</span>
        <span class="palette-meta">${model.family} · ${model.year} · ${model.engine}</span>
      </span>
      <span class="palette-power">${model.power}</span>
      <span class="palette-arrow"><svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg></span>
    </button>`;
}

function paletteQuickTemplate(item) {
  return `
    <button class="palette-item" type="button" data-action="${item.action}" ${item.target ? `data-target="${item.target}"` : ""}>
      <span class="palette-icon"><svg class="icon" aria-hidden="true"><use href="#i-${item.icon}"></use></svg></span>
      <span class="palette-info">
        <span class="palette-name">${item.label}</span>
        <span class="palette-meta">${item.meta}</span>
      </span>
      <span class="palette-arrow"><svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg></span>
    </button>`;
}

function renderPalette(query) {
  const results = $("#searchResults");
  if (!results) return;

  const text = query.trim().toLowerCase();
  const quickActions = paletteQuickActions();
  const quickHits = text
    ? quickActions.filter((item) =>
        `${item.label} ${item.meta}`.toLowerCase().includes(text)
      )
    : quickActions;

  const modelHits = text
    ? FA.models.filter((model) =>
        `${model.name} ${model.family} ${model.year} ${model.engine} ${model.tag}`
          .toLowerCase()
          .includes(text)
      )
    : FA.models.slice(0, 5);

  let html = "";

  if (quickHits.length) {
    html += `
      <div class="palette-group">
        <div class="palette-group-label">${text ? "Sections" : "Quick access"}</div>
        ${quickHits.map(paletteQuickTemplate).join("")}
      </div>`;
  }

  if (modelHits.length) {
    html += `
      <div class="palette-group">
        <div class="palette-group-label">${text ? `Chassis · ${modelHits.length} found` : "Featured chassis"}</div>
        ${modelHits.map(paletteModelTemplate).join("")}
      </div>`;
  }

  if (!html) {
    html = `
      <div class="palette-empty">
        <h3>No chassis matched.</h3>
        <p>Try a model name, a family such as “Icona”, or an era like “2024”.</p>
      </div>`;
  }

  results.innerHTML = html;
  state.paletteItems = $$(".palette-item", results);
  state.paletteIndex = -1;
}

function setPaletteActive(index) {
  const items = state.paletteItems;
  if (!items.length) return;

  state.paletteIndex = ((index % items.length) + items.length) % items.length;

  items.forEach((item, itemIndex) => {
    item.classList.toggle("is-active", itemIndex === state.paletteIndex);
  });

  items[state.paletteIndex]?.scrollIntoView({ block: "nearest" });
}

function activatePaletteItem(item) {
  if (!item) return;

  const action = item.dataset.action;

  if (action === "dossier") {
    showDossier(item.dataset.id, $("#searchTrigger"));
    return;
  }

  if (action === "compare") {
    closeOverlay("searchOverlay", { restore: false });
    window.setTimeout(openCompare, 180);
    return;
  }

  if (action === "nav") {
    const target = item.dataset.target;
    closeOverlay("searchOverlay", { restore: false });
    window.setTimeout(() => {
      document.querySelector(target)?.scrollIntoView({
        behavior: scrollBehavior()
      });
    }, 80);
  }
}

function initSearch() {
  const input = $("#searchInput");
  const results = $("#searchResults");

  input?.addEventListener("input", () => {
    renderPalette(input.value);
  });

  input?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setPaletteActive(state.paletteIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setPaletteActive(state.paletteIndex - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item =
        state.paletteItems[state.paletteIndex] || state.paletteItems[0];
      activatePaletteItem(item);
    }
  });

  results?.addEventListener("click", (event) => {
    const item = event.target.closest(".palette-item");
    if (item) activatePaletteItem(item);
  });
}

/* ---------- mobile menu ---------- */
function toggleMobileMenu(force) {
  const menu = $("#mobileMenu");
  const button = $("#menuBtn");
  if (!menu || !button) return;

  state.menuOpen =
    typeof force === "boolean" ? force : !state.menuOpen;

  menu.classList.toggle("is-open", state.menuOpen);
  menu.setAttribute("aria-hidden", String(!state.menuOpen));
  button.setAttribute("aria-expanded", String(state.menuOpen));
  button.setAttribute(
    "aria-label",
    state.menuOpen ? "Close menu" : "Open menu"
  );

  syncBodyLock();
}

/* ---------- concierge ---------- */
function appendChatMessage(role, text) {
  const body = $("#chatBody");
  if (!body) return null;

  const message = document.createElement("div");
  message.className = `chat-msg chat-msg--${role}`;
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  message.append(paragraph);
  body.append(message);

  window.requestAnimationFrame(() => {
    body.scrollTop = body.scrollHeight;
  });

  return message;
}

function syncChatButton() {
  const input = $("#chatInput");
  const button = $("#chatSend");
  if (!input || !button) return;
  button.disabled = state.chatBusy || input.value.trim().length === 0;
}

function composeChatAnswer(raw) {
  const q = raw
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/\s+/g, " ")
    .trim();

  if (!q) return fallbackChatAnswer();

  if (/^(ciao|hello|hi|hey|salve|buongiorno)\b/.test(q)) {
    return "Ciao. I can walk you through any of the twelve chassis in this archive — performance, positioning, comparisons, price indications, or the heritage behind the badge. What would you like to know?";
  }

  if (/(thank|thanks|grazie)/.test(q)) {
    return "Prego. The archive is here whenever you want to look at another chassis.";
  }

  const pair = extractComparePair(q);
  if (pair) return compareChatAnswer(pair[0], pair[1]);

  const mentioned = modelsMentioned(q);

  if (/(touring|tour|daily|comfort|everyday|family|practical|grand tour|four seats|4 seats)/.test(q)) {
    return "For touring, I would start with the Roma Spider or the 12Cilindri.\n\nThe Roma Spider is the open-air grand tourer: 620 cv, a fabric roof and 3.4 s to 100 km/h. The 12Cilindri is the newer V12 statement — 830 cv, front-engined, and quoted above 340 km/h. If you need four usable seats, the Purosangue is the archive's four-door V12 outlier.\n\nThe Portofino M is the previous-generation daily GT if you are shopping the pre-owned route. Want me to compare two of them?";
  }

  if (/(track|circuit|corsa|lap|racetrack|race track)/.test(q)) {
    return "For a track-first brief, look at the SF90 XX Stradale: 1,030 cv, 2.3 s to 100 km/h and the most aggressive aero in the archive.\n\nThe 812 Competizione is the naturally aspirated V12 alternative at 830 cv, while the Daytona SP3 wraps a 6.5L V12 in the Icona body. All figures here are indicative.";
  }

  if (/(sound|engine note|exhaust note|noise)/.test(q)) {
    return "The naturally aspirated V12s carry the deepest voice in this archive: the 12Cilindri (830 cv), 812 Competizione (830 cv), Daytona SP3 (840 cv) and Monza SP2 (810 cv).\n\nThe Monza has no roof or windscreen, so it is the least filtered version of the experience.";
  }

  if (/(fastest|quickest|most powerful|highest power|0-100|0–100|zero to sixty)/.test(q)) {
    return "The quickest chassis here is the SF90 XX Stradale — 1,030 cv and 0–100 km/h in 2.3 s. The SF90 Spider follows at 2.5 s; the 12Cilindri, 296 GTB/GTS and F8 Tributo are all quoted at 2.9 s.\n\nFor top speed, the 12Cilindri, 812 Competizione and Daytona SP3 are each listed above 340 km/h. Want a two-car comparison?";
  }

  if (/(\bsuv\b|four-door|four door)/.test(q) || q.includes("purosangue")) {
    return "The Purosangue is Ferrari's four-door, four-seat V12 — 725 cv, all-wheel drive and 3.3 s to 100 km/h. Ferrari deliberately avoids calling it an SUV, and the archive keeps it in its own “Four-door V12” family.\n\nIt is the most practical shape here without leaving the V12 behind.";
  }

  if (/\bv12\b/.test(q) && !mentioned.length) {
    const v12s = FA.models.filter((model) => model.engine.includes("V12"));
    return (
      "The V12 lineage in this archive:\n\n" +
      v12s.map((model) => `• ${model.name} — ${model.power}`).join("\n") +
      "\n\nAll are naturally aspirated. The Purosangue is the four-door; the Monza SP2 is the open barchetta; the Daytona SP3 is the limited Icona car."
    );
  }

  if (/(hybrid|electric|plug-in|electrified)/.test(q)) {
    return "Four hybrid chassis sit in the archive:\n\n• 296 GTB — 830 cv, 3.0L V6 + e-motor\n• 296 GTS — 830 cv, 3.0L V6 + e-motor\n• SF90 Spider — 1,000 cv, 4.0L V8 + e-motors\n• SF90 XX Stradale — 1,030 cv, 4.0L V8 + e-motors\n\nThe 296s are rear-wheel drive; the SF90s add all-wheel drive. None are fully electric.";
  }

  if (/(cheap|afford|price|cost|how much|expensive|budget)/.test(q)) {
    if (mentioned.length === 1) {
      return `${mentioned[0].name} is listed at ${mentioned[0].price} in this archive.\n\nFor context, the most accessible entry here is the Portofino M at €206,000 est., while the most exclusive is the Daytona SP3 at €2,000,000 est. These are editorial indications — not a Ferrari price list.`;
    }
    return priceChatAnswer();
  }

  if (/(founded|history|heritage|enzo|1947|scuderia|formula 1|formula one|\bf1\b)/.test(q)) {
    return "Ferrari's road-car story starts in 1947 with the 125 S, built in Maranello under Enzo Ferrari. Scuderia Ferrari came earlier, and the race team is the only one to have contested every Formula 1 World Championship since 1950.\n\nThe archive timeline runs from the 125 S through the 250 GTO, F40, LaFerrari and 12Cilindri.";
  }

  if (/(mean|meaning|stands for|what does)/.test(q)) {
    if (q.includes("12cilindri") || q.includes("12 cilindri")) {
      return "“12Cilindri” is Italian for “12 cylinders.” It names the 830 cv naturally aspirated V12 at the heart of the car — a deliberate link to Ferrari's front-engined grand-tourer lineage.";
    }
    if (q.includes("296")) {
      return "The 296 name combines its 2.9-litre displacement with its six cylinders. Under the body is a 2,992 cc twin-turbo V6 paired with an electric motor — the first six-cylinder road Ferrari since the Dino era.";
    }
    if (q.includes("sf90")) {
      return "SF90 stands for Scuderia Ferrari 90, marking 90 years since the founding of Scuderia Ferrari in 1929. Here it sits on two cars: the SF90 Spider and the more extreme SF90 XX Stradale.";
    }
  }

  if (/(configure|atelier|custom|tailor|personaliz|paint|cabin|spec it)/.test(q)) {
    return "The Atelier section is this archive's lightweight configurator: choose a chassis, an exterior paint and an interior trim, then save the sketch to your garage.\n\nIt is a design moodboard, not a factory order form.";
  }

  if (mentioned.length === 1) return modelChatAnswer(mentioned[0]);

  if (mentioned.length > 1) {
    return `I found ${mentioned.length} chassis in that question: ${mentioned
      .map((model) => model.name)
      .join(", ")}.\n\nAsk me to compare two by name — for example: “Compare the ${mentioned[0].name} and ${mentioned[1].name}.”`;
  }

  if (q.includes("ferrari")) {
    return "This archive indexes twelve Ferrari road cars across five families — Sports Car, Grand Tourer, Special Series, Icona and Four-door V12.\n\nAsk me for a specification, a comparison, a price indication or a piece of heritage, and I will keep the answer inside this collection.";
  }

  return fallbackChatAnswer();
}

function modelsMentioned(text) {
  const q = text.toLowerCase().replace(/[’]/g, "'");

  return FA.models.filter((model) => {
    const name = model.name.toLowerCase();
    if (q.includes(name)) return true;
    if (q.includes(model.id.toLowerCase())) return true;
    const firstName = name.split(" ")[0];
    return firstName.length >= 2 && q.includes(firstName);
  });
}

function findModelFromPart(part) {
  const text = String(part)
    .toLowerCase()
    .replace(/[?.!,;:]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return (
    FA.models.find((model) => text.includes(model.name.toLowerCase())) ||
    FA.models.find((model) => text.includes(model.id.toLowerCase())) ||
    FA.models.find((model) => {
      const firstName = model.name.toLowerCase().split(" ")[0];
      return firstName.length >= 2 && text.includes(firstName);
    }) ||
    null
  );
}

function extractComparePair(text) {
  const patterns = [
    /compare(?: the)? (.+?) (?:and|vs\.?|versus|with) (.+)/i,
    /difference(?:s)? between (.+?) and (.+)/i,
    /(.+?) (?:vs\.?|versus) (.+)/i
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (!match) continue;

    const first = findModelFromPart(match[1]);
    const second = findModelFromPart(match[2]);

    if (first && second && first.id !== second.id) {
      return [first, second];
    }
  }

  return null;
}

function compareChatAnswer(first, second) {
  const quickFirst = FA.parseNumeric(first.zeroToSixty);
  const quickSecond = FA.parseNumeric(second.zeroToSixty);
  const powerFirst = FA.parseNumeric(first.power);
  const powerSecond = FA.parseNumeric(second.power);

  const notes = [];

  if (quickFirst !== quickSecond) {
    const quicker = quickFirst < quickSecond ? first : second;
    notes.push(
      `${quicker.name} is the quicker to 100 km/h (${quicker.zeroToSixty}).`
    );
  }

  if (powerFirst !== powerSecond) {
    const stronger = powerFirst > powerSecond ? first : second;
    notes.push(`${stronger.name} lists more power (${stronger.power}).`);
  }

  return `Comparing the ${first.name} and the ${second.name}:\n\n• Power — ${first.power} vs ${second.power}\n• 0–100 km/h — ${first.zeroToSixty} vs ${second.zeroToSixty}\n• Top speed — ${first.topSpeed} vs ${second.topSpeed}\n• Engine — ${first.engine} vs ${second.engine}\n• Drivetrain — ${first.drivetrain} vs ${second.drivetrain}\n• Indicative price — ${first.price} vs ${second.price}\n\n${notes.join(" ")}\n\n${first.name}: ${first.blurb}\n${second.name}: ${second.blurb}\n\nArchive note: figures are indicative.`;
}

function modelChatAnswer(model) {
  return `${model.name} — ${model.family}, ${model.year}\n\n${model.blurb}\n\nPower: ${model.power}\n0–100 km/h: ${model.zeroToSixty}\nTop speed: ${model.topSpeed}\nEngine: ${model.engine}\nDrivetrain: ${model.drivetrain}\nDry weight: ${model.weight}\nIndicative price: ${model.price}\n\nWould you like to compare it with another chassis?`;
}

function priceChatAnswer() {
  const sorted = [...FA.models].sort(
    (a, b) => FA.parseNumeric(a.price) - FA.parseNumeric(b.price)
  );
  const lowest = sorted.slice(0, 3);
  const highest = sorted[sorted.length - 1];

  return (
    "Indicative price ladder in this archive:\n\n" +
    lowest
      .map((model) => `• ${model.name} — ${model.price}`)
      .join("\n") +
    `\n\nThe most exclusive entry is the ${highest.name} at ${highest.price}. These are editorial indications, not a Ferrari price list.`
  );
}

function fallbackChatAnswer() {
  return "I can help with the twelve chassis in this archive — specifications, positioning, comparisons, price indications and Ferrari heritage.\n\nTry: “Compare the 296 GTB and SF90 Spider”, “Which Ferrari is best for touring?”, or “What does SF90 mean?”";
}

function sendChatMessage() {
  const input = $("#chatInput");
  const body = $("#chatBody");
  if (!input || !body || state.chatBusy) return;

  const text = input.value.trim();
  if (!text) return;

  appendChatMessage("user", text);
  input.value = "";
  state.chatBusy = true;
  syncChatButton();

  const typing = document.createElement("div");
  typing.className = "chat-typing";
  typing.innerHTML =
    '<span>Checking the archive</span><span class="typing-dots" aria-label="Assistant is typing"><i></i><i></i><i></i></span>';
  body.append(typing);
  window.requestAnimationFrame(() => {
    body.scrollTop = body.scrollHeight;
  });

  if (window.innerWidth < 1100) {
    $(".chat")?.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
  }

  const delay = reduceMotion.matches ? 260 : 760 + Math.random() * 520;

  window.setTimeout(() => {
    typing.remove();
    appendChatMessage("assistant", composeChatAnswer(text));
    state.chatBusy = false;
    syncChatButton();
  }, delay);
}

function useChatPrompt(prompt) {
  const input = $("#chatInput");
  if (!input || state.chatBusy) return;

  input.value = prompt;
  syncChatButton();
  sendChatMessage();
}

/* ---------- focus trap ---------- */
function trapFocus(event, container) {
  if (!container) return;

  const focusable = $$(
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    container
  ).filter(
    (element) =>
      element.offsetParent !== null &&
      !element.hasAttribute("hidden") &&
      getComputedStyle(element).visibility !== "hidden"
  );

  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;

  if (event.shiftKey) {
    if (active === first || !container.contains(active)) {
      event.preventDefault();
      last.focus();
    }
  } else if (active === last || !container.contains(active)) {
    event.preventDefault();
    first.focus();
  }
}

/* ---------- event wiring ---------- */
function initUIExtras() {
  const grid = $("#modelGrid");

  grid?.addEventListener("pointermove", (event) => {
    const card = event.target.closest(".model-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });

  document.addEventListener("click", (event) => {
    const closer = event.target.closest("[data-close-overlay]");
    if (closer) {
      const href = closer.getAttribute("href");
      closeOverlay(closer.getAttribute("data-close-overlay"));

      if (href && href.startsWith("#")) {
        window.setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({
            behavior: scrollBehavior()
          });
        }, 100);
      }
      return;
    }

    const dossier = event.target.closest("[data-dossier]");
    if (dossier) {
      event.preventDefault();
      showDossier(dossier.dataset.dossier, dossier);
      return;
    }

    const favorite = event.target.closest("[data-fav]");
    if (favorite) {
      event.preventDefault();
      toggleFavorite(favorite.dataset.fav);
      return;
    }

    const removeFavorite = event.target.closest("[data-remove-fav]");
    if (removeFavorite) {
      event.preventDefault();
      toggleFavorite(removeFavorite.dataset.removeFav);
      return;
    }

    const compare = event.target.closest("[data-compare]");
    if (compare) {
      event.preventDefault();
      toggleCompare(compare.dataset.compare);
      return;
    }

    const removeCompare = event.target.closest("[data-remove-compare]");
    if (removeCompare) {
      event.preventDefault();
      toggleCompare(removeCompare.dataset.removeCompare);
      return;
    }

    const filter = event.target.closest("[data-filter]");
    if (filter) {
      state.filter = filter.dataset.filter;
      updateFilterPills();
      applyFilters();
      return;
    }

    const builder = event.target.closest("[data-builder]");
    if (builder) {
      state.builderId = builder.dataset.builder;
      loadSavedBuild(state.builderId);
      updateAtelierUI();
      return;
    }

    const paint = event.target.closest("[data-paint]");
    if (paint) {
      state.paintIndex = Number(paint.dataset.paint);
      updateAtelierUI();
      return;
    }

    const trim = event.target.closest("[data-trim]");
    if (trim) {
      state.trimIndex = Number(trim.dataset.trim);
      updateAtelierUI();
      return;
    }

    const prompt = event.target.closest("[data-prompt]");
    if (prompt) {
      useChatPrompt(prompt.dataset.prompt);
      return;
    }

    const openSearch = event.target.closest("[data-open-search]");
    if (openSearch) {
      toggleMobileMenu(false);
      window.setTimeout(openSearchPalette, 120);
    }
  });

  $("#searchTrigger")?.addEventListener("click", openSearchPalette);

  $("#favoritesTrigger")?.addEventListener("click", () => {
    renderFavorites();
    openOverlay("favoritesOverlay", {
      returnFocus: $("#favoritesTrigger"),
      focus: ".panel-close"
    });
  });

  $("#compareTrigger")?.addEventListener("click", openCompare);
  $("#menuBtn")?.addEventListener("click", () => toggleMobileMenu());

  $$(".mobile-nav a").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const target = link.getAttribute("href");
      toggleMobileMenu(false);
      window.setTimeout(() => {
        document.querySelector(target)?.scrollIntoView({
          behavior: scrollBehavior()
        });
      }, 80);
    });
  });

  $("#filterSearch")?.addEventListener("input", (event) => {
    state.query = event.target.value;
    applyFilters();
  });

  $("#resetFilters")?.addEventListener("click", resetFilters);

  $("#dossierSave")?.addEventListener("click", () => {
    if (state.currentModelId) toggleFavorite(state.currentModelId);
  });

  $("#dossierCompare")?.addEventListener("click", () => {
    if (state.currentModelId) toggleCompare(state.currentModelId);
  });

  $("#dossierConfigure")?.addEventListener("click", () => {
    if (state.currentModelId) configureModel(state.currentModelId);
  });

  $("#dossierPrev")?.addEventListener("click", () => stepDossier(-1));
  $("#dossierNext")?.addEventListener("click", () => stepDossier(1));

  $("#galleryPrev")?.addEventListener("click", () =>
    setGalleryView(state.galleryIndex - 1)
  );

  $("#galleryNext")?.addEventListener("click", () =>
    setGalleryView(state.galleryIndex + 1)
  );

  $("#dossierThumbs")?.addEventListener("click", (event) => {
    const thumb = event.target.closest("[data-gallery]");
    if (thumb) setGalleryView(Number(thumb.dataset.gallery));
  });

  $("#dockOpen")?.addEventListener("click", openCompare);

  $("#dockClear")?.addEventListener("click", () => {
    state.compare = [];
    updateCompareUI();
    showToast("Shortlist cleared.", "x");
  });

  $("#compareAdd")?.addEventListener("click", () => {
    closeOverlay("compareOverlay", { restore: false });
    window.setTimeout(() => {
      $("#collection")?.scrollIntoView({ behavior: scrollBehavior() });
    }, 120);
    showToast("Select up to three chassis with the compare buttons.", "compare");
  });

  $("#compareClear")?.addEventListener("click", () => {
    state.compare = [];
    updateCompareUI();
    showToast("Shortlist cleared.", "x");
  });

  $("#clearFavorites")?.addEventListener("click", clearFavorites);

  $("#saveBuild")?.addEventListener("click", saveBuild);
  $("#resetBuild")?.addEventListener("click", resetBuild);

  const chatForm = $("#chatForm");
  const chatInput = $("#chatInput");

  chatForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    sendChatMessage();
  });

  chatInput?.addEventListener("input", syncChatButton);
  chatInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendChatMessage();
    }
  });

  $("#toTop")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  });

  initSearch();
  initRail();
  syncChatButton();

  document.addEventListener("keydown", (event) => {
    const topOverlay =
      state.openOverlays[state.openOverlays.length - 1] || null;

    if (event.key === "Escape") {
      if (topOverlay) {
        event.preventDefault();
        closeOverlay(topOverlay);
        return;
      }
      if (state.menuOpen) {
        event.preventDefault();
        toggleMobileMenu(false);
        return;
      }
    }

    if (event.key === "Tab") {
      if (topOverlay) {
        trapFocus(event, document.getElementById(topOverlay));
      } else if (state.menuOpen) {
        trapFocus(event, $("#mobileMenu"));
      }
      return;
    }

    const typing =
      event.target instanceof HTMLElement &&
      event.target.closest('input, textarea, select, [contenteditable="true"]');

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (!topOverlay) openSearchPalette();
      return;
    }

    if (event.key === "/" && !typing && !topOverlay && !state.menuOpen) {
      event.preventDefault();
      openSearchPalette();
      return;
    }

    if (topOverlay === "dossierOverlay" && !typing) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setGalleryView(state.galleryIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setGalleryView(state.galleryIndex + 1);
      }
    }
  });
}
