// Context types for seasonal/calendar data

export type Season = "spring" | "summer" | "autumn" | "winter";

export interface SeasonalContext {
  date: string; // "2026-02-07"
  season: Season;
  seasonJp: string; // "冬"
  seasonEn: string; // "Winter"
  weather: string; // "寒い、ところにより雪"
  weatherEn: string; // "Cold, possibly snow"
  upcomingEvents: CalendarEvent[];
  themes: string[]; // ["Staying warm", "chocolate shopping"]
}

export interface CalendarEvent {
  name: string; // "バレンタイン"
  nameEn: string; // "Valentine's Day"
  date: string; // "2026-02-14"
  daysUntil: number;
}

// Japanese calendar event types
export interface CalendarEventDefinition {
  name: string;
  nameEn: string;
  month: number;
  day?: number; // Fixed date
  nthWeekday?: number; // e.g., 2nd Monday
  weekday?: number; // 0=Sun, 1=Mon, etc.
}
