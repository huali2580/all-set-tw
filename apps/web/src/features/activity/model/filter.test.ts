import { describe, expect, it } from "vitest";
import { filterActivities, type ActivitySourceFilter } from "./filter";
import type { ActivityItem } from "./types";

function item(overrides: Partial<ActivityItem>): ActivityItem {
  return {
    id: "1",
    source: "bank",
    date: "2026-12-25",
    title: "交易",
    subtitle: "",
    amount: -100,
    currency: "TWD",
    category: "未分類",
    status: "posted",
    ...overrides,
  };
}

function idsFor(source: ActivitySourceFilter, items: ActivityItem[]) {
  return filterActivities(items, {
    month: "2026-12",
    flow: "all",
    source,
    search: "",
    category: null,
  }).map((entry) => entry.id);
}

describe("filterActivities source filter", () => {
  const items = [
    item({ id: "bank" }),
    item({ id: "manual", manual: true }),
    item({ id: "card", source: "card" }),
    item({ id: "invoice", source: "invoice" }),
    item({ id: "bank-with-invoice", invoiceId: "inv-1" }),
  ];

  it("銀行分頁只顯示真正的銀行轉賬，不含手動記錄", () => {
    expect(idsFor("bank", items)).toEqual(["bank", "bank-with-invoice"]);
  });

  it("手動分頁只顯示手動記錄", () => {
    expect(idsFor("manual", items)).toEqual(["manual"]);
  });

  it("全部包含手動記錄", () => {
    expect(idsFor("all", items)).toEqual([
      "bank",
      "manual",
      "card",
      "invoice",
      "bank-with-invoice",
    ]);
  });

  it("信用卡與發票分頁維持原口徑", () => {
    expect(idsFor("card", items)).toEqual(["card"]);
    expect(idsFor("invoice", items)).toEqual(["invoice", "bank-with-invoice"]);
  });
});
