// Content types for the Tadoku reading system

export type ContentType = 
  | "main" 
  | "diary" 
  | "sign" 
  | "line" 
  | "overheard" 
  | "social" 
  | "scene" 
  | "cultural";

export interface ContentPiece {
  id: string;
  type: ContentType;
  title: string;
  titleEn: string;
  japaneseText: string;
  readingTime: number; // in minutes
  characterFeatured?: string;
  sections?: ContentSection[];
}

export interface ContentSection {
  id: string;
  title: string; // e.g., "朝", "昼", "夜"
  text: string;
}

export interface DailyContent {
  date: string; // "2026-02-07"
  mainStory: ContentPiece;
  sideContent1: ContentPiece;
  sideContent2: ContentPiece;
  metadata: DailyMetadata;
}

export interface DailyMetadata {
  weather: string;
  weatherEn: string;
  season: string;
  seasonEn: string;
  featuredCharacter: string;
  generatedAt: string; // ISO date string
}

// For archive browsing
export interface ArchiveEntry {
  date: string;
  title: string;
  titleEn: string;
  hasContent: boolean;
}

export interface ArchiveMonth {
  year: number;
  month: number;
  entries: ArchiveEntry[];
}
