import type { CustomerRow, DashboardData } from "@/types/customer";
import { num } from "./csv";

const AGE_ORDER = ["〜19", "20代", "30代", "40代", "50代", "60代", "70代〜"];

function ageBucket(age: number): string {
  if (age < 20) return "〜19";
  if (age < 30) return "20代";
  if (age < 40) return "30代";
  if (age < 50) return "40代";
  if (age < 60) return "50代";
  if (age < 70) return "60代";
  return "70代〜";
}

const PRICE_LABELS = ["〜1万", "1万〜3万", "3万〜5万", "5万〜10万", "10万〜"] as const;

function priceBucket(price: number): (typeof PRICE_LABELS)[number] {
  if (price < 10000) return "〜1万";
  if (price < 30000) return "1万〜3万";
  if (price < 50000) return "3万〜5万";
  if (price < 100000) return "5万〜10万";
  return "10万〜";
}

export function aggregateCustomerData(data: CustomerRow[]): DashboardData {
  const totalCustomers = data.length;
  const totalRevenue = data.reduce((s, r) => s + num(r.totalprice), 0);
  const avgPrice = totalCustomers > 0 ? totalRevenue / totalCustomers : 0;

  const areaMap: Record<string, number> = {};
  const ageMap: Record<string, number> = {};
  let male = 0;
  let female = 0;
  const priceMap: Record<string, number> = { "〜1万": 0, "1万〜3万": 0, "3万〜5万": 0, "5万〜10万": 0, "10万〜": 0 };
  const yearMap: Record<string, number> = {};

  for (const row of data) {
    const area = row.area || "未設定";
    areaMap[area] = (areaMap[area] ?? 0) + 1;

    const age = num(row.age);
    const aKey = ageBucket(age);
    ageMap[aKey] = (ageMap[aKey] ?? 0) + 1;

    if (row.sex === "1") male++;
    else if (row.sex === "2") female++;

    const price = num(row.totalprice);
    priceMap[priceBucket(price)]++;

    const dateStr = row.lastorderdate ?? "";
    const year = dateStr.split("/")[0];
    if (year && /^\d{4}$/.test(year)) {
      yearMap[year] = (yearMap[year] ?? 0) + 1;
    }
  }

  const areaTop = Object.entries(areaMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([area, count]) => ({ area, count }));

  const ageBuckets = AGE_ORDER.filter((k) => ageMap[k]).map((label) => ({
    label,
    count: ageMap[label],
  }));

  const priceBuckets = PRICE_LABELS.map((label) => ({
    label,
    count: priceMap[label],
  }));

  const lastOrderByYear = Object.entries(yearMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([year, count]) => ({ year, count }));

  return {
    totalCustomers,
    totalRevenue,
    avgPrice,
    areaCount: Object.keys(areaMap).length,
    areaTop,
    ageBuckets,
    sexCount: { male, female },
    priceBuckets,
    lastOrderByYear,
  };
}
