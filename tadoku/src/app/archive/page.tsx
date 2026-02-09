import { Header } from "@/components";
import Link from "next/link";

// Mock archive data
const mockArchive = [
  {
    year: 2026,
    month: 2,
    entries: [
      { date: "2026-02-07", title: "朝日カフェにて", titleEn: "At Cafe Asahi" },
      { date: "2026-02-06", title: "雪の日の散歩", titleEn: "Snowy Day Walk" },
      { date: "2026-02-05", title: "佐藤さんとランチ", titleEn: "Lunch with Sato-san" },
      { date: "2026-02-04", title: "おばあちゃんの訪問", titleEn: "Visiting Obaachan" },
      { date: "2026-02-03", title: "節分の豆まき", titleEn: "Setsubun Bean Throwing" },
      { date: "2026-02-02", title: "ゆいと公園で", titleEn: "At the Park with Yui" },
      { date: "2026-02-01", title: "新しい月", titleEn: "New Month" },
    ],
  },
  {
    year: 2026,
    month: 1,
    entries: [
      { date: "2026-01-31", title: "一月の終わり", titleEn: "End of January" },
      { date: "2026-01-30", title: "冬の夜", titleEn: "Winter Night" },
      { date: "2026-01-29", title: "会社での出来事", titleEn: "Happening at Work" },
    ],
  },
];

export default function ArchivePage() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <Header showBack title="Archive" />
      
      <div className="content-container py-6">
        {/* Back to today link */}
        <div className="mb-6">
          <Link
            href="/"
            className="text-sm text-[var(--accent)] hover:underline"
          >
            ← Back to today
          </Link>
        </div>
        
        {/* Month groups */}
        {mockArchive.map((monthGroup) => (
          <MonthGroup
            key={`${monthGroup.year}-${monthGroup.month}`}
            year={monthGroup.year}
            month={monthGroup.month}
            entries={monthGroup.entries}
          />
        ))}
      </div>
    </main>
  );
}

interface MonthGroupProps {
  year: number;
  month: number;
  entries: Array<{ date: string; title: string; titleEn: string }>;
}

function MonthGroup({ year, month, entries }: MonthGroupProps) {
  const monthName = new Date(year, month - 1).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
  });
  
  return (
    <div className="mb-8">
      {/* Month header */}
      <h2 className="font-japanese text-lg font-medium text-[var(--text-primary)] mb-3 sticky top-14 bg-[var(--bg-primary)] py-2">
        {monthName}
      </h2>
      
      {/* Entries */}
      <ul className="space-y-2">
        {entries.map((entry) => (
          <ArchiveEntry key={entry.date} {...entry} />
        ))}
      </ul>
    </div>
  );
}

interface ArchiveEntryProps {
  date: string;
  title: string;
  titleEn: string;
}

function ArchiveEntry({ date, title, titleEn }: ArchiveEntryProps) {
  const dateObj = new Date(date);
  const day = dateObj.getDate();
  const weekday = dateObj.toLocaleDateString("ja-JP", { weekday: "short" });
  
  return (
    <li>
      <Link
        href={`/read/main-${date}`}
        className="flex items-center gap-4 py-3 px-3 -mx-3 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
      >
        {/* Date */}
        <span className="font-japanese text-sm text-[var(--text-secondary)] w-20 shrink-0">
          {day}日 ({weekday})
        </span>
        
        {/* Title */}
        <div className="flex-1 min-w-0">
          <p className="font-japanese text-[var(--text-primary)] truncate">
            {title}
          </p>
        </div>
        
        {/* Arrow */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-4 h-4 text-[var(--text-muted)]"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 4.5l7.5 7.5-7.5 7.5"
          />
        </svg>
      </Link>
    </li>
  );
}
