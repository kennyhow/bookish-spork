"use client";

import { DailyMetadata } from "@/types";

interface DateHeaderProps {
  date: string;
  metadata?: DailyMetadata;
}

export function DateHeader({ date, metadata }: DateHeaderProps) {
  const dateObj = new Date(date);
  
  // Format Japanese date
  const month = dateObj.getMonth() + 1;
  const day = dateObj.getDate();
  const weekday = dateObj.toLocaleDateString("ja-JP", { weekday: "short" });
  
  // Format English subtitle
  const seasonEn = metadata?.seasonEn || "Winter";
  const weatherEn = metadata?.weatherEn || "";
  
  return (
    <div className="text-center py-6">
      <h1 className="font-japanese text-2xl font-medium text-[var(--text-primary)]">
        {month}月{day}日 {weekday}
      </h1>
      {metadata && (
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          {seasonEn}, {weatherEn}
        </p>
      )}
    </div>
  );
}
