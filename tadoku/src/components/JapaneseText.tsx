"use client";

import { ContentPiece } from "@/types";

interface JapaneseTextProps {
  content: ContentPiece;
  onWordTap?: (word: string) => void;
}

export function JapaneseText({ content, onWordTap }: JapaneseTextProps) {
  // Split text into paragraphs
  const paragraphs = content.japaneseText
    .split("\n\n")
    .filter((p) => p.trim());
  
  return (
    <div className="reading-text text-[var(--text-primary)]">
      {paragraphs.map((paragraph, idx) => (
        <p key={idx} className="mb-6">
          {paragraph.split("\n").map((line, lineIdx) => (
            <span key={lineIdx}>
              {line}
              {lineIdx < paragraph.split("\n").length - 1 && <br />}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
