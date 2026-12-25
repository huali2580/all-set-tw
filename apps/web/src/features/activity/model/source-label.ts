import type { ActivityItem } from "./types";

/**
 * 活動來源標籤。手動記錄的底層 source 是 "bank"（沿用銀行交易表），
 * 但對使用者而言它不是銀行轉賬，標籤必須優先顯示「手動」，
 * 明細頁、列表與分類卡片都走這裡，避免各處判斷不一致。
 */
export function activitySourceLabel(
  item: Pick<ActivityItem, "source" | "manual" | "invoiceId">,
): string {
  if (item.manual) return "手動";
  const label = {
    bank: "銀行",
    card: "信用卡",
    investment: "投資",
    invoice: "發票",
  }[item.source];
  return item.source !== "invoice" && item.invoiceId ? `${label}＋發票` : label;
}

/** 明細頁「來源名稱」區塊的標題；手動記錄不掛銀行／信用卡字樣。 */
export function activitySourceNameTitle(
  item: Pick<ActivityItem, "manual">,
): string {
  return item.manual ? "手動記錄名稱" : "銀行／信用卡原始名稱";
}
