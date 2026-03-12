interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function ChartCard({ title, children, className }: ChartCardProps) {
  return (
    <div
      className={`rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 ${className ?? ""}`}
    >
      <h2 className="mb-4 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
        {title}
      </h2>
      {children}
    </div>
  );
}
