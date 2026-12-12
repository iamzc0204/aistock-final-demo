"use strict";

const evidence = window.AISTOCK_EVIDENCE ?? {};
const $ = id => document.getElementById(id);
const fmt = new Intl.NumberFormat("zh-TW", { maximumFractionDigits: 2 });
const decimal = new Intl.NumberFormat("zh-TW", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const labels = {
  recommendations_available: "有可觀察標的",
  quality_gate_no_entry: "無候選",
  risk_off_no_entry: "弱勢市場無候選",
  data_unavailable: "資料不足",
  total_score_below_threshold: "總分低於門檻",
  max_drawdown_above_threshold: "回撤超過上限",
  continue_hold: "繼續持有",
  reduce: "減碼",
  exit: "退場",
  watch: "持續觀察",
  fixture: "內建測試資料",
  twse_stock_day: "證交所歷史日線",
  tw_public: "臺灣證交所／櫃買中心",
  up: "向上",
  down: "向下",
  flat: "盤整",
  success: "完成",
  skipped: "略過",
  failed: "失敗",
};
const localize = value => labels[value] ?? value ?? "—";
const numeric = (value, digits = fmt) => Number.isFinite(value) ? digits.format(value) : "—";
const range = (low, high) => Number.isFinite(low) && Number.isFinite(high) ? numeric(low) + " – " + numeric(high) : "—";
const percentage = value => Number.isFinite(value) ? (value > 0 ? "+" : "") + numeric(value * 100) + "%" : "—";
const isText = value => typeof value === "string" && value.trim().length > 0;

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children.filter(child => child != null));
  return node;
}

function makeTable(name, headers, rows) {
  const table = el("table", null, el("caption", "sr-only", name));
  const header = el("tr");
  for (const value of headers) {
    const th = el("th", null, value);
    th.scope = "col";
    header.append(th);
  }
  table.append(el("thead", null, header));
  const body = el("tbody");
  for (const entries of rows) {
    const row = el("tr");
    for (const entry of entries) row.append(el("td", null, entry));
    body.append(row);
  }
  table.append(body);
  return el("div", "scroll-table", table);
}

function ticker(item, suffix) {
  return el("div", "ticker-cell",
    el("strong", null, item.symbol), el("small", null, [item.name, suffix].filter(Boolean).join(" · ")));
}

function score(value, note) {
  return el("div", null, el("span", "score", numeric(value, decimal)), note && el("span", "sub", note));
}

function factors(data) {
  const items = [["趨勢", data.trend], ["風險品質", data.risk], ["一致性", data.consistency]]
    .filter(([,value]) => Number.isFinite(value));
  if (!items.length) return null;
  const detail = el("details", "rank-detail", el("summary", null, "因子分數"));
  for (const [label, value] of items) {
    const meter = el("meter");
    meter.min = 0;
    meter.max = 100;
    meter.value = value;
    meter.setAttribute("aria-label", label + "分數");
    detail.append(el("div", "factor", el("span", null, label), meter, el("span", null, numeric(value))));
  }
  return detail;
}

function renderRanking(current, compare) {
  const comparison = $("ranking");
  if (!current.candidates.length) {
    $("ranking-context").textContent = "量化條件先篩選，再進行候選比較。";
    const threshold = current.threshold != null ? "本次總分門檻為 " + numeric(current.threshold) + " 分。" : "";
    comparison.replaceChildren(el("div", "empty",
      el("strong", null, "此案例沒有通過門檻的標的。"),
      el("span", null, threshold + (current.holdings.length ? "持股仍會獨立追蹤。" : ""))));
    if (current.excluded.length) {
      comparison.append(el("div", "exclusion", makeTable("未入選的標的", ["標的", "量化分數", "首個未通過條件"],
        current.excluded.map(item => [ticker(item), score(item.score), localize(item.reason)]))));
    }
    return;
  }

  const finalBySymbol = new Map(compare?.candidates.map((item, i) => [item.symbol, { item, rank: i+1 }]) ?? []);
  $("ranking-context").textContent = compare
    ? "同一資料、同一量化門檻。" + (compare.rankStatus ?? "對照模型流程前後的分數。")
    : "量化原始排序，以技術因子和門檻挑出可觀察標的。";
  comparison.replaceChildren(makeTable("量化排名與 AI 結果",
    ["標的", "純量化", "加上 AI", "進場參考區間"],
    current.candidates.map((item, i) => {
      const after = finalBySymbol.get(item.symbol);
      const quant = score(item.score, "第 " + (i+1) + " 名");
      const detail = factors(item.factors);
      if (detail) quant.append(detail);
      let aiNote = "未啟用";
      if (compare) {
        aiNote = after ? "第 " + after.rank + " 名" : "未出現在最終清單";
        if (after && Number.isFinite(after.item.score) && Number.isFinite(item.score)) {
          const change = Math.round((after.item.score - item.score)*100)/100;
          aiNote += change === 0 ? " · 分數不變" : " · " + (change > 0 ? "+" : "") + numeric(change);
        }
      }
      return [
        ticker(item, item.type === "etf" ? "ETF" : "股票"),
        quant,
        score(after?.item.score, aiNote),
        el("span", "number", range(item.entryMin,item.entryMax)),
      ];
    })));
}

function renderHoldings(current) {
  const result = $("holding-table");
  if (!current.holdings.length) {
    result.replaceChildren(el("div", "empty", "這次回放沒有範例持股。"));
    return;
  }
  result.replaceChildren(makeTable("持股追蹤", ["標的", "持股狀態", "減碼參考區間", "停利參考", "停損參考", "退場參考"],
    current.holdings.map(item => [
      ticker(item),
      el("span", "holding-action", localize(item.action)),
      el("span", "number", range(item.sellMin,item.sellMax)),
      el("span", "number", numeric(item.takeProfit)),
      el("span", "number", numeric(item.stopLoss)),
      el("span", "number", numeric(item.exit)),
    ])));
}

function renderBrief(current, compare, name) {
  const original = name !== "standard";
  const brief = name === "twse" ? evidence.eventBrief : evidence.brief;
  const result = $("brief-body");
  const sections = brief?.sections?.filter(section => section.case === name) ?? [];
  if (sections.length) {
    $("brief-context").textContent = [brief.model, brief.label ?? "原始模型輸出"].filter(Boolean).join(" · ");
    result.replaceChildren(...sections.map(({ title, text }) =>
      el("section", "brief-block", el("h3", null, title), el("blockquote", null, text))));
    if (brief.note) result.append(el("p", "benchmark-note", brief.note));
    const links = [];
    for (const source of brief.sources ?? []) {
      try {
        const url = new URL(source.url);
        if (url.protocol !== "https:") continue;
        const anchor = el("a", null, source.title || url.hostname);
        anchor.href = url.href;
        anchor.rel = "noopener noreferrer";
        anchor.target = "_blank";
        links.push(el("li", null, anchor, source.date ? " · " + source.date : null));
      } catch { /* A source without a valid link cannot be opened from the replay. */ }
    }
    if (links.length) result.append(el("section", "sources", el("strong", null, "事件來源"), el("ul", null, ...links)));
    return;
  }
  $("brief-context").textContent = original ? "純量化回放" : "模型流程紀錄";
  const benchmark = current.market.symbol;
  const trend = localize(current.market.trend);
  const marketText = benchmark ? benchmark + " 的 20 日報酬為 " + percentage(current.market.return20) + "，趨勢判定為" + trend + "。" : "這次回放沒有可顯示的市場基準。";
  const modelStatus = original ? (current.provider === "twse_stock_day" ? "本案例回放證交所歷史量價，未啟用模型解讀。" : "此案例只變更總分門檻，不生成 AI 早報。") :
    compare ? "此回放有模型流程報告，尚無可展示的早報文字。" : "此回放只載入純量化日報。";
  result.replaceChildren(
    el("section", "brief-block", el("h3", null, "量化市場概況"), el("p", null, marketText)),
    el("section", "brief-block", el("h3", null, "模型紀錄"), el("p", null, modelStatus)));
}

function renderValidation(current, compare) {
  const result = $("provenance");
  const entries = [
    ["回放日期", current.date],
    ["行情資料截止", current.cutoff ?? "—"],
    ["行情來源", localize(current.provider)],
    ["策略版本", current.profile ?? "—"],
    ["總分門檻", current.threshold == null ? "—" : numeric(current.threshold) + " 分"],
    ["參考基準", current.market.symbol ? current.market.symbol + " · " + percentage(current.market.return20) : "—"],
    ["報告執行", localize(current.status)],
    ["模型排序", compare ? (compare.rankStatus || "有模型流程報告") : "本案例未啟用"],
  ];
  result.replaceChildren(el("dl", "provenance",
    ...entries.map(([k,v]) => el("div", null, el("dt", null, k), el("dd", null, v)))));
  if (current.provider === "twse_stock_day" && current.source) {
    const link = el("a", null, "TWSE STOCK_DAY 資料樣本");
    link.href = current.source;
    link.rel = "noopener noreferrer";
    link.target = "_blank";
    result.append(el("p", "benchmark-note", "此回放使用四檔標的各 60 交易日的開高低收量。未核實當時的交易狀態或 ETF 配息。", " ", link));
  }

  const target = $("benchmark");
  const bt = evidence.backtest;
  const bench = evidence.benchmark;
  const lines = [];
  if (bt) {
    const period = bt.from && bt.to ? bt.from + " 至 " + bt.to : "";
    lines.push(el("p", "benchmark-note", ["量化回測", period, numeric(bt.trades) + " 筆完成交易"].filter(Boolean).join(" · ")));
  }
  if (bench) {
    lines.push(el("p", "benchmark-note",
      "AI 對照紀錄 " + numeric(bench.records) + " 筆。最低樣本 " + numeric(bench.sampleFloor) + " 筆。有效樣本不足時，Rank IC 無法判讀。"));
    lines.push(makeTable("純量化與 AI 的後續報酬比較",
      ["期間", "有效樣本", "純量化 Rank IC", "AI 後 Rank IC", "差值"],
      bench.horizons.map(h => [h.days + " 交易日", numeric(h.samples), numeric(h.baseline), numeric(h.final), numeric(h.uplift)])));
  } else {
    lines.push(el("p", "benchmark-note", "目前沒有可讀取的 AI 對照紀錄。這個回放只驗證流程完成。"));
  }
  target.replaceChildren(...lines);
}

const buttons = [...document.querySelectorAll("[data-case]")];
const available = { standard: evidence.quant, "no-entry": evidence.noEntry, twse: evidence.twse };

function selectCase(name) {
  if (!available[name]) name = "standard";
  const current = available[name];
  const isCaseWithoutAI = name !== "standard";
  for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.case === name));
  const compare = !isCaseWithoutAI && evidence.ai?.sameInput === true ? evidence.ai : null;
  $("replay-date").textContent = localize(current.provider) + " · 回放日 " + current.date + " · " + (current.cutoff ? "行情截至 " + current.cutoff : "無行情截止日");
  for (const [id,value] of [["universe",current.universe], ["candidate-count",current.candidates.length], ["holding-count",current.holdings.length]]) {
    $(id).replaceChildren(numeric(value), el("span", "unit", id === "holding-count" ? "筆" : "檔"));
  }
  $("case-status").textContent = localize(current.decision);
  $("gate-status").textContent = "通過完整門檻 " + numeric(current.passed) + " 檔";
  renderRanking(current, compare);
  renderBrief(current, compare, name);
  renderHoldings(current);
  renderValidation(current, compare);
}

if (!available.standard) {
  $("replay-date").textContent = "無回放資料";
  $("load-problem").hidden = false;
  for (const button of buttons) button.disabled = true;
} else {
  for (const button of buttons) {
    const name = button.dataset.case;
    button.disabled = !available[name];
    button.addEventListener("click", () => {
      selectCase(name);
      const url = new URL(location.href);
      name === "standard" ? url.searchParams.delete("case") : url.searchParams.set("case",name);
      if (location.protocol !== "file:") history.replaceState(null, "", url);
    });
  }
  selectCase(new URLSearchParams(location.search).get("case"));
  $("dashboard").hidden = false;
}
