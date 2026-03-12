"use client";

import { KpiCards } from "@/components/KpiCards";
import {
  AreaChart,
  AgeChart,
  PriceChart,
  SexChart,
  YearChart,
} from "@/components/Charts";
import { FileUpload } from "@/components/FileUpload";
import { ChartCard } from "@/components/ChartCard";
import { aggregateCustomerData } from "@/lib/analytics";
import { parseCustomerCSV } from "@/lib/csv";
import type { DashboardData } from "@/types/customer";
import { useCallback, useEffect, useState } from "react";

const defaultCsvPath = "/data/cust.csv";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCsvText = useCallback((text: string) => {
    const rows = parseCustomerCSV(text);
    if (rows.length === 0) {
      setError("有効なデータがありません");
      setData(null);
      return;
    }
    setError(null);
    setData(aggregateCustomerData(rows));
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(defaultCsvPath)
      .then((r) => {
        if (!r.ok) throw new Error("CSVを読み込めませんでした");
        return r.text();
      })
      .then((text) => {
        setFileName("cust.csv");
        loadCsvText(text);
      })
      .catch(() => {
        setFileName(null);
        setData(null);
        setError(null);
      })
      .finally(() => setLoading(false));
  }, [loadCsvText]);

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
            顧客データ分析ダッシュボード
          </h1>
          <FileUpload
            onLoad={loadCsvText}
            fileName={fileName}
            onFileNameChange={setFileName}
          />
        </header>

        {loading && (
          <div className="flex min-h-[320px] items-center justify-center text-zinc-500 dark:text-zinc-400">
            データを読み込み中…
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-800 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
            {error}
          </div>
        )}

        {!loading && !error && !data && (
          <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
            「CSVを選択」から cust.csv を選択するか、public/data/cust.csv
            を配置すると自動で読み込みます。
          </div>
        )}

        {!loading && data && (
          <>
            <div className="mb-8">
              <KpiCards data={data} />
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <ChartCard title="地域別顧客数（上位15件）">
                <AreaChart data={data} />
              </ChartCard>
              <ChartCard title="年齢層別顧客数">
                <AgeChart data={data} />
              </ChartCard>
              <ChartCard title="性別">
                <SexChart data={data} />
              </ChartCard>
              <ChartCard title="購入額分布">
                <PriceChart data={data} />
              </ChartCard>
              <ChartCard title="最終注文年別" className="lg:col-span-2">
                <YearChart data={data} />
              </ChartCard>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
