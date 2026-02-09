# Content Generation Strategy - Osmosis-Focused Design

## Core Philosophy

**This system is for pure immersion. No tracking, no SRS, no difficulty calibration.**

You read. The Japanese sinks in. That's it.

The goal is simple: **Generate good, natural Japanese content daily and get out of the way.**

---

## What We're NOT Building

| Not included | Why |
|--------------|-----|
| Vocabulary tracking database | You have Anki for SRS |
| Spiraling algorithm | Natural repetition happens organically |
| Difficulty calibration loop | Trust the process; volume matters more than precision |
| Word count quotas | Reading should feel natural, not gamified |
| Progress metrics | The reward is reading itself |

---

## The Simplified Daily Pipeline

```
4:00 AM - Daily Generation
│
├─► LOAD CONTEXT
│   ├── Date → Season, weather, upcoming events
│   └── Character bible → Current states, recent events
│
├─► GENERATE
│   ├── Main story (800-1200 characters)
│   ├── Side content #1 (300-500 characters)
│   └── Side content #2 (200-300 characters)
│
├─► QA (lightweight - single pass)
│   └── Naturalness check: Is this good Japanese?
│
├─► POST-PROCESS
│   ├── Add furigana to harder kanji
│   └── Update character bible (what happened today)
│
└─► DELIVER
    ├── Store in archive
    └── Notify user
```

---

## 1. Content Source: Pure Fictional + Calendar Sync

No real news. Just a fictional world that breathes with Japan's calendar.

### Seasonal Context Engine

```
Date Input → Context Output
│
├── Season: Winter/Spring/Summer/Autumn
├── Weather: Realistic for Tokyo this time of year
├── Events: Holidays, seasonal activities
└── Themes: What's on people's minds
```

**Example: February 7th**
- Season: Late winter
- Weather: Cold, maybe light snow
- Upcoming: Valentine's Day in 1 week
- Themes: Staying warm, chocolate shopping, cold mornings

**Example: March 25th**
- Season: Early spring
- Weather: Mild, cherry blossoms starting
- Upcoming: Hanami season, new school year
- Themes: Sakura, graduation, new beginnings

### Event Calendar (Built into the system)

```
January:
  - お正月 (New Year) - Jan 1-3
  - 成人の日 (Coming of Age) - 2nd Monday
  
February:
  - 節分 (Setsubun) - Feb 3
  - バレンタイン (Valentine's) - Feb 14

March:
  - ひな祭り (Doll Festival) - Mar 3
  - 卒業式 (Graduation) - Late March
  - 桜 (Cherry blossoms) - Late March

April:
  - 入学式 (Entrance ceremony) - Early April
  - 新生活 (New life season)

May:
  - ゴールデンウィーク (Golden Week) - May 3-5
  - 母の日 (Mother's Day)

June:
  - 梅雨 (Rainy season) - Mid-June
  - 父の日 (Father's Day)

July:
  - 七夕 (Tanabata) - July 7
  - 夏祭り (Summer festivals) - Throughout
  - 花火 (Fireworks) - Late July

August:
  - お盆 (Obon) - Mid August
  - 夏休み (Summer vacation)

September:
  - 敬老の日 (Respect for Aged) - 3rd Monday
  - 秋分の日 (Autumn Equinox)

October:
  - ハロウィン (Halloween) - Oct 31
  - 紅葉 (Autumn leaves) - Starting

November:
  - 文化の日 (Culture Day) - Nov 3
  - 勤労感謝の日 (Labor Thanksgiving) - Nov 23
  - 紅葉 (Peak autumn colors)

December:
  - クリスマス (Christmas) - Dec 25
  - 忘年会 (Year-end parties) - Throughout
  - 大晦日 (New Year's Eve) - Dec 31
```

---

## 2. Daily Content Package

```
Daily Content:
│
├── MAIN STORY (800-1200 characters, ~15 min read)
│   └── Slice-of-life narrative
│       Morning → Afternoon → Evening structure
│       One of the 5 characters features prominently
│
├── SIDE CONTENT #1 (300-500 characters, ~5 min)
│   └── Rotating types:
│       Mon: Character diary
│       Tue: Found text (sign, notice, label)
│       Wed: LINE message thread
│       Thu: Overheard conversation
│       Fri: Social media post
│       Sat: Short scene (weather, atmosphere)
│       Sun: Cultural moment (explanation of something)
│
└── SIDE CONTENT #2 (200-300 characters, ~3 min)
    └── Different type from #1
        Quick, varied, keeps things fresh
```

**Total daily: ~1300-2000 characters, ~25 min reading**

---

## 3. Character Bible (Simplified)

We still need this for consistency - so Tanaka doesn't suddenly have a wife he's never mentioned, or Yui doesn't forget she has exams.

### Structure

```
Character Entry:
│
├── STATIC (never changes)
│   ├── Name, age, role
│   ├── Personality traits
│   ├── Speech style
│   └── Background
│
└── DYNAMIC (updated after each episode)
    ├── Recent events (last 3-5 mentions)
    └── Current mood/situation
```

### The Five Characters

**あなた (You)**
- Role: Protagonist
- Background: New to the neighborhood, learning Japanese life
- Speech: Evolving from polite to casual as relationships deepen

**田中さん (Tanaka-san)**
- Age: 50s
- Role: Cafe Asahi owner
- Personality: Warm, paternal, slightly old-fashioned
- Speech: Polite keigo, service language
- Background: Widower, daughter lives in Osaka

**ゆい (Yui)**
- Age: 20
- Role: University student
- Personality: Cheerful, curious, sometimes anxious about future
- Speech: Casual, young, uses text-speak
- Background: Met you at the park, becoming a close friend

**佐藤さん (Sato-san)**
- Age: 35
- Role: Coworker at your office
- Personality: Professional but friendly, office-appropriate
- Speech: Workplace polite, occasionally casual after work
- Background: Been at the company 5 years, knows the ropes

**おばあちゃん (Obaachan)**
- Age: 70s
- Role: Elderly neighbor
- Personality: Kind, talkative, loves sharing wisdom
- Speech: Old-fashioned, slower, uses proverbs
- Background: Lived in the neighborhood her whole life

---

## 4. Quality Assurance (Minimal)

Single check: **Is this natural Japanese?**

```
QA Prompt:
"Rate this Japanese text on naturalness (1-10). 
Flag any unnatural phrasing. Suggest fixes if rating < 7."

If rating < 7: Regenerate with feedback
If rating >= 7: Accept
```

Max 2 regeneration attempts. If still not great, accept anyway - perfection isn't the goal, volume is.

---

## 5. Post-Processing

### Furigana Addition

Since you read Chinese, we only add furigana to:
- Uncommon kanji (above N3 level)
- Names and places
- Words where the reading is unpredictable

We skip furigana for common kanji you likely recognize.

### Archive Storage

Each day's content is saved for re-reading:

```
/archive
  /2026
    /02-february
      /07
        - main-story.md
        - side-1.md
        - side-2.md
        - metadata.json (date, weather, characters featured)
```

---

## 6. What This System Delivers

**Daily:**
- ~1500 characters of natural Japanese
- ~25 minutes of reading
- Variety of text types (narrative, dialogue, messages, signs)
- Culturally authentic content synced to Japan's calendar

**Monthly:**
- ~45,000 characters of input
- ~12 hours of reading practice
- Deep familiarity with 5 characters
- Exposure to all major Japanese seasonal events

**Yearly:**
- ~500,000+ characters of input
- ~150 hours of reading
- Natural progression from N5 → N4 → N3 territory
- A lived experience of a full Japanese year

---

## Summary

| Component | Approach |
|-----------|----------|
| Content source | Fictional + calendar sync |
| Difficulty | Consistent "gentle N4" prompt |
| Tracking | None (pure osmosis) |
| QA | Single naturalness check |
| Consistency | Simple character bible |
| Archive | Yes, for re-reading |

**The system gets out of your way. You just read.**
