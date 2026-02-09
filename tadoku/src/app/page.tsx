import { DateHeader, ContentCard } from "@/components";
import { mockDailyContent } from "@/lib/mock-data";
import Link from "next/link";

export default function HomePage() {
  const content = mockDailyContent;
  
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <div className="content-container">
        {/* Date header */}
        <DateHeader date={content.date} metadata={content.metadata} />
        
        {/* Main story card */}
        <div className="mb-6">
          <ContentCard content={content.mainStory} variant="main" />
        </div>
        
        {/* Side content cards */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <ContentCard content={content.sideContent1} variant="side" />
          <ContentCard content={content.sideContent2} variant="side" />
        </div>
        
        {/* Divider */}
        <div className="border-t border-[var(--border)] my-8" />
        
        {/* Archive link */}
        <div className="text-center pb-8">
          <Link
            href="/archive"
            className="text-sm text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
          >
            Previously: {getYesterdayDate(content.date)}
            <br />
            <span className="text-[var(--accent)]">View Archive →</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

function getYesterdayDate(dateStr: string): string {
  const date = new Date(dateStr);
  date.setDate(date.getDate() - 1);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
