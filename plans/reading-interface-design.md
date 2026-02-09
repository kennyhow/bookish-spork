# Reading Interface Design

## Design Philosophy

**The interface should disappear.** 

Reading is the entire point. Every UI element that isn't the Japanese text is a distraction. The goal is to make it feel like you're reading a story, not using an app.

---

## Platform Decision

**Recommendation: Web app (mobile-first, works on desktop)**

Why:
- Read anywhere (phone in bed, tablet on couch, desktop at desk)
- No app store approval needed
- Easy to iterate on design
- Can still work offline with PWA caching

---

## The Daily Reading Experience

### Entry Point: Today's Content

```
┌─────────────────────────────────────┐
│                                     │
│         2月7日 金曜日                │
│         Late Winter, Cold           │
│                                     │
│    ┌───────────────────────────┐    │
│    │                           │    │
│    │    ☕ 朝日カフェにて       │    │
│    │    At Cafe Asahi          │    │
│    │                           │    │
│    │    Main Story             │    │
│    │    ~15 min read           │    │
│    │                           │    │
│    └───────────────────────────┘    │
│                                     │
│    ┌─────────┐  ┌─────────┐         │
│    │ 📝 Diary│  │ 💬 LINE │         │
│    │  5 min  │  │  3 min  │         │
│    └─────────┘  └─────────┘         │
│                                     │
│    ─────────────────────────────    │
│    Previously: Feb 6                │
│    Archive: 45 episodes             │
│                                     │
└─────────────────────────────────────┘
```

**Design decisions:**
- Today's content is prominent
- Time estimates help you plan
- Archive is accessible but not distracting
- No progress bars, streaks, or gamification

---

## Reading View: Main Story

### Clean Reading Mode (Default)

```
┌─────────────────────────────────────┐
│  ←    2月7日 · 朝                  ≡│
├─────────────────────────────────────┤
│                                     │
│  朝、目が覚めると、窓の外はまだ     │
│  暗かった。カーテンを開けると、     │
│  白い雪が降っていた。               │
│                                     │
│  「あ、雪だ……」                     │
│                                     │
│  今日は金曜日。仕事がある。         │
│  急いで支度をしなければ。            │
│                                     │
│  ─────────────────────────          │
│                                     │
│  朝ごはんは、トーストとコーヒー。    │
│  窓の外を見ながら、食べる。          │
│  雪はまだ降っている。                │
│                                     │
│  マンションを出ると、寒い風が        │
│  頬を刺した。                       │
│                                     │
│  「寒いな……今日は」                 │
│                                     │
│  駅まで歩く。雪はあまり積もって      │
│  いない。よかった。                  │
│                                     │
│            ◦ ◦ ◦                    │
│                                     │
└─────────────────────────────────────┘
```

**Key features:**
- Japanese text is the star - large, readable font
- Generous line spacing for comfortable reading
- Minimal chrome (just back button and menu)
- Furigana appears only for harder words (based on your Chinese advantage)

### Furigana Strategy

Since you read Chinese, we're selective about furigana:

```
Always show furigana:
- Names: 田中 (たなか), ゆい
- Place names: 朝日 (あさひ), 渋谷 (しぶや)
- Uncommon readings: 五月雨 (さみだれ)

Skip furigana:
- Common kanji: 寒い, 食べる, 行く, 会社
- Obvious from Chinese: 雪, 雨, 電車, 駅
- Numbers: 一つ, 二人, 三月
```

### Interactive Elements (Subtle)

**Tap/click on any word:**
```
┌─────────────────────────────────────┐
│  ……寒い風が頬を刺した。             │
│         ↓ tap "頬"                  │
│  ┌─────────────────────────┐        │
│  │ 頬 (ほほ)               │        │
│  │ cheek                  │        │
│  │ cheek, face (body part)│        │
│  └─────────────────────────┘        │
│                                     │
└─────────────────────────────────────┘
```

**Design decisions:**
- No highlighting of words by default (distracting)
- Tap-to-lookup is optional, not pushed
- Definition popup is minimal, dismisses on scroll
- No "add to flashcard" button (you have Anki)

---

## Section Navigation

Main stories have time-based sections. Smooth transitions:

```
┌─────────────────────────────────────┐
│                                     │
│  【08:00】朝 ────────────── 1/5     │
│                                     │
│  (story content)                    │
│                                     │
│                                     │
│                                     │
│                                     │
│                                     │
│            ◦ ◦ ◦ ◦ ○                │
│                                     │
│         [ Continue → ]              │
│                                     │
└─────────────────────────────────────┘
```

**Design decisions:**
- Progress dots (subtle, not percentage)
- "Continue" button to next section
- Can also swipe/scroll to next section
- Section headers show time of day

---

## Side Content Presentation

After main story, prompt for side content:

```
┌─────────────────────────────────────┐
│                                     │
│         今日のメインは終わり！       │
│                                     │
│    Side content available:          │
│                                     │
│    ┌───────────────────────────┐    │
│    │ 📝 ゆりの日記             │    │
│    │    Yui's Diary            │    │
│    │    ~5 min                 │    │
│    └───────────────────────────┘    │
│                                     │
│    ┌───────────────────────────┐    │
│    │ 💬 LINEメッセージ         │    │
│    │    From: 佐藤さん         │    │
│    │    ~3 min                 │    │
│    └───────────────────────────┘    │
│                                     │
│    [ Done for today ]               │
│                                     │
└─────────────────────────────────────┘
```

### Side Content: Different Visual Treatments

**Diary Entry:**
```
┌─────────────────────────────────────┐
│  ←    ゆりの日記                    │
├─────────────────────────────────────┤
│  ┌─────────────────────────────┐    │
│  │                             │    │
│  │  2月7日（金）               │    │
│  │  雪                         │    │
│  │                             │    │
│  │  今日は雪が降った。         │    │
│  │  朝、起きたら外が白かった。 │    │
│  │  きれいだったけど、寒かった │    │
│  │  ……                        │    │
│  │                             │    │
│  └─────────────────────────────┘    │
│                                     │
│  (handwritten-style container)      │
│                                     │
└─────────────────────────────────────┘
```

**LINE Message:**
```
┌─────────────────────────────────────┐
│  ←    LINE                          │
├─────────────────────────────────────┤
│                                     │
│         佐藤さん 12:34              │
│                                     │
│  ┌──────────────────────────┐       │
│  │ 明日の会議、3時からに     │       │
│  │ なりました！              │       │
│  └──────────────────────────┘       │
│                                     │
│  ┌──────────────────────────┐       │
│  │ 大丈夫ですか？            │       │
│  └──────────────────────────┘       │
│                                     │
│           ┌──────────────────┐      │
│           │ はい、大丈夫です  │      │
│           └──────────────────┘      │
│                                     │
│           ┌──────────────────┐      │
│           │ わかりました！    │      │
│           └──────────────────┘      │
│                                     │
└─────────────────────────────────────┘
```

**Found Text (Sign/Notice):**
```
┌─────────────────────────────────────┐
│  ←    掲示板で見つけた              │
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────┐    │
│  │     お 知 ら せ              │    │
│  │                             │    │
│  │  来週の月曜日（2月10日）    │    │
│  │  エレベーターの点検を       │    │
│  │  行います。                 │    │
│  │                             │    │
│  │  時間：9:00〜17:00          │    │
│  │  ご迷惑をおかけしますが、   │    │
│  │  よろしくお願いいたします。 │    │
│  │                             │    │
│  │        管理会社             │    │
│  └─────────────────────────────┘    │
│                                     │
│  (official notice styling)          │
│                                     │
└─────────────────────────────────────┘
```

---

## Archive View

```
┌─────────────────────────────────────┐
│  ←    Archive                       │
├─────────────────────────────────────┤
│                                     │
│  2026年2月                          │
│                                     │
│  7日 (金)  朝日カフェにて           │
│  6日 (木)  雪の日の散歩             │
│  5日 (水)  佐藤さんとランチ         │
│  4日 (火)  おばあちゃんの訪問       │
│  3日 (月)  節分の豆まき             │
│  2日 (日)  ゆいと公園で             │
│  1日 (土)  新しい月                 │
│                                     │
│  ─────────────────────────────      │
│                                     │
│  2026年1月                          │
│                                     │
│  31日 (金) ……                       │
│  30日 (木) ……                       │
│  (collapsed, tap to expand)         │
│                                     │
└─────────────────────────────────────┘
```

---

## Optional Features (Can Add Later)

### Audio Narration
- Play button in reading view
- Speed control (0.75x, 1x, 1.25x)
- Highlights current sentence

### Dark Mode
- System preference detection
- Manual toggle

### Font Options
- Serif (more book-like)
- Sans-serif (cleaner)
- Size adjustment

### Vocabulary Export
- Export words you looked up
- Format for Anki import

---

## What We're NOT Including

| Feature | Why not |
|---------|---------|
| Progress bars | Creates pressure, not immersion |
| Streaks/badges | Gamification distracts from reading |
| Daily reminders (aggressive) | One gentle notification is enough |
| Social features | This is personal |
| Leaderboards | Not a competition |
| "Words learned" counter | You have Anki for tracking |

---

## Summary

The reading interface is:
- **Text-first** - Japanese is the star
- **Minimal chrome** - UI disappears while reading
- **Tap-to-lookup** - Optional, not pushed
- **Varied presentations** - Different content types feel different
- **Archive access** - Re-read anytime
- **No gamification** - Reading is the reward
