import type { LanguageId, Unit } from "@/types/learning";

export const units: Unit[] = [
  {
    id: "spanish-unit-1",
    languageId: "spanish",
    title: "Greetings & Introductions",
    description: "Say hello, introduce yourself, and make a first impression.",
    cefrLevel: "A1",
    order: 1,
  },
  {
    id: "spanish-unit-2",
    languageId: "spanish",
    title: "Daily Life",
    description: "Talk about your day, routines, and how you feel.",
    cefrLevel: "A1",
    order: 2,
  },
  {
    id: "spanish-unit-3",
    languageId: "spanish",
    title: "At the Café",
    description: "Order a drink, ask for the bill, and chat at a café.",
    cefrLevel: "A1",
    order: 3,
  },
  {
    id: "french-unit-1",
    languageId: "french",
    title: "Greetings",
    description: "Meet people and say hello in French.",
    cefrLevel: "A1",
    order: 1,
  },
  {
    id: "japanese-unit-1",
    languageId: "japanese",
    title: "Greetings",
    description: "Learn your first Japanese hellos and thank-yous.",
    cefrLevel: "A1",
    order: 1,
  },
  {
    id: "korean-unit-1",
    languageId: "korean",
    title: "Greetings",
    description: "Start Korean with polite hellos and goodbyes.",
    cefrLevel: "A1",
    order: 1,
  },
  {
    id: "german-unit-1",
    languageId: "german",
    title: "Greetings",
    description: "Greet people and introduce yourself in German.",
    cefrLevel: "A1",
    order: 1,
  },
  {
    id: "chinese-unit-1",
    languageId: "chinese",
    title: "Greetings",
    description: "Say hello and thank you in Mandarin Chinese.",
    cefrLevel: "A1",
    order: 1,
  },

  // ── Spanish extra units ──────────────────────────────────────────────────
  {
    id: "spanish-unit-4",
    languageId: "spanish",
    title: "Travel & Directions",
    description: "Ask for directions and navigate a new city in Spanish.",
    cefrLevel: "A1",
    order: 4,
  },
  {
    id: "spanish-unit-5",
    languageId: "spanish",
    title: "Shopping",
    description: "Ask prices, describe items, and shop in Spanish.",
    cefrLevel: "A1",
    order: 5,
  },
  {
    id: "spanish-unit-6",
    languageId: "spanish",
    title: "Family & Friends",
    description: "Talk about the people you care about in Spanish.",
    cefrLevel: "A1",
    order: 6,
  },

  // ── French extra units ───────────────────────────────────────────────────
  {
    id: "french-unit-2",
    languageId: "french",
    title: "Numbers & Time",
    description: "Count, tell the time, and schedule in French.",
    cefrLevel: "A1",
    order: 2,
  },
  {
    id: "french-unit-3",
    languageId: "french",
    title: "Food & Café",
    description: "Order food and drinks at a French café.",
    cefrLevel: "A1",
    order: 3,
  },
  {
    id: "french-unit-4",
    languageId: "french",
    title: "Travel & Transport",
    description: "Navigate stations and ask for directions in French.",
    cefrLevel: "A1",
    order: 4,
  },
  {
    id: "french-unit-5",
    languageId: "french",
    title: "Shopping",
    description: "Shop for clothes and ask prices in French.",
    cefrLevel: "A1",
    order: 5,
  },

  // ── Japanese extra units ─────────────────────────────────────────────────
  {
    id: "japanese-unit-2",
    languageId: "japanese",
    title: "Numbers & Counting",
    description: "Count objects and use numbers in daily Japanese.",
    cefrLevel: "A1",
    order: 2,
  },
  {
    id: "japanese-unit-3",
    languageId: "japanese",
    title: "Food & Restaurant",
    description: "Order food and drinks in Japanese.",
    cefrLevel: "A1",
    order: 3,
  },
  {
    id: "japanese-unit-4",
    languageId: "japanese",
    title: "Shopping",
    description: "Buy things and ask prices in Japanese.",
    cefrLevel: "A1",
    order: 4,
  },
  {
    id: "japanese-unit-5",
    languageId: "japanese",
    title: "Directions",
    description: "Ask for and understand directions in Japanese.",
    cefrLevel: "A1",
    order: 5,
  },

  // ── Korean extra units ───────────────────────────────────────────────────
  {
    id: "korean-unit-2",
    languageId: "korean",
    title: "Numbers & Counting",
    description: "Learn Korean numbers and counting systems.",
    cefrLevel: "A1",
    order: 2,
  },
  {
    id: "korean-unit-3",
    languageId: "korean",
    title: "Food & Dining",
    description: "Order Korean food and understand restaurant phrases.",
    cefrLevel: "A1",
    order: 3,
  },
  {
    id: "korean-unit-4",
    languageId: "korean",
    title: "Shopping",
    description: "Buy clothes and ask prices in Korean.",
    cefrLevel: "A1",
    order: 4,
  },
  {
    id: "korean-unit-5",
    languageId: "korean",
    title: "Travel & Transport",
    description: "Navigate the subway and ask for directions in Korean.",
    cefrLevel: "A1",
    order: 5,
  },

  // ── German extra units ───────────────────────────────────────────────────
  {
    id: "german-unit-2",
    languageId: "german",
    title: "Numbers & Time",
    description: "Count, tell the time, and plan in German.",
    cefrLevel: "A1",
    order: 2,
  },
  {
    id: "german-unit-3",
    languageId: "german",
    title: "Food & Café",
    description: "Order coffee and food at a German café.",
    cefrLevel: "A1",
    order: 3,
  },
  {
    id: "german-unit-4",
    languageId: "german",
    title: "Shopping",
    description: "Shop and ask prices in German.",
    cefrLevel: "A1",
    order: 4,
  },
  {
    id: "german-unit-5",
    languageId: "german",
    title: "Travel & Directions",
    description: "Navigate German cities and ask for directions.",
    cefrLevel: "A1",
    order: 5,
  },

  // ── Chinese extra units ──────────────────────────────────────────────────
  {
    id: "chinese-unit-2",
    languageId: "chinese",
    title: "Numbers & Time",
    description: "Count and tell the time in Mandarin.",
    cefrLevel: "A1",
    order: 2,
  },
  {
    id: "chinese-unit-3",
    languageId: "chinese",
    title: "Food & Restaurant",
    description: "Order Chinese food and drinks at a restaurant.",
    cefrLevel: "A1",
    order: 3,
  },
  {
    id: "chinese-unit-4",
    languageId: "chinese",
    title: "Shopping",
    description: "Shop and negotiate prices in Mandarin.",
    cefrLevel: "A1",
    order: 4,
  },
  {
    id: "chinese-unit-5",
    languageId: "chinese",
    title: "Travel & Directions",
    description: "Navigate Chinese cities and ask for directions.",
    cefrLevel: "A1",
    order: 5,
  },
];

export function getUnitById(id: string): Unit | undefined {
  return units.find((unit) => unit.id === id);
}

export function getUnitsByLanguageId(languageId: string): Unit[] {
  return units
    .filter((unit) => unit.languageId === languageId)
    .sort((a, b) => a.order - b.order);
}

export function getUnitByLanguageAndOrder(
  languageId: LanguageId,
  order: number,
): Unit | undefined {
  return units.find(
    (unit) => unit.languageId === languageId && unit.order === order,
  );
}
