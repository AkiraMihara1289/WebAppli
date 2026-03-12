"use client";

import type { DashboardData } from "@/types/customer";

const formatter = new Intl.NumberFormat("ja-JP", {
  maximumFractionDigits: 0,
});

export function KpiCards({ data }: { data: DashboardData }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          顧客数
        </p>
        <p className="mt-1 text-2xl font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
          {formatter.format(data.totalCustomers)}
        </p>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          総売上
        </p>
        <p className="mt-1 text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
          ¥{formatter.format(Math.round(data.totalRevenue))}
        </p>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          平均購入額
        </p>
        <p className="mt-1 text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
          ¥{formatter.format(Math.round(data.avgPrice))}
        </p>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          都道府県数
        </p>
        <p className="mt-1 text-2xl font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
          {data.areaCount}
        </p>
      </div>
    </div>
  );
}
