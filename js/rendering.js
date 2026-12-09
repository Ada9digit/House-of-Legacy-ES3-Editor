const cell = (val, t, i, f, kind = "t", label = f) => {
  const attrs = `class="ii" data-t="${t}" data-i="${i}" data-f="${f}" aria-label="${esc(label)} row ${i + 1}"`;
  if (kind === "n") return `<td><input ${attrs} type="number"></td>`.replace("type=\"number\">", `type="number" value="${esc(val)}">`);
  if (kind === "t") return `<td><input ${attrs} type="text" value="${esc(val)}"></td>`;
  if (kind === "r") return `<td><input ${attrs} type="text" value="${esc(val)}" readonly></td>`;
  const opts = OPT[kind];
  const cur = String(val);
  const extra = cur in opts ? "" : `<option value="${esc(cur)}" selected>${esc(cur)}</option>`;
  const list = Object.entries(opts)
    .map(([k, v]) => `<option value="${k}"${cur === k ? " selected" : ""}>${v}</option>`)
    .join("");
  return `<td><select ${attrs}>${extra}${list}</select></td>`;
};

function renderTable(t) {
  const el = $(TABLE_EL[t]);
  const rows = S?.[KEY[t]]?.value;
  if (!rows?.length) {
    el.innerHTML = '<p class="empty">No data. Load a save or add entries above.</p>';
    return;
  }
  const cols = COLS[t];
  const head = cols.map((c) => `<th scope="col">${esc(c[0])}</th>`).join("") + "<th scope=\"col\">Actions</th>";
  const body = rows
    .map((r, i) => {
      const g = getter(t, r);
      return `<tr>${cols.map(([label, f, k]) => cell(g(f), t, i, f, k, label)).join("")}<td><button type="button" class="del" data-a="del" data-t="${t}" data-i="${i}" aria-label="Delete row ${i + 1}">Delete</button></td></tr>`;
    })
    .join("");
  el.innerHTML = `<div class="tbl-wrap"><table><caption class="sr-only">${esc(t)} save data</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function renderGameData() {
  if (!S) return;
  $("gameForm").innerHTML = GAME_FORM.map(
    ([label, type, id]) =>
      `<div class="field"><label for="game-${id}">${label}</label><input id="game-${id}" type="${type}" data-t="game" data-f="${id}" value="${esc(gameGet(id))}"></div>`,
  ).join("");
}

function renderAll() {
  renderGameData();
  for (const t of Object.keys(KEY)) renderTable(t);
}

const btn = (a, label, cls, arg) =>
  `<button type="button" class="${cls}" data-a="${a}"${arg ? ` data-arg="${arg}"` : ""}>${label}</button>`;
const tabBody = (buttons, id) => `<div class="card"><div class="row">${buttons}</div><div id="${id}"></div></div>`;

const itemRef = `<details class="card ref"><summary>Item Reference</summary><div class="refgrid">${ITEM_REF.map(
  ([title, lines]) => `<div class="refbox"><div class="reft">${title}</div>${lines.map((l) => `<div>${l}</div>`).join("")}</div>`,
).join("")}</div></details>`;

const TABS = [
  { id: "game", label: "Game Data", html: `<div class="card"><div class="grid" id="gameForm"></div><div class="row" style="margin-top:14px">${btn("maxGame", "Max Money / Reputation / Level", "btn-max")}</div></div>` },
  { id: "member", label: "Members", html: tabBody(btn("max", "Max all stats (age 21, all 100)", "btn-max", "member"), "memberTbl") },
  { id: "spouse", label: "Spouses", html: tabBody(btn("max", "Max all spouse stats", "btn-max", "spouse"), "spouseTbl") },
  { id: "retainer", label: "Retainers", html: tabBody(btn("max", "Max retainers + zero fee", "btn-max", "retainer") + btn("addRetainer", "Add Retainer", "btn-add"), "retainerTbl") },
  { id: "inventory", label: "Inventory", html: tabBody(btn("addAllItems", `Add ALL Items (0-${MAX_ITEM_ID}, 999,999 each)`, "btn-add") + btn("addItem", "Add Custom Slot", "btn-add"), "inventoryTbl") + itemRef },
  { id: "horse", label: "Horses", html: tabBody(btn("addHorse", "Add Horse", "btn-add") + btn("max", "Max all horses (age 5, stats 99)", "btn-max", "horse"), "horseTbl") },
];

(function initLayout() {
  const tabsEl = $("tabs"), panelsEl = $("panels");
  tabsEl.innerHTML = TABS.map((t, i) =>
    `<button type="button" id="tab-${t.id}" class="tab${i ? "" : " active"}" role="tab" aria-selected="${i === 0}" aria-controls="${t.id}-pane" tabindex="${i ? -1 : 0}" data-tab="${t.id}">${t.label}</button>`,
  ).join("");
  panelsEl.innerHTML = TABS.map((t, i) =>
    `<section id="${t.id}-pane" class="pane${i ? "" : " active"}" role="tabpanel" aria-labelledby="tab-${t.id}" tabindex="0"${i ? " hidden" : ""}>${t.html}</section>`,
  ).join("");

  const setActiveTab = (id) => {
    for (const tab of tabsEl.querySelectorAll('[role="tab"]')) {
      const active = tab.dataset.tab === id;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    }
    for (const panel of panelsEl.querySelectorAll('[role="tabpanel"]')) {
      const active = panel.id === id + "-pane";
      panel.classList.toggle("active", active);
      panel.hidden = !active;
    }
  };

  tabsEl.addEventListener("click", (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (tab) setActiveTab(tab.dataset.tab);
  });

  tabsEl.addEventListener("keydown", (e) => {
    const current = e.target.closest('[role="tab"]');
    if (!current) return;
    const tabs = [...tabsEl.querySelectorAll('[role="tab"]')];
    const index = tabs.indexOf(current);
    const next = e.key === "ArrowRight" ? (index + 1) % tabs.length
      : e.key === "ArrowLeft" ? (index - 1 + tabs.length) % tabs.length
      : e.key === "Home" ? 0
      : e.key === "End" ? tabs.length - 1
      : -1;
    if (next < 0) return;
    e.preventDefault();
    setActiveTab(tabs[next].dataset.tab);
    tabs[next].focus();
  });
})();
