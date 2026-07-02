/* ═══════════════════════════════════════════
   WoXia v3 — Dark Glass Edition
   ═══════════════════════════════════════════ */

const STORAGE_KEY = "woxia.entries.v1";
const state = { entries: [], currentDate: todayISO(), view: "write" };

/* ── Daily Quotes (31 for each day) ─────── */

const QUOTES = [
  "今天做别人不愿做的事，明天做别人做不到的事。",
  "工作不是生活的全部，但它是让生活更好的燃料。",
  "焦虑的反面是具体。把今天写下来，它就不可怕了。",
  "每一天的记录，都是对未来的自己说的话。",
  "不要着急，最好的总会在不经意间出现。",
  "你今天付出的每一分钟，都在雕刻未来的模样。",
  "哪怕只推进了一小步，也是前进的方向。",
  "专注不在于做更多，而在于做更少但更好。",
  "清晰是一种力量。写下它，你就拥有了它。",
  "你不是在浪费时间，你只是在找到对的节奏。",
  "每一次收束，都是对自己一天的温柔确认。",
  "比昨天进步一点点，就值得为自己鼓掌。",
  "复盘不是为了挑剔自己，是为了更好地出发。",
  "真正的成长，藏在日复一日的微小坚持里。",
  "先完成，再完美。今天的记录就是最好的素材。",
  "照顾好自己，才能更好地照顾工作。",
  "所有伟大的项目，都是从一行行日志开始的。",
  "时间花在哪里，结果就长在哪里。",
  "身体和灵魂，总要有一个在今天被记录。",
  "你的工作，值得被认真对待和记录。",
  "不要用忙碌掩盖方向。停下来，看一看。",
  "今天是普通的一天，也是独一无二的一天。",
  "做真实的记录，比做漂亮的记录更重要。",
  "休息不是偷懒，是下一次冲刺的起跑线。",
  "解决问题最好的方法，是先把问题写清楚。",
  "与其焦虑明天，不如认真写完今天。",
  "日志是给自己的情书，也是给未来的地图。",
  "效率不在于速度，在于不做多余的事。",
  "每一天都是你余生的第一天，认真过。",
  "好的工作习惯，是对自己最深层的善意。",
  "记录让时间有了形状，让努力有了痕迹。",
];

/* ── Monthly Greetings ───────────────────── */

const MONTHLY_GREETINGS = {
  0: "新年伊始，愿这一年温柔而坚定。",
  1: "回家过年，也要记得好好爱自己。",
  2: "三月春风，万物复苏，你也一样。",
  3: "人间四月天，适合重新出发。",
  4: "五月是努力的好季节，加油。",
  5: "年中将至，一切才刚刚开始。",
  6: "盛夏光年，热烈而清醒地生活。",
  7: "八月未央，保持热爱奔赴山海。",
  8: "秋天是收获的季节，也是沉淀的时光。",
  9: "金秋十月，值得被认真对待。",
  10: "入冬之前，把想做的事都做完吧。",
  11: "一年的尾声，谢谢你一直坚持。",
};

/* ── DOM Refs ────────────────────────────── */

const el = {
  form: q("#logForm"),
  logDate: q("#logDate"),
  energy: q("#energyInput"),
  focus: q("#focusInput"),
  hours: q("#hoursInput"),
  taskList: q("#taskList"),
  outcomes: q("#outcomesInput"),
  blockers: q("#blockersInput"),
  reflection: q("#reflectionInput"),
  tomorrow: q("#tomorrowInput"),
  deleteBtn: q("#deleteBtn"),
  addTaskBtn: q("#addTaskBtn"),
  taskTemplate: q("#taskTemplate"),
  recentList: q("#recentList"),
  archiveList: q("#archiveList"),
  searchInput: q("#searchInput"),
  tagFilter: q("#tagFilter"),
  rangeSelect: q("#rangeSelect"),
  barChart: q("#barChart"),
  heatmapGrid: q("#heatmapGrid"),
  tagChart: q("#tagChart"),
  insightStrip: q("#insightStrip"),
  toast: q("#toast"),
  bgImage: q("#bgImage"),
  dailyQuote: q("#dailyQuote"),
  streakBadge: q("#streakBadge"),
  saveBtn: q("#saveBtn"),
};

/* ── Init ────────────────────────────────── */

init();

function init() {
  state.entries = loadEntries();
  setTimeAwareness();
  loadBackground();
  loadDailyQuote();
  q("#todayLabel").textContent = todayISO();
  q("#weekdayLabel").textContent = weekdayCN();
  el.logDate.value = state.currentDate;
  bindEvents();
  loadEntry(state.currentDate);
  renderAll();
}

/* ── Background Image ────────────────────── */

function loadBackground() {
  const seed = dateSeed(todayISO());
  const url = `https://picsum.photos/seed/${seed}/1920/1080`;
  const img = el.bgImage;
  img.src = url + "?random=" + seed;
  img.onload = () => img.classList.add("loaded");
  img.onerror = () => { img.style.display = "none"; };
}

/* ── Daily Quote ─────────────────────────── */

function loadDailyQuote() {
  const d = new Date();
  const idx = d.getDate() % QUOTES.length;
  const greeting = MONTHLY_GREETINGS[d.getMonth()];
  const isFirst = d.getDate() === 1;
  el.dailyQuote.querySelector("p").textContent = QUOTES[idx];
}

/* ── Time Awareness ──────────────────────── */

function setTimeAwareness() {
  const h = new Date().getHours();
  const body = document.body;
  body.classList.remove("morning", "daytime", "evening", "night");
  if (h >= 5 && h < 11) body.classList.add("morning");
  else if (h >= 11 && h < 17) body.classList.add("daytime");
  else if (h >= 17 && h < 21) body.classList.add("evening");
  else body.classList.add("night");

  /* Refresh every 30 minutes */
  clearTimeout(setTimeAwareness._t);
  setTimeAwareness._t = setTimeout(setTimeAwareness, 30 * 60 * 1000);
}

/* ── Event Binding ───────────────────────── */

function bindEvents() {
  qa(".tab-button").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
  el.logDate.addEventListener("change", () => { state.currentDate = el.logDate.value; loadEntry(state.currentDate); });
  el.addTaskBtn.addEventListener("click", () => addTaskRow());
  el.form.addEventListener("submit", saveCurrentEntry);
  el.deleteBtn.addEventListener("click", deleteCurrentEntry);
  q("#newTodayBtn").addEventListener("click", goToday);
  el.searchInput.addEventListener("input", renderArchive);
  el.tagFilter.addEventListener("change", renderArchive);
  el.rangeSelect.addEventListener("change", renderReview);
  q("#exportJsonBtn").addEventListener("click", exportJson);
  q("#exportCsvBtn").addEventListener("click", exportCsv);
  q("#importInput").addEventListener("change", importJson);

  /* Keyboard: Cmd/Ctrl+S */
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "s") {
      e.preventDefault();
      if (state.view === "write") saveCurrentEntry(e);
    }
  });
}

/* ── View Switching ──────────────────────── */

function switchView(view) {
  state.view = view;
  qa(".tab-button").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  qa(".view").forEach((s) => s.classList.toggle("active", s.id === `${view}View`));
  if (view === "review") renderReview();
  if (view === "archive") renderArchive();
}

function goToday() {
  state.currentDate = todayISO();
  el.logDate.value = state.currentDate;
  loadEntry(state.currentDate);
  switchView("write");
}

/* ── CRUD ────────────────────────────────── */

function saveCurrentEntry(e) {
  e.preventDefault();
  const entry = readForm();
  const i = state.entries.findIndex((x) => x.date === entry.date);
  if (i >= 0) state.entries[i] = entry;
  else state.entries.push(entry);
  state.entries.sort((a, b) => b.date.localeCompare(a.date));
  persist();
  renderAll();
  saveAnimation();
  toast("日志已保存");
}

function deleteCurrentEntry() {
  const n = state.entries.length;
  state.entries = state.entries.filter((x) => x.date !== el.logDate.value);
  if (state.entries.length === n) return toast("这天还没有日志");
  persist();
  clearForm(el.logDate.value);
  renderAll();
  toast("日志已删除");
}

function readForm() {
  return {
    date: el.logDate.value,
    energy: el.energy.value,
    focus: Number(el.focus.value),
    hours: Number(el.hours.value || 0),
    tasks: [...el.taskList.querySelectorAll(".task-item")]
      .map((r) => ({
        status: r.querySelector(".task-status").value,
        title: r.querySelector(".task-title").value.trim(),
        category: r.querySelector(".task-category").value,
        time: Number(r.querySelector(".task-time").value || 0),
      }))
      .filter((t) => t.title),
    outcomes: el.outcomes.value.trim(),
    blockers: el.blockers.value.trim(),
    reflection: el.reflection.value.trim(),
    tomorrow: el.tomorrow.value.trim(),
    tags: [...qa('input[name="tags"]:checked')].map((i) => i.value),
    updatedAt: new Date().toISOString(),
  };
}

function loadEntry(date) {
  const entry = state.entries.find((x) => x.date === date);
  if (!entry) return clearForm(date);
  el.energy.value = entry.energy || "中";
  el.focus.value = entry.focus || 4;
  el.hours.value = entry.hours || 0;
  el.outcomes.value = entry.outcomes || "";
  el.blockers.value = entry.blockers || "";
  el.reflection.value = entry.reflection || "";
  el.tomorrow.value = entry.tomorrow || "";
  qa('input[name="tags"]').forEach((i) => { i.checked = (entry.tags || []).includes(i.value); });
  el.taskList.innerHTML = "";
  (entry.tasks || []).forEach(addTaskRow);
  if (!entry.tasks?.length) addTaskRow();
}

function clearForm(date) {
  el.logDate.value = date;
  el.energy.value = "中";
  el.focus.value = 4;
  el.hours.value = 8;
  el.outcomes.value = "";
  el.blockers.value = "";
  el.reflection.value = "";
  el.tomorrow.value = "";
  qa('input[name="tags"]').forEach((i) => { i.checked = false; });
  el.taskList.innerHTML = "";
  addTaskRow();
}

function saveAnimation() {
  /* Flash card border */
  el.form.classList.add("flash-save");
  setTimeout(() => el.form.classList.remove("flash-save"), 800);

  /* Button checkmark */
  el.saveBtn.classList.add("save-success");
  setTimeout(() => el.saveBtn.classList.remove("save-success"), 1200);
}

/* ── Task Row ────────────────────────────── */

function addTaskRow(task = {}) {
  const row = el.taskTemplate.content.firstElementChild.cloneNode(true);
  row.querySelector(".task-status").value = task.status || "done";
  row.querySelector(".task-title").value = task.title || "";
  row.querySelector(".task-category").value = task.category || "项目";
  row.querySelector(".task-time").value = task.time || "";
  row.querySelector(".remove-task").addEventListener("click", () => {
    row.style.opacity = "0";
    row.style.transform = "translateX(-12px)";
    row.style.transition = "all 0.2s ease";
    setTimeout(() => { row.remove(); if (!el.taskList.children.length) addTaskRow(); }, 200);
  });
  el.taskList.appendChild(row);
  setTimeout(() => row.querySelector(".task-title")?.focus(), 50);
}

/* ── Render All ──────────────────────────── */

function renderAll() {
  renderStats();
  renderRecent();
  renderTagFilter();
  renderReview();
  renderArchive();
}

/* ── Stats ───────────────────────────────── */

function renderStats() {
  const now = new Date();
  const ws = new Date(now);
  ws.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const weekEntries = state.entries.filter((e) => new Date(`${e.date}T00:00:00`) >= stripTime(ws));
  const th = state.entries.reduce((s, e) => s + Number(e.hours || 0), 0);
  const dc = state.entries.flatMap((e) => e.tasks || []).filter((t) => t.status === "done").length;
  q("#weekCount").textContent = weekEntries.length;
  const streak = calcStreak();
  q("#streakCount").textContent = streak;
  q("#totalHours").textContent = fmtNum(th);
  q("#doneCount").textContent = dc;

  /* Streak badge */
  if (streak >= 3) {
    el.streakBadge.style.display = "inline-flex";
    el.streakBadge.textContent = `🔥 连续 ${streak} 天`;
  } else {
    el.streakBadge.style.display = "none";
  }
}

function renderRecent() {
  const items = state.entries.slice(0, 5);
  el.recentList.innerHTML = items.length
    ? items.map((e) => `<button class="recent-item" data-date="${e.date}">
        <strong>${fmtDate(e.date)}</strong>
        <span class="log-card-meta">${(e.tasks || []).length} 项 · ${fmtNum(e.hours || 0)}h · ${e.energy || "中"}精力</span>
      </button>`).join("")
    : '<div class="empty-state">还没有记录，开始写下今天的工作吧</div>';
  el.recentList.querySelectorAll(".recent-item").forEach((it) => {
    it.addEventListener("click", () => { state.currentDate = it.dataset.date; el.logDate.value = state.currentDate; loadEntry(state.currentDate); switchView("write"); });
  });
}

/* ── Review + Heatmap ────────────────────── */

function renderReview() {
  const range = Number(el.rangeSelect.value || 30);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - range + 1);
  const entries = state.entries
    .filter((e) => new Date(`${e.date}T00:00:00`) >= stripTime(cutoff))
    .sort((a, b) => a.date.localeCompare(b.date));
  const mx = Math.max(1, ...entries.map((e) => Number(e.hours || 0)));

  /* Bar chart */
  if (entries.length) {
    el.barChart.innerHTML = entries.map((e) => {
      const h = Math.max(6, (Number(e.hours || 0) / mx) * 210);
      return `<div class="bar" style="height:${h}px" title="${e.date} — ${fmtNum(e.hours || 0)} 小时"><span>${e.date.slice(5)}</span></div>`;
    }).join("");
  } else {
    el.barChart.innerHTML = '<div class="empty-state">暂无数据，开始记录吧</div>';
  }

  /* Tag chart */
  const tc = countTags(entries);
  const mc = Math.max(1, ...Object.values(tc));
  el.tagChart.innerHTML = Object.keys(tc).length
    ? Object.entries(tc).map(([tag, c]) => `<div class="tag-row">
        <strong>${esc(tag)}</strong><div class="tag-meter"><i style="width:${(c / mc) * 100}%"></i></div><span>${c}</span>
      </div>`).join("")
    : '<div class="empty-state">暂无标签统计</div>';

  /* Insights */
  const avg = entries.length ? entries.reduce((s, e) => s + Number(e.hours || 0), 0) / entries.length : 0;
  const done = entries.flatMap((e) => e.tasks || []).filter((t) => t.status === "done").length;
  const blocked = entries.flatMap((e) => e.tasks || []).filter((t) => t.status === "blocked").length;
  el.insightStrip.innerHTML = [
    ["平均投入", `${fmtNum(avg)} 小时/天`],
    ["完成密度", `${entries.length ? fmtNum(done / entries.length) : 0} 项/天`],
    ["阻塞事项", `${blocked} 项`],
  ].map(([l, v]) => `<div class="insight-card"><span>${l}</span><strong>${v}</strong></div>`).join("");

  /* Heatmap */
  renderHeatmap();
}

function renderHeatmap() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDow = new Date(year, month, 0).getDay(); /* Sunday=0 → Monday=0 */

  const monthMap = new Map();
  state.entries.forEach((e) => {
    const d = new Date(`${e.date}T00:00:00`);
    if (d.getFullYear() === year && d.getMonth() === month) {
      monthMap.set(d.getDate(), Number(e.hours || 0));
    }
  });

  const maxH = Math.max(1, ...monthMap.values());
  const cells = [];

  /* Leading empty cells */
  for (let i = 0; i < firstDow; i++) cells.push('<div class="heatmap-cell" style="visibility:hidden;"></div>');

  for (let day = 1; day <= daysInMonth; day++) {
    const h = monthMap.get(day) || 0;
    const level = h === 0 ? 0 : Math.min(4, Math.ceil((h / maxH) * 4));
    const dateStr = `${year}-${pad(month+1)}-${pad(day)}`;
    const title = h ? `${dateStr} — ${fmtNum(h)} 小时` : `${dateStr} — 未记录`;
    cells.push(`<div class="heatmap-cell" data-level="${level}" title="${title}"></div>`);
  }

  el.heatmapGrid.innerHTML = cells.join("");
}

/* ── Archive ─────────────────────────────── */

function renderArchive() {
  const qs = el.searchInput.value.trim().toLowerCase();
  const tag = el.tagFilter.value;
  const entries = state.entries.filter((e) => {
    const txt = [e.date, e.energy, e.outcomes, e.blockers, e.reflection, e.tomorrow, ...(e.tags || []), ...(e.tasks || []).map((t) => `${t.title} ${t.category} ${t.status}`)].join(" ").toLowerCase();
    return (!qs || txt.includes(qs)) && (!tag || (e.tags || []).includes(tag));
  });
  el.archiveList.innerHTML = entries.length
    ? entries.map((e) => `<article class="log-card">
        <div class="log-card-top">
          <div><h3>${fmtDate(e.date)}</h3><span class="log-card-meta">${(e.tasks || []).length} 项 · ${fmtNum(e.hours || 0)}h · 专注 ${e.focus || 0}/5</span></div>
          <button class="small-button" data-edit="${e.date}">编辑</button>
        </div>
        <p>${esc(summary(e))}</p>
        <div class="log-card-tags">${(e.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </article>`).join("")
    : '<div class="empty-state">没有匹配的日志</div>';
  el.archiveList.querySelectorAll("[data-edit]").forEach((b) => {
    b.addEventListener("click", () => { state.currentDate = b.dataset.edit; el.logDate.value = state.currentDate; loadEntry(state.currentDate); switchView("write"); });
  });
}

function renderTagFilter() {
  const tags = [...new Set(state.entries.flatMap((e) => e.tags || []))].sort((a, b) => a.localeCompare(b, "zh"));
  const cur = el.tagFilter.value;
  el.tagFilter.innerHTML = '<option value="">全部标签</option>' + tags.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join("");
  el.tagFilter.value = tags.includes(cur) ? cur : "";
}

/* ── Export / Import ─────────────────────── */

function exportJson() { download(`work-log-${todayISO()}.json`, JSON.stringify(state.entries, null, 2), "application/json"); }
function exportCsv() {
  const rows = [["日期","精力","专注","总耗时","标签","事项","关键产出","阻塞","复盘","明日"]];
  state.entries.forEach((e) => rows.push([e.date, e.energy, e.focus, e.hours, (e.tags||[]).join("|"), (e.tasks||[]).map((t) => `${t.title}(${t.category}/${sl(t.status)}/${t.time||0}h)`).join("；"), e.outcomes, e.blockers, e.reflection, e.tomorrow]));
  download(`work-log-${todayISO()}.csv`, "\ufeff" + rows.map((r) => r.map(csvEscape).join(",")).join("\n"), "text/csv;charset=utf-8");
}

function importJson(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (!Array.isArray(imported)) throw new Error("Invalid format");
      const merged = new Map(state.entries.map((x) => [x.date, x]));
      imported.forEach((x) => { if (x.date) merged.set(x.date, normalizeEntry(x)); });
      state.entries = [...merged.values()].sort((a, b) => b.date.localeCompare(a.date));
      persist();
      loadEntry(state.currentDate);
      renderAll();
      toast("导入完成");
    } catch { toast("导入失败，请检查文件格式"); }
    e.target.value = "";
  };
  reader.readAsText(file);
}

/* ── Persistence ─────────────────────────── */

function loadEntries() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]").map(normalizeEntry).sort((a, b) => b.date.localeCompare(a.date)); }
  catch { return []; }
}
function persist() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.entries)); }

function normalizeEntry(e) {
  return {
    date: e.date || todayISO(), energy: e.energy || "中", focus: Number(e.focus || 3), hours: Number(e.hours || 0),
    tags: Array.isArray(e.tags) ? e.tags : [],
    tasks: Array.isArray(e.tasks) ? e.tasks.map((t) => ({ status: t.status || "done", title: t.title || "", category: t.category || "其他", time: Number(t.time || 0) })) : [],
    outcomes: e.outcomes || "", blockers: e.blockers || "", reflection: e.reflection || "", tomorrow: e.tomorrow || "",
    updatedAt: e.updatedAt || new Date().toISOString(),
  };
}

/* ── Helpers ─────────────────────────────── */

function calcStreak() {
  const dates = new Set(state.entries.map((e) => e.date));
  let cursor = stripTime(new Date()), streak = 0;
  while (dates.has(toISO(cursor))) { streak++; cursor.setDate(cursor.getDate() - 1); }
  return streak;
}

function countTags(entries) {
  return entries.reduce((c, e) => { (e.tags || []).forEach((t) => { c[t] = (c[t] || 0) + 1; }); return c; }, {});
}

function summary(e) {
  return e.outcomes || (e.tasks || []).slice(0, 3).map((t) => t.title).join("；") || e.reflection || "这一天留下了一条简短记录。";
}

function sl(s) { return { done: "完成", progress: "推进", blocked: "阻塞" }[s] || s; }
function fmtNum(v) { return Number(v || 0).toFixed(1).replace(/\.0$/, ""); }
function todayISO() { return toISO(new Date()); }
function toISO(d) { const l = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return l.toISOString().slice(0, 10); }
function stripTime(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function weekdayCN() { return new Intl.DateTimeFormat("zh-CN", { weekday: "long" }).format(new Date()); }
function fmtDate(d) { return new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "short" }).format(new Date(`${d}T00:00:00`)); }
function esc(v) { return String(v || "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;"); }
function csvEscape(v) { return '"' + String(v || "").replaceAll('"', '""') + '"'; }
function q(s) { return document.querySelector(s); }
function qa(s) { return document.querySelectorAll(s); }
function pad(n) { return String(n).padStart(2, "0"); }
function dateSeed(dateStr) { return dateStr.replaceAll("-", ""); }

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

function toast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.toast.classList.remove("show"), 2000);
}

/* ── Monthly greeting check ──────────────── */

(function checkMonthlyGreeting() {
  const d = new Date();
  if (d.getDate() === 1) {
    const greeting = MONTHLY_GREETINGS[d.getMonth()];
    if (greeting) {
      const bar = q(".sidebar-footer");
      if (bar) {
        const div = document.createElement("div");
        div.className = "monthly-greeting";
        div.textContent = greeting;
        bar.parentNode.insertBefore(div, bar);
      }
    }
  }
})();
