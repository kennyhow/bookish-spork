"use client";

import { ContentPiece, ContentType } from "@/types";
import { JapaneseText } from "./JapaneseText";
import { LINEMessage, DiaryEntry, NoticeBoard } from "./SideContentViews";

interface ReaderProps {
  content: ContentPiece;
}

// Map content types to their specialized viewers
function ContentView({ content }: { content: ContentPiece }) {
  switch (content.type) {
    case "line":
      return <LINEMessage content={content} />;
    case "diary":
      return <DiaryEntry content={content} />;
    case "sign":
      return <NoticeBoard content={content} />;
    default:
      return <JapaneseText content={content} />;
  }
}

export function Reader({ content }: ReaderProps) {
  return (
    <article className="content-container py-8">
      {/* Title */}
      <header className="mb-8">
        <h1 className="font-japanese text-2xl font-medium text-center text-[var(--text-primary)] mb-2">
          {content.title}
        </h1>
        {content.titleEn && (
          <p className="text-sm text-center text-[var(--text-secondary)]">
            {content.titleEn}
          </p>
        )}
      </header>
      
      {/* Content */}
      <ContentView content={content} />
      
      {/* Section divider for main stories */}
      {content.type === "main" && (
        <div className="section-divider">◦ ◦ ◦</div>
      )}
    </article>
  );
}
