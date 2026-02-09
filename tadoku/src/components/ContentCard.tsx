"use client";

import Link from "next/link";
import { ContentPiece, ContentType } from "@/types";

interface ContentCardProps {
  content: ContentPiece;
  variant?: "main" | "side";
}

const contentTypeIcons: Record<ContentType, string> = {
  main: "📖",
  diary: "📝",
  sign: "📋",
  line: "💬",
  overheard: "👂",
  social: "📱",
  scene: "🌸",
  cultural: "⛩️",
};

const contentTypeLabels: Record<ContentType, string> = {
  main: "Main Story",
  diary: "Diary",
  sign: "Found Text",
  line: "LINE",
  overheard: "Overheard",
  social: "Social Media",
  scene: "Scene",
  cultural: "Culture",
};

export function ContentCard({ content, variant = "side" }: ContentCardProps) {
  const isMain = variant === "main";
  const icon = contentTypeIcons[content.type];
  const label = contentTypeLabels[content.type];
  
  return (
    <Link
      href={`/read/${content.id}`}
      className={`block rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] 
        transition-all hover:border-[var(--accent)] hover:shadow-sm
        ${isMain ? "p-6" : "p-4"}`}
    >
      {isMain ? (
        // Main story card - larger, more prominent
        <div className="text-center">
          <span className="text-3xl mb-3 block">{icon}</span>
          <h2 className="font-japanese text-xl font-medium text-[var(--text-primary)] mb-1">
            {content.title}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mb-3">
            {content.titleEn}
          </p>
          <div className="flex items-center justify-center gap-3 text-sm text-[var(--text-muted)]">
            <span>{label}</span>
            <span>•</span>
            <span>~{content.readingTime} min read</span>
          </div>
        </div>
      ) : (
        // Side content card - smaller, compact
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-[var(--text-primary)] truncate">
              {content.title}
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              {content.readingTime} min
            </p>
          </div>
        </div>
      )}
    </Link>
  );
}
