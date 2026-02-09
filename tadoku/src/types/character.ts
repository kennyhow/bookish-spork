// Character types for the Tadoku reading system

export interface CharacterStatic {
  name: string; // "田中さん"
  nameEn: string; // "Tanaka-san"
  age: number;
  role: string;
  roleEn: string;
  personality: string[];
  personalityEn: string[];
  speechStyle: string;
  speechStyleEn: string;
  background: string;
  backgroundEn: string;
}

export interface CharacterDynamic {
  recentEvents: string[]; // last 3-5 mentions
  currentMood: string;
  currentMoodEn: string;
  lastUpdated: string; // ISO date string
}

export interface Character {
  id: string; // "tanaka", "yui", etc.
  static: CharacterStatic;
  dynamic: CharacterDynamic;
}

// Character IDs as const for type safety
export const CHARACTER_IDS = [
  "protagonist",
  "tanaka",
  "yui", 
  "sato",
  "obaachan",
] as const;

export type CharacterId = typeof CHARACTER_IDS[number];
