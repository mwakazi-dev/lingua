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
