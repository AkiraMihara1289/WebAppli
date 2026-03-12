"use client";

import type { DashboardData } from "@/types/customer";
import {
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const CHART_COLORS = [
  "#3b82f6",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
  "#84cc16",
];

export function AreaChart({ data }: { data: DashboardData }) {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data.areaTop}
          layout="vertical"
          margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
        >
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis
            type="category"
            dataKey="area"
            width={72}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 8,
              border: "1px solid var(--border, #e5e7eb)",
            }}
            formatter={(value) => [value ?? 0, "顧客数"]}
            labelFormatter={(label) => label}
          />
          <Bar dataKey="count" fill={CHART_COLORS[0]} radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AgeChart({ data }: { data: DashboardData }) {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data.ageBuckets}
          margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
        >
          <XAxis dataKey="label" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              borderRadius: 8,
              border: "1px solid var(--border, #e5e7eb)",
            }}
            formatter={(value) => [value ?? 0, "顧客数"]}
          />
          <Bar dataKey="count" fill={CHART_COLORS[1]} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SexChart({ data }: { data: DashboardData }) {
  const pieData = [
    { name: "男性", value: data.sexCount.male, color: CHART_COLORS[0] },
    { name: "女性", value: data.sexCount.female, color: CHART_COLORS[2] },
  ].filter((d) => d.value > 0);

  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            innerRadius={64}
            outerRadius={88}
            paddingAngle={2}
            dataKey="value"
            nameKey="name"
            label={({ name, percent }) =>
              `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
            }
          >
            {pieData.map((_, index) => (
              <Cell key={index} fill={pieData[index].color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: 8,
              border: "1px solid var(--border, #e5e7eb)",
            }}
            formatter={(value) => [value ?? 0, "顧客数"]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PriceChart({ data }: { data: DashboardData }) {
  const colors = CHART_COLORS.slice(0, data.priceBuckets.length);

  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data.priceBuckets}
            cx="50%"
            cy="50%"
            innerRadius={56}
            outerRadius={88}
            paddingAngle={2}
            dataKey="count"
            nameKey="label"
            label={({ name, percent }) =>
              `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
            }
          >
            {data.priceBuckets.map((_, index) => (
              <Cell key={index} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: 8,
              border: "1px solid var(--border, #e5e7eb)",
            }}
            formatter={(value) => [value ?? 0, "顧客数"]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function YearChart({ data }: { data: DashboardData }) {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data.lastOrderByYear}
          margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
        >
          <XAxis dataKey="year" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              borderRadius: 8,
              border: "1px solid var(--border, #e5e7eb)",
            }}
            formatter={(value) => [value ?? 0, "顧客数"]}
          />
          <Line
            type="monotone"
            dataKey="count"
            stroke={CHART_COLORS[3]}
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
