window.AISTOCK_EVIDENCE = {
  "quant": {
    "date": "2026-06-02",
    "cutoff": "2026-06-01",
    "status": "success",
    "universe": 2,
    "decision": "recommendations_available",
    "passed": 2,
    "threshold": 66.0,
    "provider": "fixture",
    "profile": "builtin-v2",
    "market": {
      "symbol": "0050",
      "return20": 0.056577,
      "trend": "up"
    },
    "candidates": [
      {
        "symbol": "2330",
        "name": "台積電",
        "score": 87.51,
        "type": "stock",
        "entryMin": 1040.0,
        "entryMax": 1045.0,
        "factors": {
          "trend": 67.3,
          "risk": 100.0,
          "consistency": 89.58
        }
      },
      {
        "symbol": "0050",
        "name": "元大台灣50",
        "score": 86.46,
        "type": "etf",
        "entryMin": 148.65,
        "entryMax": 149.75,
        "factors": {
          "trend": 68.77,
          "risk": 100.0,
          "consistency": 89.58
        }
      }
    ],
    "holdings": [
      {
        "symbol": "2330",
        "name": "台積電",
        "action": "continue_hold",
        "sellMin": null,
        "sellMax": null,
        "stopLoss": 1020.0,
        "takeProfit": 1080.0,
        "exit": 1015.0
      },
      {
        "symbol": "0050",
        "name": "元大台灣50",
        "action": "continue_hold",
        "sellMin": null,
        "sellMax": null,
        "stopLoss": 147.15,
        "takeProfit": 152.75,
        "exit": 147.0
      }
    ],
    "excluded": []
  },
  "ai": {
    "date": "2026-06-02",
    "cutoff": "2026-06-01",
    "status": "success",
    "universe": 2,
    "decision": "recommendations_available",
    "passed": 2,
    "threshold": 66.0,
    "provider": "fixture",
    "profile": "builtin-v2",
    "market": {
      "symbol": "0050",
      "return20": 0.056577,
      "trend": "up"
    },
    "candidates": [
      {
        "symbol": "2330",
        "name": "台積電",
        "score": 87.51,
        "type": "stock",
        "entryMin": 1040.0,
        "entryMax": 1045.0,
        "factors": {
          "trend": 67.3,
          "risk": 100.0,
          "consistency": 89.58
        }
      },
      {
        "symbol": "0050",
        "name": "元大台灣50",
        "score": 86.46,
        "type": "etf",
        "entryMin": 148.65,
        "entryMax": 149.75,
        "factors": {
          "trend": 68.77,
          "risk": 100.0,
          "consistency": 89.58
        }
      }
    ],
    "holdings": [
      {
        "symbol": "2330",
        "name": "台積電",
        "action": "continue_hold",
        "sellMin": null,
        "sellMax": null,
        "stopLoss": 1020.0,
        "takeProfit": 1080.0,
        "exit": 1015.0
      },
      {
        "symbol": "0050",
        "name": "元大台灣50",
        "action": "continue_hold",
        "sellMin": null,
        "sellMax": null,
        "stopLoss": 147.15,
        "takeProfit": 152.75,
        "exit": 147.0
      }
    ],
    "excluded": [],
    "sameInput": true,
    "rankStatus": "來源品質不足，模型流程保留量化排序。"
  },
  "noEntry": {
    "date": "2026-06-02",
    "cutoff": "2026-06-01",
    "status": "success",
    "universe": 2,
    "decision": "quality_gate_no_entry",
    "passed": 0,
    "threshold": 99.0,
    "provider": "fixture",
    "profile": "builtin-v2",
    "market": {
      "symbol": "0050",
      "return20": 0.056577,
      "trend": "up"
    },
    "candidates": [],
    "holdings": [
      {
        "symbol": "2330",
        "name": "台積電",
        "action": "continue_hold",
        "sellMin": null,
        "sellMax": null,
        "stopLoss": 1020.0,
        "takeProfit": 1080.0,
        "exit": 1015.0
      },
      {
        "symbol": "0050",
        "name": "元大台灣50",
        "action": "continue_hold",
        "sellMin": null,
        "sellMax": null,
        "stopLoss": 147.15,
        "takeProfit": 152.75,
        "exit": 147.0
      }
    ],
    "excluded": [
      {
        "symbol": "2330",
        "name": "台積電",
        "reason": "total_score_below_threshold",
        "score": 87.51
      },
      {
        "symbol": "0050",
        "name": "元大台灣50",
        "reason": "total_score_below_threshold",
        "score": 86.46
      }
    ]
  },
  "backtest": {
    "from": "2026-05-01",
    "to": "2026-06-02",
    "trades": 0
  },
  "benchmark": {
    "records": 2,
    "sampleFloor": 10,
    "horizons": [
      {
        "days": 1,
        "samples": 0,
        "baseline": null,
        "final": null,
        "uplift": null
      },
      {
        "days": 5,
        "samples": 0,
        "baseline": null,
        "final": null,
        "uplift": null
      },
      {
        "days": 20,
        "samples": 0,
        "baseline": null,
        "final": null,
        "uplift": null
      }
    ]
  },
  "brief": {
    "model": "gpt-5.6-luna",
    "label": "中文早報 API 實際輸出",
    "sections": [
      {
        "title": "市場摘要",
        "text": "分析日期為 2026-06-02，行情截止 2026-06-01。本次沒有附外部新聞。正常情境下，2330 台積電量化總分 87.51 分，0050 元大台灣50量化總分 86.46 分。",
        "case": "standard"
      },
      {
        "title": "候選比較",
        "text": "正常情境最低總分門檻為 66 分，通過門檻標的數為 2 檔。2330 台積電原始量化總分為 87.51 分，得分特徵為相對強勢加分；0050 元大台灣50原始量化總分為 86.46 分，得分特徵為未獲相對強勢加分。",
        "case": "standard"
      },
      {
        "title": "持股解讀",
        "text": "持股分析與候選門檻比較為不同的決策問題。2330 狀態為續抱觀察；0050 狀態為續抱觀察。",
        "case": "standard"
      },
      {
        "title": "無候選情境",
        "text": "測試空名單情境只提高最低總分門檻至 99 分，通過門檻標的數為 0 檔。2330 台積電的 87.51 分與 0050 元大台灣50的 86.46 分均低於本次測試門檻，因此形成空名單。",
        "case": "no-entry"
      }
    ],
    "note": "模型以相同回放資料另行生成解讀，分數與價格由 AiStock 計算。回放沒有引用即時新聞。"
  },
  "twse": {
    "date": "2026-12-01",
    "cutoff": "2026-11-30",
    "status": "success",
    "universe": 4,
    "decision": "quality_gate_no_entry",
    "passed": 0,
    "threshold": 66.0,
    "provider": "twse_stock_day",
    "profile": "builtin-v2",
    "market": {
      "symbol": null,
      "return20": -0.003374,
      "trend": "sideways"
    },
    "candidates": [],
    "holdings": [],
    "excluded": [
      {
        "symbol": "2330",
        "name": "台積電",
        "reason": "total_score_below_threshold",
        "score": 49.68
      },
      {
        "symbol": "2454",
        "name": "聯發科",
        "reason": "total_score_below_threshold",
        "score": 47.73
      },
      {
        "symbol": "0050",
        "name": "元大台灣50",
        "reason": "total_score_below_threshold",
        "score": 38.85
      },
      {
        "symbol": "006208",
        "name": "富邦台50",
        "reason": "total_score_below_threshold",
        "score": 36.86
      }
    ],
    "source": "https://www.twse.com.tw/exchangeReport/STOCK_DAY?response=json&date=20260901&stockNo=2330"
  },
  "eventBrief": {
    "model": "gpt-5.6-luna",
    "label": "歷史財報背景 · API 實際輸出",
    "sections": [
      {
        "title": "財報事件摘要",
        "text": "2026年10月15日，台積電發布2026年第三季財務報告新聞稿，第三季每股盈餘為新台幣29.43元，營收年增50.9%。",
        "case": "twse"
      },
      {
        "title": "量化結果解讀",
        "text": "本次評估共4檔，量化最低總分門檻為66分；通過完整門檻標的數為0檔，四檔量化總分均低於門檻。",
        "case": "twse"
      }
    ],
    "note": "財報摘要只補充市場背景。候選名次、分數和門檻取自量化日報。",
    "sources": [
      {
        "title": "台積電 2026 年第三季財務報告新聞稿",
        "url": "https://pr.tsmc.com/chinese/news/3346",
        "date": "2026-10-15"
      }
    ]
  }
};
