import type { Language, LanguageId } from "@/types/learning";

export const languages: Language[] = [
  {
    id: "spanish",
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    flagEmoji: "https://flagcdn.com/w320/es.png",
    greeting: "Hola",
    learnerCountLabel: "28.4M learners",
  },
  {
    id: "french",
    code: "fr",
    name: "French",
    nativeName: "Français",
    flagEmoji: "https://flagcdn.com/w320/fr.png",
    greeting: "Bonjour",
    learnerCountLabel: "17.1M learners",
  },
  {
    id: "japanese",
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    flagEmoji: "https://flagcdn.com/w320/jp.png",
    greeting: "こんにちは",
    learnerCountLabel: "12.6M learners",
  },
  {
    id: "korean",
    code: "ko",
    name: "Korean",
    nativeName: "한국어",
    flagEmoji: "https://flagcdn.com/w320/kr.png",
    greeting: "안녕하세요",
    learnerCountLabel: "9.8M learners",
  },
  {
    id: "german",
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    flagEmoji: "https://flagcdn.com/w320/de.png",
    greeting: "Hallo",
    learnerCountLabel: "8.2M learners",
  },
  {
    id: "chinese",
    code: "zh",
    name: "Chinese",
    nativeName: "中文",
    flagEmoji: "https://flagcdn.com/w320/cn.png",
    greeting: "你好",
    learnerCountLabel: "7.5M learners",
  },
];

export function getLanguageById(id: string): Language | undefined {
  return languages.find((language) => language.id === id);
}

export function getLanguageByCode(code: string): Language | undefined {
  return languages.find((language) => language.code === code);
}

export function isLanguageId(id: string): id is LanguageId {
  return languages.some((language) => language.id === id);
}
