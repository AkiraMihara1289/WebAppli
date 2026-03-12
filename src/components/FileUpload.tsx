"use client";

import { Button } from "@base-ui/react/button";
import { useRef } from "react";

interface FileUploadProps {
  onLoad: (text: string) => void;
  fileName: string | null;
  onFileNameChange: (name: string | null) => void;
}

export function FileUpload({
  onLoad,
  fileName,
  onFileNameChange,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onFileNameChange(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result;
      if (typeof text === "string") onLoad(text);
    };
    reader.readAsText(file, "UTF-8");
    e.target.value = "";
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleChange}
        aria-label="CSVファイルを選択"
      />
      <Button
        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
        onClick={() => inputRef.current?.click()}
      >
        CSVを選択
      </Button>
      <span
        className="max-w-[200px] truncate text-sm text-zinc-500 dark:text-zinc-400"
        title={fileName ?? undefined}
      >
        {fileName ?? "ファイルを選択してください"}
      </span>
    </div>
  );
}
