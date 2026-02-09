// Mock data for development - based on prototype stories
import { DailyContent, Character, SeasonalContext } from "@/types";

export const mockDailyContent: DailyContent = {
  date: "2026-02-07",
  mainStory: {
    id: "main-2026-02-07",
    type: "main",
    title: "朝日カフェにて",
    titleEn: "At Cafe Asahi",
    japaneseText: `朝、目が覚めると、窓の外はまだ暗かった。カーテンを開けると、白い雪が降っていた。

「あ、雪だ……」

今日は金曜日。仕事がある。急いで支度をしなければ。

朝ごはんは、トーストとコーヒー。窓の外を見ながら、食べる。雪はまだ降っている。

マンションを出ると、寒い風が頬を刺した。

「寒いな……今日は」

駅まで歩く。雪はあまり積もっていない。よかった。

電車に乗ると、いつもの席が空いていた。窓側の席。外を見ると、屋根に雪が積もっている。

会社に着くと、佐藤さんがいた。

「おはようございます。今日は寒いですね」

「おはようございます。本当に寒いです」

お昼は、朝日カフェでサンドイッチを買った。田中さんが笑顔で迎えてくれた。

「いらっしゃいませ。今日は寒いから、温かいコーヒーをどうぞ」

「ありがとうございます」

カフェの窓から、雪が見える。静かに降っている。

仕事が終わって、家に帰る道で、ゆいに会った。

「あ！偶然だね」

「本当だね。どこに行くの？」

「本屋。新しい小説が欲しくて」

「一緒に行ってもいい？」

「もちろん！」

二人で本屋まで歩いた。雪はもう止んでいた。`,
    readingTime: 15,
    characterFeatured: "protagonist",
    sections: [
      { id: "s1", title: "朝", text: "朝、目が覚めると..." },
      { id: "s2", title: "昼", title: "昼", text: "お昼は、朝日カフェで..." },
      { id: "s3", title: "夜", text: "仕事が終わって..." },
    ],
  },
  sideContent1: {
    id: "side1-2026-02-07",
    type: "diary",
    title: "ゆりの日記",
    titleEn: "Yui's Diary",
    japaneseText: `2月7日（金）
雪

今日は雪が降った。朝、起きたら外が白かった。きれいだったけど、寒かった。

大学は休みだったから、家で勉強した。来週はテストだから。

午後、本屋に行ったら、あなたに会った。偶然！
新しい小説を買った。来週、読むのが楽しみ。

夜は、お母さんが鍋を作ってくれた。温かかった。

明日も雪かな。`,
    readingTime: 5,
    characterFeatured: "yui",
  },
  sideContent2: {
    id: "side2-2026-02-07",
    type: "line",
    title: "LINEメッセージ",
    titleEn: "LINE Messages",
    japaneseText: `佐藤さん 12:34
明日の会議、3時からになりました！

はい、大丈夫です👍

佐藤さん 12:35
資料、送っておきました
確認お願いします！

わかりました！
今夜見ます

佐藤さん 12:36
ありがとうございます
よろしくお願いします🙏`,
    readingTime: 3,
    characterFeatured: "sato",
  },
  metadata: {
    weather: "寒い、ところにより雪",
    weatherEn: "Cold, possibly snow",
    season: "冬",
    seasonEn: "Late Winter",
    featuredCharacter: "protagonist",
    generatedAt: "2026-02-07T04:00:00+09:00",
  },
};

export const mockCharacters: Character[] = [
  {
    id: "protagonist",
    static: {
      name: "あなた",
      nameEn: "You",
      age: 28,
      role: "会社員",
      roleEn: "Office worker",
      personality: ["好奇心が強い", "少し内向的", "努力家"],
      personalityEn: ["Curious", "Somewhat introverted", "Hardworking"],
      speechStyle: "丁寧語から徐々に普通語へ",
      speechStyleEn: "Polite to gradually more casual",
      background: "3ヶ月前に日本に引っ越してきた。中国語ネイティブ。",
      backgroundEn: "Moved to Japan 3 months ago. Native Chinese speaker.",
    },
    dynamic: {
      recentEvents: ["ゆいと本屋に行った", "田中さんのカフェでコーヒーを飲んだ"],
      currentMood: "穏やか",
      currentMoodEn: "Peaceful",
      lastUpdated: "2026-02-07T19:00:00+09:00",
    },
  },
  {
    id: "tanaka",
    static: {
      name: "田中さん",
      nameEn: "Tanaka-san",
      age: 58,
      role: "朝日カフェのマスター",
      roleEn: "Cafe Asahi owner",
      personality: ["温かい", "父親みたい", "少し昔風"],
      personalityEn: ["Warm", "Fatherly", "Slightly old-fashioned"],
      speechStyle: "丁寧な敬語、接客言葉",
      speechStyleEn: "Polite keigo, service language",
      background: "未亡人。娘は大阪に住んでいる。",
      backgroundEn: "Widower. Daughter lives in Osaka.",
    },
    dynamic: {
      recentEvents: ["あなたに温かいコーヒーをサービスした"],
      currentMood: "上機嫌",
      currentMoodEn: "In good spirits",
      lastUpdated: "2026-02-07T12:30:00+09:00",
    },
  },
  {
    id: "yui",
    static: {
      name: "ゆい",
      nameEn: "Yui",
      age: 20,
      role: "大学生",
      roleEn: "University student",
      personality: ["明るい", "好奇心が強い", "少し不安症"],
      personalityEn: ["Cheerful", "Curious", "Sometimes anxious"],
      speechStyle: "カジュアル、若者言葉、絵文字多用",
      speechStyleEn: "Casual, young, uses lots of emojis",
      background: "公園であなたと出会った。親友になりつつある。",
      backgroundEn: "Met you at the park. Becoming close friends.",
    },
    dynamic: {
      recentEvents: ["あなたと本屋で偶然会った", "新しい小説を買った"],
      currentMood: "楽しみ",
      currentMoodEn: "Excited",
      lastUpdated: "2026-02-07T18:00:00+09:00",
    },
  },
  {
    id: "sato",
    static: {
      name: "佐藤さん",
      nameEn: "Sato-san",
      age: 35,
      role: "同僚",
      roleEn: "Coworker",
      personality: ["プロフェッショナル", "親切", "仕事熱心"],
      personalityEn: ["Professional", "Friendly", "Dedicated"],
      speechStyle: "職場の丁寧語、退勤後は少しカジュアル",
      speechStyleEn: "Workplace polite, more casual after hours",
      background: "会社に5年勤務。業界に詳しい。",
      backgroundEn: "Been at the company 5 years. Knows the industry well.",
    },
    dynamic: {
      recentEvents: ["会議の時間を変更した", "資料を送った"],
      currentMood: "普通",
      currentMoodEn: "Normal",
      lastUpdated: "2026-02-07T12:36:00+09:00",
    },
  },
  {
    id: "obaachan",
    static: {
      name: "おばあちゃん",
      nameEn: "Obaachan",
      age: 76,
      role: "近所のお年寄り",
      roleEn: "Elderly neighbor",
      personality: ["親切", "おしゃべり", " wisdomを分け与える"],
      personalityEn: ["Kind", "Talkative", "Loves sharing wisdom"],
      speechStyle: "昔風、ゆっくり、ことわざを使う",
      speechStyleEn: "Old-fashioned, slower, uses proverbs",
      background: "一生この近所に住んでいる。",
      backgroundEn: "Lived in this neighborhood her whole life.",
    },
    dynamic: {
      recentEvents: [],
      currentMood: "元気",
      currentMoodEn: "Healthy/Energetic",
      lastUpdated: "2026-02-05T15:00:00+09:00",
    },
  },
];

export const mockSeasonalContext: SeasonalContext = {
  date: "2026-02-07",
  season: "winter",
  seasonJp: "冬",
  seasonEn: "Late Winter",
  weather: "寒い、ところにより雪",
  weatherEn: "Cold, possibly snow",
  upcomingEvents: [
    {
      name: "バレンタイン",
      nameEn: "Valentine's Day",
      date: "2026-02-14",
      daysUntil: 7,
    },
  ],
  themes: ["Staying warm", "chocolate shopping", "cold mornings"],
};
