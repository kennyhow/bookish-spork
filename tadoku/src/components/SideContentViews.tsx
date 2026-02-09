"use client";

import { ContentPiece } from "@/types";

interface LINEMessageProps {
  content: ContentPiece;
}

export function LINEMessage({ content }: LINEMessageProps) {
  // Parse LINE-style messages
  const lines = content.japaneseText.split("\n").filter((l) => l.trim());
  
  interface Message {
    sender?: string;
    time?: string;
    text: string;
    isSent: boolean;
  }
  
  const messages: Message[] = [];
  let currentSender: string | undefined;
  let currentTime: string | undefined;
  
  for (const line of lines) {
    // Check if it's a sender line (e.g., "佐藤さん 12:34")
    const senderMatch = line.match(/^(.+?)\s+(\d{1,2}:\d{2})$/);
    if (senderMatch && !line.includes("はい") && !line.includes("わかり")) {
      currentSender = senderMatch[1];
      currentTime = senderMatch[2];
      continue;
    }
    
    // Determine if sent or received
    const isSent = line.includes("はい") || 
                   line.includes("わかり") || 
                   line.includes("ありがとう") ||
                   line.includes("👍") ||
                   line.includes("🙏");
    
    messages.push({
      sender: currentSender,
      time: currentTime,
      text: line,
      isSent,
    });
  }
  
  return (
    <div className="bg-[#abc7bd] min-h-[300px] p-4 rounded-lg">
      {/* Header */}
      {messages[0]?.sender && (
        <div className="text-center mb-4 pb-2 border-b border-white/30">
          <span className="text-sm font-medium text-white/90">
            {messages[0].sender}
          </span>
          {messages[0].time && (
            <span className="text-xs text-white/70 ml-2">
              {messages[0].time}
            </span>
          )}
        </div>
      )}
      
      {/* Messages */}
      <div className="space-y-3">
        {messages.slice(1).map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.isSent ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`line-bubble ${
                msg.isSent ? "sent" : "received"
              } font-japanese text-sm`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DiaryEntry({ content }: LINEMessageProps) {
  return (
    <div className="diary-container">
      <div className="font-japanese">
        {/* Date header from content */}
        <div className="text-sm text-[var(--text-secondary)] mb-4 pb-2 border-b border-[#e8e4d9]">
          {content.title}
        </div>
        
        {/* Diary content */}
        <div className="reading-text text-base leading-relaxed">
          {content.japaneseText.split("\n").map((line, idx) => (
            <p key={idx} className="mb-3">
              {line || "\u00A0"}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NoticeBoard({ content }: LINEMessageProps) {
  return (
    <div className="notice-container">
      <div className="font-japanese text-center">
        {/* Title */}
        <div className="text-lg font-bold mb-4 tracking-widest">
          お　知　ら　せ
        </div>
        
        {/* Content */}
        <div className="text-left reading-text text-base">
          {content.japaneseText.split("\n").map((line, idx) => (
            <p key={idx} className="mb-2">
              {line || "\u00A0"}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
