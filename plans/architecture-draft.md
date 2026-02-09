# Tadoku System Architecture - Draft

## Hosting Constraints
- Free tier friendly (Vercel, Supabase, etc.)
- Cloud-based (no laptop left on)
- User has pollinations.ai key (access to many LLMs)

## High-Level Module Breakdown

### Core Modules (Backend)

1. **Context Module** - Date → seasonal/weather/event context
2. **Character Module** - Character bible management
3. **Generator Module** - LLM-based story generation
4. **QA Module** - Naturalness checking
5. **Postprocess Module** - Furigana, formatting
6. **Storage Module** - Archive read/write
7. **Scheduler Module** - Daily job orchestration

### Frontend Module

8. **Web Reader** - React/Vue reading interface

---

## Generation Pipeline Flow

```
4:00 AM JST - Cron Trigger
         │
         ▼
┌─────────────────────────────────────────────────────────┐
│  1. CONTEXT ASSEMBLY                                    │
│     Date → Season, Weather, Events, Themes              │
└─────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────┐
│  2. CHARACTER SELECTION                                 │
│     Pick featured character, load dynamic state         │
└─────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────┐
│  3. CONTENT GENERATION                                  │
│     Main Story + Side Content #1 + Side Content #2      │
│     via pollinations.ai LLM                             │
└─────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────┐
│  4. QA CHECK                                            │
│     Naturalness rating 1-10                             │
│     If < 7: regenerate with feedback (max 2 retries)    │
└─────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────┐
│  5. POST-PROCESSING                                     │
│     Add selective furigana, format text                 │
└─────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────┐
│  6. STORAGE                                             │
│     Save to Supabase, update character state            │
└─────────────────────────────────────────────────────────┘
         │
         ▼
     Done! Content ready for reading
```

---

## Tech Stack (Initial Proposal)

| Layer | Technology | Hosting |
|-------|------------|---------|
| Frontend | Next.js (React) | Vercel |
| Backend API | Next.js API routes | Vercel |
| Database | Supabase (PostgreSQL) | Supabase free tier |
| File Storage | Supabase Storage | Supabase |
| LLM | Via pollinations.ai | External API |
| Scheduler | Vercel Cron or GitHub Actions | Free tier |

---

## Module Details

### 1. Context Module
```typescript
interface ContextModule {
  getSeasonalContext(date: Date): SeasonalContext;
}

interface SeasonalContext {
  season: "spring" | "summer" | "autumn" | "winter";
  weather: string;           // "Cold, maybe light snow"
  upcomingEvents: string[];  // ["Valentine's Day in 1 week"]
  themes: string[];          // ["Staying warm", "chocolate shopping"]
}
```
- **Dependencies**: Japanese calendar data (hardcoded or external)
- **Location**: `/lib/context/`

### 2. Character Module
```typescript
interface CharacterModule {
  getCharacter(id: string): Character;
  getAllCharacters(): Character[];
  updateDynamicState(id: string, event: string): void;
}
```
- **Dependencies**: Character bible stored in DB or JSON files
- **Location**: `/lib/characters/`

### 3. Generator Module
```typescript
interface GeneratorModule {
  generateMainStory(context: SeasonalContext, character: Character): Promise<string>;
  generateSideContent(type: ContentType, context: SeasonalContext): Promise<string>;
}
```
- **Dependencies**: pollinations.ai API
- **Location**: `/lib/generator/`

### 4. QA Module
```typescript
interface QAModule {
  checkNaturalness(text: string): Promise<QAResult>;
}

interface QAResult {
  rating: number;            // 1-10
  issues: string[];
  suggestions: string[];
}
```
- **Dependencies**: pollinations.ai API
- **Location**: `/lib/qa/`

### 5. Postprocess Module
```typescript
interface PostprocessModule {
  addFurigana(text: string): string;  // Selective, for N3+ kanji
  formatForDisplay(text: string): FormattedText;
}
```
- **Dependencies**: Kuromoji or similar morphological analyzer
- **Location**: `/lib/postprocess/`

### 6. Storage Module
```typescript
interface StorageModule {
  saveDailyContent(content: DailyContent): Promise<void>;
  getDailyContent(date: string): Promise<DailyContent | null>;
  getArchiveRange(start: Date, end: Date): Promise<DailyContent[]>;
}
```
- **Dependencies**: Supabase client
- **Location**: `/lib/storage/`

### 7. Scheduler Module
```typescript
interface SchedulerModule {
  runDailyGeneration(): Promise<void>;
}
```
- **Trigger**: Vercel Cron at 19:00 UTC (4 AM JST)
- **Location**: `/api/cron/generate`

### 8. Web Reader
- **Pages**: Home (today), Archive, Settings
- **Components**: Reader, WordLookup, Navigation
- **Location**: `/app/` (Next.js App Router)

---

## Data Models

### DailyContent
```typescript
interface DailyContent {
  date: string;              // "2026-02-07"
  mainStory: ContentPiece;
  sideContent1: ContentPiece;
  sideContent2: ContentPiece;
  metadata: {
    weather: string;
    season: string;
    featuredCharacter: string;
    generatedAt: Date;
  };
}

interface ContentPiece {
  type: "main" | "diary" | "sign" | "line" | "overheard" | "social" | "scene" | "cultural";
  title: string;
  japaneseText: string;
  readingTime: number;       // in minutes
  characterFeatured?: string;
}
```

### Character
```typescript
interface Character {
  id: string;                // "tanaka", "yui", etc.
  name: string;              // "田中さん"
  static: {
    age: number;
    role: string;
    personality: string[];
    speechStyle: string;
    background: string;
  };
  dynamic: {
    recentEvents: string[];  // last 3-5 mentions
    currentMood: string;
    lastUpdated: Date;
  };
}
```

### ArchiveEntry
```typescript
interface ArchiveEntry {
  id: string;
  date: string;
  content: DailyContent;
  createdAt: Date;
}
```

---

## Project Folder Structure

```
tadoku/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Home - todays content
│   ├── archive/
│   │   └── page.tsx              # Archive browser
│   ├── settings/
│   │   └── page.tsx              # User settings
│   └── api/
│       ├── cron/
│       │   └── generate/route.ts # Daily generation cron
│       ├── content/
│       │   ├── today/route.ts    # Get todays content
│       │   └── [date]/route.ts   # Get specific date
│       └── characters/
│           └── route.ts          # Get character data
│
├── lib/                          # Core modules
│   ├── context/
│   │   ├── index.ts
│   │   ├── calendar.ts           # Japanese calendar data
│   │   └── seasonal.ts           # Season/weather logic
│   ├── characters/
│   │   ├── index.ts
│   │   └── bible.ts              # Character management
│   ├── generator/
│   │   ├── index.ts
│   │   ├── prompts.ts            # LLM prompt templates
│   │   └── llm.ts                # pollinations.ai client
│   ├── qa/
│   │   ├── index.ts
│   │   └── checker.ts            # Naturalness checker
│   ├── postprocess/
│   │   ├── index.ts
│   │   ├── furigana.ts           # Furigana addition
│   │   └── formatter.ts          # Text formatting
│   └── storage/
│       ├── index.ts
│       └── supabase.ts           # Supabase client
│
├── components/                   # React components
│   ├── Reader.tsx
│   ├── WordLookup.tsx
│   ├── ContentCard.tsx
│   └── Navigation.tsx
│
├── types/                        # TypeScript types
│   ├── content.ts
│   ├── character.ts
│   └── context.ts
│
└── supabase/
    └── migrations/               # DB schema
```

---

## API Routes

| Route | Method | Purpose |
|-------|--------|---------|
| GET /api/content/today | GET | Get todays content |
| GET /api/content/[date] | GET | Get content by date |
| POST /api/cron/generate | POST | Trigger daily generation |
| GET /api/characters | GET | Get all characters |

---

## Database Schema - Supabase

```sql
-- Daily content archive
CREATE TABLE content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE UNIQUE NOT NULL,
  main_story JSONB NOT NULL,
  side_content_1 JSONB NOT NULL,
  side_content_2 JSONB NOT NULL,
  metadata JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Character dynamic state
CREATE TABLE characters (
  id TEXT PRIMARY KEY,
  static_data JSONB NOT NULL,
  dynamic_data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Generation logs for debugging
CREATE TABLE generation_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL,
  status TEXT NOT NULL,
  attempts INT DEFAULT 1,
  error TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Next Steps
- [ ] Review this architecture
- [ ] Set up Next.js project
- [ ] Configure Supabase
- [ ] Implement modules one by one
