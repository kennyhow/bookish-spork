# UI/UX Specification - Tadoku Reader

## Design Philosophy
- **Text-first**: Japanese content is the star
- **Minimal chrome**: UI disappears while reading
- **Calm**: No gamification, no pressure
- **Mobile-first**: Primary use is on phone

---

## Design Tokens

### Colors
```css
/* Light mode (default) */
--bg-primary: #fafafa;        /* Off-white, easier on eyes */
--bg-secondary: #ffffff;      /* Cards, containers */
--text-primary: #1a1a1a;      /* Main Japanese text */
--text-secondary: #666666;    /* Metadata, labels */
--text-muted: #999999;        /* Timestamps, hints */
--accent: #2563eb;            /* Links, interactive */
--border: #e5e5e5;            /* Subtle dividers */

/* Dark mode (optional future) */
--bg-primary: #0a0a0a;
--bg-secondary: #1a1a1a;
--text-primary: #f5f5f5;
--text-secondary: #a0a0a0;
```

### Typography
```css
/* Japanese text - serif for readability */
--font-japanese: "Noto Serif JP", "Hiragino Mincho ProN", serif;

/* UI elements - clean sans-serif */
--font-ui: "Inter", "Hiragino Sans", system-ui, sans-serif;

/* Sizes */
--text-lg: 1.25rem;     /* Main story text */
--text-base: 1rem;      /* UI text */
--text-sm: 0.875rem;    /* Metadata */
--text-xs: 0.75rem;     /* Timestamps */

/* Line height - generous for reading */
--leading-relaxed: 2.0;  /* Japanese benefits from more space */
```

### Spacing
```css
--space-1: 0.25rem;
--space-2: 0.5rem;
--space-4: 1rem;
--space-6: 1.5rem;
--space-8: 2rem;
--content-max-width: 680px;  /* Optimal reading width */
```

---

## Page Inventory

### 1. Home Page (`/`)
**Purpose**: Today's content entry point

**States**:
- Default: Shows today's content cards
- Loading: Skeleton placeholders
- Error: Friendly error message with retry

**Elements**:
- Date header (Japanese format)
- Main story card (prominent)
- Side content cards (2 smaller)
- Archive link (subtle, bottom)

### 2. Reader Page (`/read/[contentId]`)
**Purpose**: Immersive reading experience

**States**:
- Reading: Clean text display
- Word lookup: Popup on tap
- Section navigation: Progress dots

**Elements**:
- Minimal header (back button + date)
- Japanese text (large, readable)
- Section divider (◦ ◦ ◦)
- Progress indicator (subtle dots)
- Continue button

### 3. Archive Page (`/archive`)
**Purpose**: Browse past content

**States**:
- Month view: List of days
- Expanded month: Full list

**Elements**:
- Month headers (collapsible)
- Day entries with title preview
- Back to today link

### 4. Settings Page (`/settings`) - Optional Future
**Purpose**: User preferences

**Elements**:
- Dark mode toggle
- Font size slider
- Notification preferences

---

## Component Hierarchy

```
App
├── Layout
│   ├── Header
│   │   ├── BackButton
│   │   ├── PageTitle
│   │   └── MenuButton
│   └── Footer (minimal or none)
│
├── Pages
│   ├── HomePage
│   │   ├── DateHeader
│   │   ├── MainStoryCard
│   │   ├── SideContentCard (x2)
│   │   └── ArchiveLink
│   │
│   ├── ReaderPage
│   │   ├── ReaderHeader
│   │   ├── JapaneseText
│   │   │   └── FuriganaSpan
│   │   ├── SectionDivider
│   │   ├── ProgressDots
│   │   └── ContinueButton
│   │   ├── WordLookupPopup
│   │   └── SideContentVariants
│   │       ├── DiaryContainer
│   │       ├── LINEMessageThread
│   │       └── NoticeBoard
│   │
│   └── ArchivePage
│       ├── MonthGroup
│       │   └── ArchiveEntry (xN)
│       └── BackToTodayLink
│
└── Shared
    ├── ContentCard
    ├── LoadingSkeleton
    ├── ErrorMessage
    └── IconButton
```

---

## Component Specifications

### DateHeader
```
┌─────────────────────────────────────┐
│  2月7日 金曜日                       │
│  Late Winter, Cold                  │
└─────────────────────────────────────┘
```
- Japanese date (large, serif)
- English subtitle (small, muted)
- Season/weather context

### MainStoryCard
```
┌─────────────────────────────────────┐
│                                     │
│    ☕ 朝日カフェにて                 │
│    At Cafe Asahi                    │
│                                     │
│    Main Story                       │
│    ~15 min read                     │
│                                     │
└─────────────────────────────────────┘
```
- Large tap target
- Emoji icon for visual variety
- Bilingual title
- Content type + reading time
- Tap → navigate to reader

### SideContentCard
```
┌─────────────┐  ┌─────────────┐
│ 📝 Diary    │  │ 💬 LINE     │
│  5 min      │  │  3 min      │
└─────────────┘  └─────────────┘
```
- Smaller, side-by-side
- Icon + type label
- Reading time
- Different color per type (subtle)

### JapaneseText
- Font: Noto Serif JP
- Size: 1.25rem (adjustable)
- Line-height: 2.0
- Paragraph spacing: 1.5rem
- Max-width: 680px
- Text alignment: left (not justified)

### FuriganaSpan
```html
<ruby>
  田中<rt>たなか</rt>
</ruby>
```
- Only for N3+ kanji, names, uncommon readings
- Small text above (0.5em)
- Color: slightly muted

### WordLookupPopup
```
┌─────────────────────┐
│ 頬 (ほほ)           │
│ cheek               │
│ cheek, face         │
└─────────────────────┘
```
- Appears on word tap
- Dismisses on scroll or tap outside
- Shows: kanji, reading, English gloss
- No "add to flashcard" button

### ProgressDots
```
      ◦ ◦ ◦ ◦ ○
```
- 5 dots max (one per section)
- Filled = completed
- Subtle, not distracting

### LINEMessageThread
```
         佐藤さん 12:34

┌──────────────────────────┐
│ 明日の会議、3時からに     │
│ なりました！              │
└──────────────────────────┘

          ┌──────────────────┐
          │ わかりました！    │
          └──────────────────┘
```
- LINE-style bubbles
- Left = received, Right = sent
- Timestamp at top
- Green accent color (LINE brand)

### DiaryContainer
```
┌─────────────────────────────┐
│                             │
│  2月7日（金）               │
│  雪                         │
│                             │
│  今日は雪が降った。         │
│  ……                        │
│                             │
└─────────────────────────────┘
```
- Handwritten-style container
- Slightly off-white background
- Date + weather header
- More intimate feeling

### MonthGroup (Archive)
```
2026年2月

7日 (金)  朝日カフェにて
6日 (木)  雪の日の散歩
5日 (水)  佐藤さんとランチ
```
- Month header (sticky)
- Day entries (tap to read)
- Show title preview

---

## Interaction Patterns

### Navigation Flow
```
Home → Tap Main Story → Reader (main) → Tap Side Content → Reader (side) → Home
                    ↘ Archive → Tap Entry → Reader → Back to Archive
```

### Word Lookup
1. User taps word
2. Popup appears near tap location
3. User scrolls → popup dismisses
4. Or taps outside → popup dismisses

### Section Progress
1. User scrolls through sections
2. Progress dots update automatically
3. "Continue" button at bottom for explicit navigation

### Archive Browsing
1. Months listed newest first
2. Current month expanded by default
3. Tap month header to collapse/expand
4. Tap entry to read

---

## Responsive Breakpoints

```css
/* Mobile first (default): 320px - 639px */
/* Tablet: 640px+ */
/* Desktop: 1024px+ */

/* Mobile: Full width, minimal margins */
.reader {
  padding: 0 1rem;
}

/* Tablet+: Centered with max-width */
@media (min-width: 640px) {
  .reader {
    max-width: 680px;
    margin: 0 auto;
    padding: 0 2rem;
  }
}

/* Desktop: Even more breathing room */
@media (min-width: 1024px) {
  .reader {
    padding: 0 4rem;
  }
}
```

---

## Accessibility

- **Font scaling**: Respects user's system font size
- **Contrast**: WCAG AA compliant (4.5:1 minimum)
- **Touch targets**: Minimum 44x44px
- **Screen reader**: Semantic HTML, proper headings
- **Motion**: Respects `prefers-reduced-motion`

---

## Animation Guidelines

**Subtle, purposeful animations only:**
- Page transitions: 200ms fade
- Popup appear: 150ms scale + fade
- Card hover: Subtle lift (desktop only)

**No animations for:**
- Text appearance (distracting)
- Auto-playing carousels
- Progress indicators that move constantly

---

## Next Steps

1. Create Figma/sketch mockups (optional)
2. Scaffold Next.js project
3. Build components in isolation (Storybook optional)
4. Assemble pages
5. Add interactions
