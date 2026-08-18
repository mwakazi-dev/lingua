export const LANGUAGE_IDS = [
  "spanish",
  "french",
  "japanese",
  "korean",
  "german",
  "chinese",
] as const;

export type LanguageId = (typeof LANGUAGE_IDS)[number];

export type LanguageCode = "es" | "fr" | "ja" | "ko" | "de" | "zh";

export type CefrLevel = "A1" | "A2" | "B1" | "B2";

export type ActivityType =
  | "vocabulary"
  | "speaking"
  | "listening"
  | "matching"
  | "ai-conversation";

export type Language = {
  id: LanguageId;
  code: LanguageCode;
  name: string;
  nativeName: string;
  flagEmoji: string;
  /** Greeting used on the home screen, e.g. "Hola". */
  greeting: string;
  /** Display label for the language picker, e.g. "28.4M learners". */
  learnerCountLabel: string;
};

export type Unit = {
  id: string;
  languageId: LanguageId;
  title: string;
  description: string;
  cefrLevel: CefrLevel;
  order: number;
};

export type VocabularyItem = {
  id: string;
  term: string;
  translation: string;
  pronunciation: string;
};

export type Phrase = {
  id: string;
  text: string;
  translation: string;
  pronunciation: string;
};

export type Activity = {
  id: string;
  type: ActivityType;
  instruction: string;
};

export type Lesson = {
  id: string;
  unitId: string;
  languageId: LanguageId;
  title: string;
  description: string;
  order: number;
  xp: number;
  estimatedMinutes: number;
  goals: string[];
  vocabulary: VocabularyItem[];
  phrases: Phrase[];
  activities: Activity[];
  /** Short copy shown on the audio lesson screen. */
  aiTeacherContext: string;
  /** Full prompt for a future Vision Agent audio teacher. */
  aiTeacherPrompt: string;
};
