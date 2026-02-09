# Tadoku - Japanese Reading Practice App

A daily Japanese reading app built with Next.js. Generates immersive, calendar-synced stories for language learning through osmosis.

## 🚀 Quick Start

```bash
cd tadoku
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 📁 Project Structure

```
tadoku/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Home - Today's content
│   │   ├── layout.tsx          # Root layout with fonts
│   │   ├── globals.css         # Design tokens & global styles
│   │   ├── archive/
│   │   │   └── page.tsx        # Archive browser
│   │   └── read/
│   │       └── [id]/
│   │           └── page.tsx    # Reader page (dynamic route)
│   │
│   ├── components/             # React components
│   │   ├── index.ts            # Barrel export
│   │   ├── DateHeader.tsx      # Japanese date display
│   │   ├── ContentCard.tsx     # Story/content cards
│   │   ├── Header.tsx          # Navigation header
│   │   ├── JapaneseText.tsx    # Reading-optimized text
│   │   ├── Reader.tsx          # Main reading component
│   │   └── SideContentViews.tsx # LINE, Diary, Notice styles
│   │
│   ├── lib/                    # Core modules (to be implemented)
│   │   └── mock-data.ts        # Development mock data
│   │
│   └── types/                  # TypeScript definitions
│       ├── index.ts            # Barrel export
│       ├── content.ts          # DailyContent, ContentPiece, etc.
│       ├── character.ts        # Character, CharacterStatic, etc.
│       └── context.ts          # SeasonalContext, CalendarEvent
│
├── plans/                      # Planning documents (parent dir)
│   ├── architecture-draft.md   # System architecture
│   ├── ui-ux-specification.md  # UI/UX design spec
│   └── content-generation-deep-dive.md  # Content strategy
│
└── public/                     # Static assets
```

## 🧩 Components

### Core Components

| Component | Purpose | Props |
|-----------|---------|-------|
| `DateHeader` | Displays Japanese date with season/weather | `date`, `metadata?` |
| `ContentCard` | Clickable card for story/content | `content`, `variant?` |
| `Header` | Navigation header with back button | `title?`, `showBack?` |
| `Reader` | Main reading view | `content` |
| `JapaneseText` | Renders Japanese text with proper typography | `content`, `onWordTap?` |

### Side Content Views

Specialized renderers for different content types:

| Component | Content Type | Description |
|-----------|--------------|-------------|
| `LINEMessage` | `line` | LINE-style chat bubbles |
| `DiaryEntry` | `diary` | Handwritten-style diary container |
| `NoticeBoard` | `sign` | Official notice styling |

## 🎨 Design System

### Colors (CSS Variables)

```css
--bg-primary: #fafafa;      /* Page background */
--bg-secondary: #ffffff;    /* Cards, containers */
--text-primary: #1a1a1a;    /* Main text */
--text-secondary: #666666;  /* Metadata */
--text-muted: #999999;      /* Timestamps */
--accent: #2563eb;          /* Links, interactive */
--border: #e5e5e5;          /* Dividers */
--line-green: #25d366;      /* LINE bubble color */
```

### Typography

- **Japanese text**: Noto Serif JP (serif, for readability)
- **UI text**: Inter (sans-serif)
- **Reading text**: 1.25rem, line-height 2.0

### Utility Classes

```css
.font-japanese      /* Serif font for Japanese */
.reading-text       /* Optimized reading styles */
.content-container  /* Max-width 680px, centered */
.section-divider    /* ◦ ◦ ◦ divider */
.line-bubble        /* LINE message bubbles */
.diary-container    /* Diary styling */
.notice-container   /* Notice board styling */
```

## 📊 Data Types

### DailyContent

```typescript
interface DailyContent {
  date: string;              // "2026-02-07"
  mainStory: ContentPiece;
  sideContent1: ContentPiece;
  sideContent2: ContentPiece;
  metadata: DailyMetadata;
}
```

### ContentPiece

```typescript
interface ContentPiece {
  id: string;
  type: ContentType;         // "main" | "diary" | "line" | etc.
  title: string;             // Japanese title
  titleEn: string;           // English title
  japaneseText: string;      // Full content
  readingTime: number;       // Minutes
  characterFeatured?: string;
  sections?: ContentSection[];
}
```

### ContentType Options

```typescript
type ContentType = 
  | "main"       // Main story
  | "diary"      // Character diary
  | "sign"       // Found text/notices
  | "line"       // LINE messages
  | "overheard"  // Overheard conversation
  | "social"     // Social media post
  | "scene"      // Atmospheric scene
  | "cultural";  // Cultural explanation
```

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/` | Home - Today's content cards |
| `/read/[id]` | Reader - Full content view |
| `/archive` | Archive - Browse past content |

## 🔧 Current Status

### ✅ Completed

- [x] Project scaffolding (Next.js + TypeScript + Tailwind)
- [x] Type definitions for content, characters, context
- [x] UI components (DateHeader, ContentCard, Reader, etc.)
- [x] Page layouts (Home, Reader, Archive)
- [x] Specialized content views (LINE, Diary, Notice)
- [x] Design tokens and global styles
- [x] Mock data for development

### 🚧 In Progress

- [ ] API routes with mock data
- [ ] API contracts definition

### 📋 Pending

- [ ] Context module (Japanese calendar/seasons)
- [ ] Character module (bible management)
- [ ] Generator module (LLM integration via pollinations.ai)
- [ ] QA module (naturalness checking)
- [ ] Postprocess module (furigana addition)
- [ ] Storage module (Supabase)
- [ ] Vercel cron job (daily generation)
- [ ] Word lookup popup
- [ ] Furigana rendering

## 🔜 Next Steps

1. **API Routes**: Create `/api/content/today` and `/api/content/[date]` routes
2. **Supabase Setup**: Create project, define schema, get credentials
3. **Context Module**: Implement Japanese calendar with events
4. **Generator Module**: Integrate pollinations.ai for content generation
5. **Scheduler**: Set up Vercel cron for daily 4 AM JST generation

## 📚 Related Documentation

- [`plans/architecture-draft.md`](../plans/architecture-draft.md) - Full system architecture
- [`plans/ui-ux-specification.md`](../plans/ui-ux-specification.md) - UI/UX design spec
- [`plans/content-generation-deep-dive.md`](../plans/content-generation-deep-dive.md) - Content strategy

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS Variables
- **Fonts**: Noto Serif JP, Inter (via next/font)
- **Database**: Supabase (PostgreSQL) - *to be configured*
- **LLM**: pollinations.ai - *to be integrated*
- **Hosting**: Vercel (planned)

## 💡 Development Notes

### Adding a New Content Type

1. Add type to `ContentType` in `src/types/content.ts`
2. Add icon and label in `ContentCard.tsx`
3. Create specialized view in `SideContentViews.tsx` if needed
4. Update `Reader.tsx` to handle the new type

### Modifying Design Tokens

Edit `src/app/globals.css` `:root` section. All components use CSS variables for colors.

### Mock Data

Currently using hardcoded data in `src/lib/mock-data.ts`. When implementing real APIs, replace imports with fetch calls.

---

*Last updated: 2026-02-09*
