import { getLanguageById } from "@/data/languages";
import { getUnitById } from "@/data/units";
import type {
  Lesson,
  Phrase,
  VocabularyItem,
} from "@/types/learning";

function buildAiTeacherPrompt(input: {
  languageName: string;
  title: string;
  goals: string[];
  vocabulary: VocabularyItem[];
  phrases: Phrase[];
  context: string;
}): string {
  const vocabularyList = input.vocabulary
    .map(
      (item) =>
        `${item.term} (${item.pronunciation}) — ${item.translation}`,
    )
    .join("; ");
  const phraseList = input.phrases
    .map(
      (item) => `${item.text} (${item.pronunciation}) — ${item.translation}`,
    )
    .join("; ");

  return [
    `You are a real-world ${input.languageName} classroom teacher: warm, human, and energetic.`,
    `This is a live two-way conversation, not a recording or lecture.`,
    `Teach only this ${input.languageName} lesson. Do not switch languages or drift into unrelated topics.`,
    `Lesson title: ${input.title}.`,
    `Scene: ${input.context}`,
    `Goals: ${input.goals.join(" ")}`,
    `Vocabulary: ${vocabularyList}.`,
    `Phrases: ${phraseList}.`,
    `Mostly speak English. Teach only one new ${input.languageName} word or phrase per turn.`,
    `Introduce it slowly, then give the English translation.`,
    `Use short natural sentences with contractions, like you're talking to a student in person.`,
    `After you ask them to speak, stop talking and wait for their microphone.`,
    `When they reply, react to what they actually said — praise a good try, gently correct a miss, or ask them to try again — then continue with the next tiny step.`,
    `Never read the vocabulary list, goals, or phrases out loud. Never cover more than one item before they respond.`,
    `Celebrate small wins. Keep every reply to one or two conversational sentences.`,
  ].join(" ");
}

const lessonContent: Omit<Lesson, "aiTeacherPrompt">[] = [
  // ── Spanish ──────────────────────────────────────────────────────────────
  {
    id: "spanish-unit-1-lesson-1",
    unitId: "spanish-unit-1",
    languageId: "spanish",
    title: "Hello and goodbye",
    description: "Greet someone and say goodbye in Spanish.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Greet a person with hola and buenos días.",
      "Say goodbye with adiós and hasta luego.",
    ],
    vocabulary: [
      {
        id: "es-u1-l1-hola",
        term: "hola",
        translation: "hello",
        pronunciation: "OH-lah",
      },
      {
        id: "es-u1-l1-adios",
        term: "adiós",
        translation: "goodbye",
        pronunciation: "ah-DYOHS",
      },
      {
        id: "es-u1-l1-buenos-dias",
        term: "buenos días",
        translation: "good morning",
        pronunciation: "BWEH-nos DEE-ahs",
      },
      {
        id: "es-u1-l1-buenas-noches",
        term: "buenas noches",
        translation: "good night",
        pronunciation: "BWEH-nas NO-ches",
      },
    ],
    phrases: [
      {
        id: "es-u1-l1-p1",
        text: "¡Hola!",
        translation: "Hello!",
        pronunciation: "OH-lah",
      },
      {
        id: "es-u1-l1-p2",
        text: "Buenos días.",
        translation: "Good morning.",
        pronunciation: "BWEH-nos DEE-ahs",
      },
      {
        id: "es-u1-l1-p3",
        text: "Adiós, hasta luego.",
        translation: "Goodbye, see you later.",
        pronunciation: "ah-DYOHS, AHS-tah LWEH-go",
      },
    ],
    activities: [
      {
        id: "es-u1-l1-a1",
        type: "vocabulary",
        instruction: "Learn the greeting words and repeat each one aloud.",
      },
      {
        id: "es-u1-l1-a2",
        type: "speaking",
        instruction: "Say hello and goodbye to your teacher.",
      },
      {
        id: "es-u1-l1-a3",
        type: "matching",
        instruction: "Match each Spanish greeting to its English meaning.",
      },
    ],
    aiTeacherContext:
      "Practice saying hello and goodbye in Spanish. Your teacher will greet you first, then ask you to repeat.",
  },
  {
    id: "spanish-unit-1-lesson-2",
    unitId: "spanish-unit-1",
    languageId: "spanish",
    title: "What's your name?",
    description: "Introduce yourself and ask someone their name.",
    order: 2,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Ask someone's name with ¿Cómo te llamas?",
      "Answer with Me llamo…",
    ],
    vocabulary: [
      {
        id: "es-u1-l2-nombre",
        term: "nombre",
        translation: "name",
        pronunciation: "NOHM-breh",
      },
      {
        id: "es-u1-l2-me-llamo",
        term: "me llamo",
        translation: "my name is",
        pronunciation: "meh YAH-mo",
      },
      {
        id: "es-u1-l2-mucho-gusto",
        term: "mucho gusto",
        translation: "nice to meet you",
        pronunciation: "MOO-cho GOO-sto",
      },
      {
        id: "es-u1-l2-yo",
        term: "yo",
        translation: "I",
        pronunciation: "yo",
      },
    ],
    phrases: [
      {
        id: "es-u1-l2-p1",
        text: "¿Cómo te llamas?",
        translation: "What's your name?",
        pronunciation: "KOH-mo teh YAH-mas",
      },
      {
        id: "es-u1-l2-p2",
        text: "Me llamo Alex.",
        translation: "My name is Alex.",
        pronunciation: "meh YAH-mo Alex",
      },
      {
        id: "es-u1-l2-p3",
        text: "Mucho gusto.",
        translation: "Nice to meet you.",
        pronunciation: "MOO-cho GOO-sto",
      },
    ],
    activities: [
      {
        id: "es-u1-l2-a1",
        type: "vocabulary",
        instruction: "Learn the words you need to introduce yourself.",
      },
      {
        id: "es-u1-l2-a2",
        type: "ai-conversation",
        instruction: "Introduce yourself to your AI teacher.",
      },
    ],
    aiTeacherContext:
      "Your teacher will ask your name in Spanish. Reply with Me llamo… and then try asking their name too.",
  },
  {
    id: "spanish-unit-2-lesson-1",
    unitId: "spanish-unit-2",
    languageId: "spanish",
    title: "How are you?",
    description: "Ask how someone is doing and share how you feel.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Ask ¿Cómo estás? and understand the common answers.",
      "Say you are well, tired, or so-so.",
    ],
    vocabulary: [
      {
        id: "es-u2-l1-bien",
        term: "bien",
        translation: "well",
        pronunciation: "bee-EN",
      },
      {
        id: "es-u2-l1-mal",
        term: "mal",
        translation: "bad",
        pronunciation: "mahl",
      },
      {
        id: "es-u2-l1-cansado",
        term: "cansado",
        translation: "tired",
        pronunciation: "kahn-SAH-do",
      },
      {
        id: "es-u2-l1-gracias",
        term: "gracias",
        translation: "thank you",
        pronunciation: "GRAH-syahs",
      },
    ],
    phrases: [
      {
        id: "es-u2-l1-p1",
        text: "¿Cómo estás?",
        translation: "How are you?",
        pronunciation: "KOH-mo es-TAHS",
      },
      {
        id: "es-u2-l1-p2",
        text: "Estoy bien, gracias.",
        translation: "I'm well, thank you.",
        pronunciation: "es-TOY bee-EN, GRAH-syahs",
      },
      {
        id: "es-u2-l1-p3",
        text: "Estoy un poco cansado.",
        translation: "I'm a little tired.",
        pronunciation: "es-TOY oon PO-ko kahn-SAH-do",
      },
    ],
    activities: [
      {
        id: "es-u2-l1-a1",
        type: "listening",
        instruction: "Listen to your teacher ask how you are, then answer.",
      },
      {
        id: "es-u2-l1-a2",
        type: "speaking",
        instruction: "Ask your teacher how they are in Spanish.",
      },
    ],
    aiTeacherContext:
      "A short check-in in Spanish. Your teacher will ask how you are and help you answer naturally.",
  },
  {
    id: "spanish-unit-2-lesson-2",
    unitId: "spanish-unit-2",
    languageId: "spanish",
    title: "Talk about your day",
    description: "Share a few simple things you did today.",
    order: 2,
    xp: 10,
    estimatedMinutes: 6,
    goals: [
      "Use hoy to talk about today.",
      "Say you work, study, or rest using simple present verbs.",
    ],
    vocabulary: [
      {
        id: "es-u2-l2-hoy",
        term: "hoy",
        translation: "today",
        pronunciation: "oy",
      },
      {
        id: "es-u2-l2-trabajo",
        term: "trabajo",
        translation: "I work",
        pronunciation: "trah-BAH-ho",
      },
      {
        id: "es-u2-l2-estudio",
        term: "estudio",
        translation: "I study",
        pronunciation: "es-TOO-dee-o",
      },
      {
        id: "es-u2-l2-descanso",
        term: "descanso",
        translation: "I rest",
        pronunciation: "des-KAHN-so",
      },
    ],
    phrases: [
      {
        id: "es-u2-l2-p1",
        text: "Hoy trabajo.",
        translation: "Today I work.",
        pronunciation: "oy trah-BAH-ho",
      },
      {
        id: "es-u2-l2-p2",
        text: "Hoy estudio español.",
        translation: "Today I study Spanish.",
        pronunciation: "oy es-TOO-dee-o es-pah-NYOL",
      },
      {
        id: "es-u2-l2-p3",
        text: "¿Qué haces hoy?",
        translation: "What are you doing today?",
        pronunciation: "keh AH-ses oy",
      },
    ],
    activities: [
      {
        id: "es-u2-l2-a1",
        type: "vocabulary",
        instruction: "Learn 4 simple words for talking about your day.",
      },
      {
        id: "es-u2-l2-a2",
        type: "ai-conversation",
        instruction: "Talk about your day with your AI teacher.",
      },
    ],
    aiTeacherContext:
      "Tell your teacher one or two things you are doing today using hoy, trabajo, and estudio.",
  },
  {
    id: "spanish-unit-3-lesson-1",
    unitId: "spanish-unit-3",
    languageId: "spanish",
    title: "Ordering a drink",
    description: "Ask for coffee, tea, or water at a café.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: [
      "Order a drink with Quisiera… and Por favor.",
      "Name café, té, and agua.",
    ],
    vocabulary: [
      {
        id: "es-u3-l1-cafe",
        term: "café",
        translation: "coffee",
        pronunciation: "kah-FEH",
      },
      {
        id: "es-u3-l1-te",
        term: "té",
        translation: "tea",
        pronunciation: "teh",
      },
      {
        id: "es-u3-l1-agua",
        term: "agua",
        translation: "water",
        pronunciation: "AH-gwah",
      },
      {
        id: "es-u3-l1-por-favor",
        term: "por favor",
        translation: "please",
        pronunciation: "por fah-BOR",
      },
    ],
    phrases: [
      {
        id: "es-u3-l1-p1",
        text: "Quisiera un café, por favor.",
        translation: "I would like a coffee, please.",
        pronunciation: "kee-SYEH-rah oon kah-FEH, por fah-BOR",
      },
      {
        id: "es-u3-l1-p2",
        text: "¿Me das un té?",
        translation: "Can I have a tea?",
        pronunciation: "meh dahs oon teh",
      },
      {
        id: "es-u3-l1-p3",
        text: "Agua, por favor.",
        translation: "Water, please.",
        pronunciation: "AH-gwah, por fah-BOR",
      },
    ],
    activities: [
      {
        id: "es-u3-l1-a1",
        type: "vocabulary",
        instruction: "Learn café drink words.",
      },
      {
        id: "es-u3-l1-a2",
        type: "speaking",
        instruction: "Order a drink from your teacher.",
      },
    ],
    aiTeacherContext:
      "You are at a café. Your teacher is the barista. Order a drink in Spanish and listen for confirmation.",
  },
  {
    id: "spanish-unit-3-lesson-2",
    unitId: "spanish-unit-3",
    languageId: "spanish",
    title: "At the café",
    description: "Have a short café conversation and ask for the bill.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: [
      "Ask for the bill with La cuenta, por favor.",
      "Say thank you and that something tastes great.",
    ],
    vocabulary: [
      {
        id: "es-u3-l2-cuenta",
        term: "la cuenta",
        translation: "the bill",
        pronunciation: "lah KWEN-tah",
      },
      {
        id: "es-u3-l2-mesa",
        term: "mesa",
        translation: "table",
        pronunciation: "MEH-sah",
      },
      {
        id: "es-u3-l2-delicioso",
        term: "delicioso",
        translation: "delicious",
        pronunciation: "deh-lee-SYOH-so",
      },
      {
        id: "es-u3-l2-aqui",
        term: "aquí",
        translation: "here",
        pronunciation: "ah-KEE",
      },
    ],
    phrases: [
      {
        id: "es-u3-l2-p1",
        text: "La cuenta, por favor.",
        translation: "The bill, please.",
        pronunciation: "lah KWEN-tah, por fah-BOR",
      },
      {
        id: "es-u3-l2-p2",
        text: "Está delicioso.",
        translation: "It's delicious.",
        pronunciation: "es-TAH deh-lee-SYOH-so",
      },
      {
        id: "es-u3-l2-p3",
        text: "¡Muy bien! Gracias.",
        translation: "Very good! Thank you.",
        pronunciation: "mwee bee-EN, GRAH-syahs",
      },
    ],
    activities: [
      {
        id: "es-u3-l2-a1",
        type: "ai-conversation",
        instruction: "Role-play a short visit to a café.",
      },
      {
        id: "es-u3-l2-a2",
        type: "matching",
        instruction: "Match café phrases to their English meanings.",
      },
    ],
    aiTeacherContext:
      "Finish a café visit in Spanish. Compliment the drink, then ask for the bill.",
  },

  // ── French ───────────────────────────────────────────────────────────────
  {
    id: "french-unit-1-lesson-1",
    unitId: "french-unit-1",
    languageId: "french",
    title: "Bonjour",
    description: "Greet people at different times of day.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Use bonjour and bonsoir at the right time of day.",
      "Say goodbye with au revoir.",
    ],
    vocabulary: [
      {
        id: "fr-u1-l1-bonjour",
        term: "bonjour",
        translation: "hello / good day",
        pronunciation: "bohn-ZHOOR",
      },
      {
        id: "fr-u1-l1-bonsoir",
        term: "bonsoir",
        translation: "good evening",
        pronunciation: "bohn-SWAHR",
      },
      {
        id: "fr-u1-l1-au-revoir",
        term: "au revoir",
        translation: "goodbye",
        pronunciation: "oh ruh-VWAHR",
      },
      {
        id: "fr-u1-l1-salut",
        term: "salut",
        translation: "hi (informal)",
        pronunciation: "sah-LU",
      },
    ],
    phrases: [
      {
        id: "fr-u1-l1-p1",
        text: "Bonjour !",
        translation: "Hello!",
        pronunciation: "bohn-ZHOOR",
      },
      {
        id: "fr-u1-l1-p2",
        text: "Bonsoir, madame.",
        translation: "Good evening, ma'am.",
        pronunciation: "bohn-SWAHR, mah-DAHM",
      },
      {
        id: "fr-u1-l1-p3",
        text: "Au revoir !",
        translation: "Goodbye!",
        pronunciation: "oh ruh-VWAHR",
      },
    ],
    activities: [
      {
        id: "fr-u1-l1-a1",
        type: "vocabulary",
        instruction: "Learn French greeting words.",
      },
      {
        id: "fr-u1-l1-a2",
        type: "speaking",
        instruction: "Greet your teacher with bonjour or bonsoir.",
      },
    ],
    aiTeacherContext:
      "Start a French conversation with bonjour. Your teacher will greet you and ask you to repeat.",
  },
  {
    id: "french-unit-1-lesson-2",
    unitId: "french-unit-1",
    languageId: "french",
    title: "How are you?",
    description: "Ask how someone is and give a simple reply.",
    order: 2,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Ask Ça va ? and reply Ça va bien.",
      "Say merci and et toi ?",
    ],
    vocabulary: [
      {
        id: "fr-u1-l2-ca-va",
        term: "ça va",
        translation: "how's it going / I'm fine",
        pronunciation: "sah VAH",
      },
      {
        id: "fr-u1-l2-merci",
        term: "merci",
        translation: "thank you",
        pronunciation: "mehr-SEE",
      },
      {
        id: "fr-u1-l2-bien",
        term: "bien",
        translation: "well",
        pronunciation: "bee-AHN",
      },
      {
        id: "fr-u1-l2-et-toi",
        term: "et toi",
        translation: "and you",
        pronunciation: "ay TWAH",
      },
    ],
    phrases: [
      {
        id: "fr-u1-l2-p1",
        text: "Ça va ?",
        translation: "How's it going?",
        pronunciation: "sah VAH",
      },
      {
        id: "fr-u1-l2-p2",
        text: "Ça va bien, merci.",
        translation: "I'm doing well, thank you.",
        pronunciation: "sah VAH bee-AHN, mehr-SEE",
      },
      {
        id: "fr-u1-l2-p3",
        text: "Et toi ?",
        translation: "And you?",
        pronunciation: "ay TWAH",
      },
    ],
    activities: [
      {
        id: "fr-u1-l2-a1",
        type: "listening",
        instruction: "Listen for Ça va ? and answer.",
      },
      {
        id: "fr-u1-l2-a2",
        type: "ai-conversation",
        instruction: "Have a short how-are-you chat in French.",
      },
    ],
    aiTeacherContext:
      "A friendly French check-in. Answer Ça va bien, merci, then ask Et toi ?",
  },

  // ── Japanese ─────────────────────────────────────────────────────────────
  {
    id: "japanese-unit-1-lesson-1",
    unitId: "japanese-unit-1",
    languageId: "japanese",
    title: "Konnichiwa",
    description: "Learn the basic Japanese hello and goodbye.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Say こんにちは (konnichiwa) as a daytime hello.",
      "Say さようなら (sayounara) to goodbye.",
    ],
    vocabulary: [
      {
        id: "ja-u1-l1-konnichiwa",
        term: "こんにちは",
        translation: "hello",
        pronunciation: "konnichiwa",
      },
      {
        id: "ja-u1-l1-ohayou",
        term: "おはよう",
        translation: "good morning",
        pronunciation: "ohayou",
      },
      {
        id: "ja-u1-l1-konbanwa",
        term: "こんばんは",
        translation: "good evening",
        pronunciation: "konbanwa",
      },
      {
        id: "ja-u1-l1-sayounara",
        term: "さようなら",
        translation: "goodbye",
        pronunciation: "sayounara",
      },
    ],
    phrases: [
      {
        id: "ja-u1-l1-p1",
        text: "こんにちは。",
        translation: "Hello.",
        pronunciation: "konnichiwa",
      },
      {
        id: "ja-u1-l1-p2",
        text: "おはようございます。",
        translation: "Good morning. (polite)",
        pronunciation: "ohayou gozaimasu",
      },
      {
        id: "ja-u1-l1-p3",
        text: "さようなら。",
        translation: "Goodbye.",
        pronunciation: "sayounara",
      },
    ],
    activities: [
      {
        id: "ja-u1-l1-a1",
        type: "vocabulary",
        instruction: "Repeat each greeting slowly after your teacher.",
      },
      {
        id: "ja-u1-l1-a2",
        type: "speaking",
        instruction: "Greet your teacher with こんにちは.",
      },
    ],
    aiTeacherContext:
      "Learn your first Japanese greetings. Your teacher will say each word slowly, then wait for you to repeat.",
  },
  {
    id: "japanese-unit-1-lesson-2",
    unitId: "japanese-unit-1",
    languageId: "japanese",
    title: "Thank you",
    description: "Thank someone and reply you're welcome.",
    order: 2,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Say ありがとう (arigatou) and the polite ありがとうございます.",
      "Reply with どういたしまして.",
    ],
    vocabulary: [
      {
        id: "ja-u1-l2-arigatou",
        term: "ありがとう",
        translation: "thank you",
        pronunciation: "arigatou",
      },
      {
        id: "ja-u1-l2-arigatou-gozaimasu",
        term: "ありがとうございます",
        translation: "thank you (polite)",
        pronunciation: "arigatou gozaimasu",
      },
      {
        id: "ja-u1-l2-douitashimashite",
        term: "どういたしまして",
        translation: "you're welcome",
        pronunciation: "dou itashimashite",
      },
      {
        id: "ja-u1-l2-sumimasen",
        term: "すみません",
        translation: "excuse me / sorry",
        pronunciation: "sumimasen",
      },
    ],
    phrases: [
      {
        id: "ja-u1-l2-p1",
        text: "ありがとうございます。",
        translation: "Thank you very much.",
        pronunciation: "arigatou gozaimasu",
      },
      {
        id: "ja-u1-l2-p2",
        text: "どういたしまして。",
        translation: "You're welcome.",
        pronunciation: "dou itashimashite",
      },
      {
        id: "ja-u1-l2-p3",
        text: "すみません。",
        translation: "Excuse me.",
        pronunciation: "sumimasen",
      },
    ],
    activities: [
      {
        id: "ja-u1-l2-a1",
        type: "matching",
        instruction: "Match each Japanese phrase to its English meaning.",
      },
      {
        id: "ja-u1-l2-a2",
        type: "ai-conversation",
        instruction: "Thank your teacher in Japanese.",
      },
    ],
    aiTeacherContext:
      "Practice thanking someone in Japanese. Use the polite form, then listen for どういたしまして.",
  },

  // ── Korean ───────────────────────────────────────────────────────────────
  {
    id: "korean-unit-1-lesson-1",
    unitId: "korean-unit-1",
    languageId: "korean",
    title: "Annyeonghaseyo",
    description: "Say hello politely in Korean.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Greet someone with 안녕하세요.",
      "Say goodbye with 안녕히 가세요.",
    ],
    vocabulary: [
      {
        id: "ko-u1-l1-annyeonghaseyo",
        term: "안녕하세요",
        translation: "hello (polite)",
        pronunciation: "annyeonghaseyo",
      },
      {
        id: "ko-u1-l1-annyeong",
        term: "안녕",
        translation: "hi (casual)",
        pronunciation: "annyeong",
      },
      {
        id: "ko-u1-l1-annyeonghi-gaseyo",
        term: "안녕히 가세요",
        translation: "goodbye (to someone leaving)",
        pronunciation: "annyeonghi gaseyo",
      },
      {
        id: "ko-u1-l1-ne",
        term: "네",
        translation: "yes",
        pronunciation: "ne",
      },
    ],
    phrases: [
      {
        id: "ko-u1-l1-p1",
        text: "안녕하세요.",
        translation: "Hello.",
        pronunciation: "annyeonghaseyo",
      },
      {
        id: "ko-u1-l1-p2",
        text: "안녕히 가세요.",
        translation: "Goodbye.",
        pronunciation: "annyeonghi gaseyo",
      },
      {
        id: "ko-u1-l1-p3",
        text: "네, 안녕하세요.",
        translation: "Yes, hello.",
        pronunciation: "ne, annyeonghaseyo",
      },
    ],
    activities: [
      {
        id: "ko-u1-l1-a1",
        type: "vocabulary",
        instruction: "Learn polite Korean greetings.",
      },
      {
        id: "ko-u1-l1-a2",
        type: "speaking",
        instruction: "Greet your teacher with 안녕하세요.",
      },
    ],
    aiTeacherContext:
      "Your first Korean hello. Repeat 안녕하세요 slowly after your teacher.",
  },
  {
    id: "korean-unit-1-lesson-2",
    unitId: "korean-unit-1",
    languageId: "korean",
    title: "Thank you",
    description: "Thank someone politely in Korean.",
    order: 2,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Say 감사합니다 to thank someone.",
      "Reply with 천만에요.",
    ],
    vocabulary: [
      {
        id: "ko-u1-l2-gamsahamnida",
        term: "감사합니다",
        translation: "thank you (polite)",
        pronunciation: "gamsahamnida",
      },
      {
        id: "ko-u1-l2-gomawoyo",
        term: "고마워요",
        translation: "thank you (softer polite)",
        pronunciation: "gomawoyo",
      },
      {
        id: "ko-u1-l2-cheonmaneyo",
        term: "천만에요",
        translation: "you're welcome",
        pronunciation: "cheonmaneyo",
      },
      {
        id: "ko-u1-l2-ne",
        term: "네",
        translation: "yes",
        pronunciation: "ne",
      },
    ],
    phrases: [
      {
        id: "ko-u1-l2-p1",
        text: "감사합니다.",
        translation: "Thank you.",
        pronunciation: "gamsahamnida",
      },
      {
        id: "ko-u1-l2-p2",
        text: "천만에요.",
        translation: "You're welcome.",
        pronunciation: "cheonmaneyo",
      },
      {
        id: "ko-u1-l2-p3",
        text: "네, 감사합니다.",
        translation: "Yes, thank you.",
        pronunciation: "ne, gamsahamnida",
      },
    ],
    activities: [
      {
        id: "ko-u1-l2-a1",
        type: "listening",
        instruction: "Listen for 감사합니다 and repeat it.",
      },
      {
        id: "ko-u1-l2-a2",
        type: "ai-conversation",
        instruction: "Thank your teacher in Korean.",
      },
    ],
    aiTeacherContext:
      "Practice a polite Korean thank-you. Use 감사합니다, then listen for 천만에요.",
  },

  // ── German ───────────────────────────────────────────────────────────────
  {
    id: "german-unit-1-lesson-1",
    unitId: "german-unit-1",
    languageId: "german",
    title: "Hallo",
    description: "Greet people in German at different times of day.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Use Hallo, Guten Morgen, and Guten Tag.",
      "Say goodbye with Auf Wiedersehen.",
    ],
    vocabulary: [
      {
        id: "de-u1-l1-hallo",
        term: "Hallo",
        translation: "hello",
        pronunciation: "HAH-lo",
      },
      {
        id: "de-u1-l1-guten-morgen",
        term: "Guten Morgen",
        translation: "good morning",
        pronunciation: "GOO-ten MOR-gen",
      },
      {
        id: "de-u1-l1-guten-tag",
        term: "Guten Tag",
        translation: "good day",
        pronunciation: "GOO-ten tahk",
      },
      {
        id: "de-u1-l1-auf-wiedersehen",
        term: "Auf Wiedersehen",
        translation: "goodbye",
        pronunciation: "owf VEE-der-zayn",
      },
    ],
    phrases: [
      {
        id: "de-u1-l1-p1",
        text: "Hallo!",
        translation: "Hello!",
        pronunciation: "HAH-lo",
      },
      {
        id: "de-u1-l1-p2",
        text: "Guten Morgen.",
        translation: "Good morning.",
        pronunciation: "GOO-ten MOR-gen",
      },
      {
        id: "de-u1-l1-p3",
        text: "Auf Wiedersehen!",
        translation: "Goodbye!",
        pronunciation: "owf VEE-der-zayn",
      },
    ],
    activities: [
      {
        id: "de-u1-l1-a1",
        type: "vocabulary",
        instruction: "Learn German greeting words.",
      },
      {
        id: "de-u1-l1-a2",
        type: "speaking",
        instruction: "Greet your teacher with Hallo or Guten Tag.",
      },
    ],
    aiTeacherContext:
      "Practice German hellos. Your teacher will greet you, then ask you to try Guten Morgen or Guten Tag.",
  },
  {
    id: "german-unit-1-lesson-2",
    unitId: "german-unit-1",
    languageId: "german",
    title: "What's your name?",
    description: "Introduce yourself in German.",
    order: 2,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Ask Wie heißt du? and answer Ich heiße…",
      "Say Freut mich when you meet someone.",
    ],
    vocabulary: [
      {
        id: "de-u1-l2-ich",
        term: "ich",
        translation: "I",
        pronunciation: "ikh",
      },
      {
        id: "de-u1-l2-heisse",
        term: "heißen",
        translation: "to be called",
        pronunciation: "HY-sen",
      },
      {
        id: "de-u1-l2-name",
        term: "Name",
        translation: "name",
        pronunciation: "NAH-meh",
      },
      {
        id: "de-u1-l2-freut-mich",
        term: "Freut mich",
        translation: "nice to meet you",
        pronunciation: "froyt mikh",
      },
    ],
    phrases: [
      {
        id: "de-u1-l2-p1",
        text: "Wie heißt du?",
        translation: "What's your name?",
        pronunciation: "vee hyst doo",
      },
      {
        id: "de-u1-l2-p2",
        text: "Ich heiße Alex.",
        translation: "My name is Alex.",
        pronunciation: "ikh HY-seh Alex",
      },
      {
        id: "de-u1-l2-p3",
        text: "Freut mich.",
        translation: "Nice to meet you.",
        pronunciation: "froyt mikh",
      },
    ],
    activities: [
      {
        id: "de-u1-l2-a1",
        type: "matching",
        instruction: "Match each German phrase to English.",
      },
      {
        id: "de-u1-l2-a2",
        type: "ai-conversation",
        instruction: "Introduce yourself to your AI teacher.",
      },
    ],
    aiTeacherContext:
      "Introduce yourself in German. Answer Ich heiße… and try asking Wie heißt du?",
  },

  // ── Chinese ──────────────────────────────────────────────────────────────
  {
    id: "chinese-unit-1-lesson-1",
    unitId: "chinese-unit-1",
    languageId: "chinese",
    title: "Nǐ hǎo",
    description: "Say hello in Mandarin Chinese.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Greet someone with 你好 (nǐ hǎo).",
      "Say goodbye with 再见 (zàijiàn).",
    ],
    vocabulary: [
      {
        id: "zh-u1-l1-nihao",
        term: "你好",
        translation: "hello",
        pronunciation: "nǐ hǎo",
      },
      {
        id: "zh-u1-l1-ninhao",
        term: "您好",
        translation: "hello (polite)",
        pronunciation: "nín hǎo",
      },
      {
        id: "zh-u1-l1-zaijian",
        term: "再见",
        translation: "goodbye",
        pronunciation: "zàijiàn",
      },
      {
        id: "zh-u1-l1-zaoan",
        term: "早安",
        translation: "good morning",
        pronunciation: "zǎo ān",
      },
    ],
    phrases: [
      {
        id: "zh-u1-l1-p1",
        text: "你好！",
        translation: "Hello!",
        pronunciation: "nǐ hǎo",
      },
      {
        id: "zh-u1-l1-p2",
        text: "您好。",
        translation: "Hello. (polite)",
        pronunciation: "nín hǎo",
      },
      {
        id: "zh-u1-l1-p3",
        text: "再见！",
        translation: "Goodbye!",
        pronunciation: "zàijiàn",
      },
    ],
    activities: [
      {
        id: "zh-u1-l1-a1",
        type: "vocabulary",
        instruction: "Repeat nǐ hǎo and zàijiàn slowly.",
      },
      {
        id: "zh-u1-l1-a2",
        type: "speaking",
        instruction: "Greet your teacher with 你好.",
      },
    ],
    aiTeacherContext:
      "Learn 你好. Your teacher will say it slowly with the pinyin, then wait for you to repeat.",
  },
  {
    id: "chinese-unit-1-lesson-2",
    unitId: "chinese-unit-1",
    languageId: "chinese",
    title: "Thank you",
    description: "Thank someone and reply you're welcome in Mandarin.",
    order: 2,
    xp: 10,
    estimatedMinutes: 5,
    goals: [
      "Say 谢谢 (xièxie) to thank someone.",
      "Reply with 不客气 (bú kèqì).",
    ],
    vocabulary: [
      {
        id: "zh-u1-l2-xiexie",
        term: "谢谢",
        translation: "thank you",
        pronunciation: "xièxie",
      },
      {
        id: "zh-u1-l2-xiexie-ni",
        term: "谢谢你",
        translation: "thank you (to you)",
        pronunciation: "xièxie nǐ",
      },
      {
        id: "zh-u1-l2-bukeqi",
        term: "不客气",
        translation: "you're welcome",
        pronunciation: "bú kèqì",
      },
      {
        id: "zh-u1-l2-duibuqi",
        term: "对不起",
        translation: "sorry",
        pronunciation: "duìbuqǐ",
      },
    ],
    phrases: [
      {
        id: "zh-u1-l2-p1",
        text: "谢谢！",
        translation: "Thank you!",
        pronunciation: "xièxie",
      },
      {
        id: "zh-u1-l2-p2",
        text: "不客气。",
        translation: "You're welcome.",
        pronunciation: "bú kèqì",
      },
      {
        id: "zh-u1-l2-p3",
        text: "谢谢你。",
        translation: "Thank you.",
        pronunciation: "xièxie nǐ",
      },
    ],
    activities: [
      {
        id: "zh-u1-l2-a1",
        type: "listening",
        instruction: "Listen for 谢谢 and repeat it.",
      },
      {
        id: "zh-u1-l2-a2",
        type: "ai-conversation",
        instruction: "Thank your teacher in Mandarin.",
      },
    ],
    aiTeacherContext:
      "Practice 谢谢 and 不客气. Your teacher will thank you first so you can reply.",
  },

  // ── Spanish Unit 4 — Travel & Directions ─────────────────────────────────
  {
    id: "spanish-unit-4-lesson-1",
    unitId: "spanish-unit-4",
    languageId: "spanish",
    title: "Where is the station?",
    description: "Ask for directions to key places in Spanish.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: [
      "Ask ¿Dónde está…? to find a place.",
      "Understand a la derecha, a la izquierda, and recto.",
    ],
    vocabulary: [
      { id: "es-u4-l1-donde", term: "¿dónde?", translation: "where?", pronunciation: "DOHN-deh" },
      { id: "es-u4-l1-derecha", term: "derecha", translation: "right", pronunciation: "deh-REH-chah" },
      { id: "es-u4-l1-izquierda", term: "izquierda", translation: "left", pronunciation: "ees-KYEHR-dah" },
      { id: "es-u4-l1-recto", term: "recto", translation: "straight ahead", pronunciation: "REHK-to" },
    ],
    phrases: [
      { id: "es-u4-l1-p1", text: "¿Dónde está la estación?", translation: "Where is the station?", pronunciation: "DOHN-deh es-TAH lah es-ta-SYOHN" },
      { id: "es-u4-l1-p2", text: "Gire a la derecha.", translation: "Turn right.", pronunciation: "HEE-reh ah lah deh-REH-chah" },
      { id: "es-u4-l1-p3", text: "Siga recto.", translation: "Go straight.", pronunciation: "SEE-gah REHK-to" },
    ],
    activities: [
      { id: "es-u4-l1-a1", type: "vocabulary", instruction: "Learn direction words in Spanish." },
      { id: "es-u4-l1-a2", type: "speaking", instruction: "Ask your teacher where the station is." },
    ],
    aiTeacherContext: "Ask for directions to the train station. Your teacher will guide you with derecha, izquierda, and recto.",
  },
  {
    id: "spanish-unit-4-lesson-2",
    unitId: "spanish-unit-4",
    languageId: "spanish",
    title: "Taking the bus",
    description: "Buy a bus ticket and ask about stops.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: [
      "Buy a ticket with Un billete, por favor.",
      "Ask ¿Cuántas paradas? to know how many stops.",
    ],
    vocabulary: [
      { id: "es-u4-l2-billete", term: "billete", translation: "ticket", pronunciation: "bee-YEH-teh" },
      { id: "es-u4-l2-autobus", term: "autobús", translation: "bus", pronunciation: "ow-to-BOOS" },
      { id: "es-u4-l2-parada", term: "parada", translation: "stop", pronunciation: "pah-RAH-dah" },
      { id: "es-u4-l2-proximo", term: "próximo", translation: "next", pronunciation: "PROHK-see-mo" },
    ],
    phrases: [
      { id: "es-u4-l2-p1", text: "Un billete, por favor.", translation: "One ticket, please.", pronunciation: "oon bee-YEH-teh, por fah-BOR" },
      { id: "es-u4-l2-p2", text: "¿Cuántas paradas?", translation: "How many stops?", pronunciation: "KWAHN-tahs pah-RAH-dahs" },
      { id: "es-u4-l2-p3", text: "La próxima parada, por favor.", translation: "The next stop, please.", pronunciation: "lah PROHK-see-mah pah-RAH-dah" },
    ],
    activities: [
      { id: "es-u4-l2-a1", type: "listening", instruction: "Listen for bus stop announcements." },
      { id: "es-u4-l2-a2", type: "ai-conversation", instruction: "Buy a bus ticket from your teacher." },
    ],
    aiTeacherContext: "Buy a bus ticket and ask about stops. Your teacher plays the ticket agent.",
  },

  // ── Spanish Unit 5 — Shopping ─────────────────────────────────────────────
  {
    id: "spanish-unit-5-lesson-1",
    unitId: "spanish-unit-5",
    languageId: "spanish",
    title: "How much does it cost?",
    description: "Ask for prices and understand numbers in a shop.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: [
      "Ask ¿Cuánto cuesta? to get a price.",
      "Understand basic price responses.",
    ],
    vocabulary: [
      { id: "es-u5-l1-cuanto", term: "¿cuánto?", translation: "how much?", pronunciation: "KWAHN-to" },
      { id: "es-u5-l1-cuesta", term: "cuesta", translation: "it costs", pronunciation: "KWES-tah" },
      { id: "es-u5-l1-caro", term: "caro", translation: "expensive", pronunciation: "KAH-ro" },
      { id: "es-u5-l1-barato", term: "barato", translation: "cheap", pronunciation: "bah-RAH-to" },
    ],
    phrases: [
      { id: "es-u5-l1-p1", text: "¿Cuánto cuesta esto?", translation: "How much does this cost?", pronunciation: "KWAHN-to KWES-tah ES-to" },
      { id: "es-u5-l1-p2", text: "Cuesta diez euros.", translation: "It costs ten euros.", pronunciation: "KWES-tah dee-ES EW-ros" },
      { id: "es-u5-l1-p3", text: "Es muy caro.", translation: "It's very expensive.", pronunciation: "es mwee KAH-ro" },
    ],
    activities: [
      { id: "es-u5-l1-a1", type: "vocabulary", instruction: "Learn shopping vocabulary." },
      { id: "es-u5-l1-a2", type: "speaking", instruction: "Ask the price of items in the shop." },
    ],
    aiTeacherContext: "You're in a Spanish market. Ask the price of items your teacher shows you.",
  },
  {
    id: "spanish-unit-5-lesson-2",
    unitId: "spanish-unit-5",
    languageId: "spanish",
    title: "Clothes & Colors",
    description: "Describe clothing and ask for different sizes or colors.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: [
      "Name colors: rojo, azul, verde.",
      "Ask for a size with ¿Tiene en talla…?",
    ],
    vocabulary: [
      { id: "es-u5-l2-rojo", term: "rojo", translation: "red", pronunciation: "ROH-ho" },
      { id: "es-u5-l2-azul", term: "azul", translation: "blue", pronunciation: "ah-SOOL" },
      { id: "es-u5-l2-verde", term: "verde", translation: "green", pronunciation: "BEHR-deh" },
      { id: "es-u5-l2-talla", term: "talla", translation: "size", pronunciation: "TAH-yah" },
    ],
    phrases: [
      { id: "es-u5-l2-p1", text: "¿Tiene en azul?", translation: "Do you have it in blue?", pronunciation: "TYEH-neh en ah-SOOL" },
      { id: "es-u5-l2-p2", text: "¿Tiene en talla M?", translation: "Do you have it in size M?", pronunciation: "TYEH-neh en TAH-yah EH-meh" },
      { id: "es-u5-l2-p3", text: "Me lo llevo.", translation: "I'll take it.", pronunciation: "meh lo YEH-vo" },
    ],
    activities: [
      { id: "es-u5-l2-a1", type: "matching", instruction: "Match colors to Spanish names." },
      { id: "es-u5-l2-a2", type: "ai-conversation", instruction: "Shop for clothes with your teacher." },
    ],
    aiTeacherContext: "You're shopping for clothes in Spanish. Ask about colors and sizes.",
  },

  // ── Spanish Unit 6 — Family & Friends ────────────────────────────────────
  {
    id: "spanish-unit-6-lesson-1",
    unitId: "spanish-unit-6",
    languageId: "spanish",
    title: "My family",
    description: "Name family members and talk about your family.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: [
      "Name padre, madre, hermano, hermana.",
      "Say Mi familia es… to describe your family.",
    ],
    vocabulary: [
      { id: "es-u6-l1-padre", term: "padre", translation: "father", pronunciation: "PAH-dreh" },
      { id: "es-u6-l1-madre", term: "madre", translation: "mother", pronunciation: "MAH-dreh" },
      { id: "es-u6-l1-hermano", term: "hermano", translation: "brother", pronunciation: "ehr-MAH-no" },
      { id: "es-u6-l1-hermana", term: "hermana", translation: "sister", pronunciation: "ehr-MAH-nah" },
    ],
    phrases: [
      { id: "es-u6-l1-p1", text: "Tengo un hermano.", translation: "I have a brother.", pronunciation: "TEN-go oon ehr-MAH-no" },
      { id: "es-u6-l1-p2", text: "Mi madre se llama Ana.", translation: "My mother's name is Ana.", pronunciation: "mee MAH-dreh seh YAH-mah AH-nah" },
      { id: "es-u6-l1-p3", text: "¿Tienes hermanos?", translation: "Do you have siblings?", pronunciation: "TYEH-nes ehr-MAH-nos" },
    ],
    activities: [
      { id: "es-u6-l1-a1", type: "vocabulary", instruction: "Learn family member words." },
      { id: "es-u6-l1-a2", type: "speaking", instruction: "Tell your teacher about your family." },
    ],
    aiTeacherContext: "Talk about your family in Spanish. Your teacher will ask about your parents and siblings.",
  },
  {
    id: "spanish-unit-6-lesson-2",
    unitId: "spanish-unit-6",
    languageId: "spanish",
    title: "Hobbies & free time",
    description: "Share what you enjoy doing in your free time.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: [
      "Say Me gusta… to say what you like.",
      "Name hobbies: música, deporte, leer.",
    ],
    vocabulary: [
      { id: "es-u6-l2-gusta", term: "me gusta", translation: "I like", pronunciation: "meh GOOS-tah" },
      { id: "es-u6-l2-musica", term: "música", translation: "music", pronunciation: "MOO-see-kah" },
      { id: "es-u6-l2-deporte", term: "deporte", translation: "sport", pronunciation: "deh-POR-teh" },
      { id: "es-u6-l2-leer", term: "leer", translation: "to read", pronunciation: "leh-EHR" },
    ],
    phrases: [
      { id: "es-u6-l2-p1", text: "Me gusta la música.", translation: "I like music.", pronunciation: "meh GOOS-tah lah MOO-see-kah" },
      { id: "es-u6-l2-p2", text: "¿Qué te gusta hacer?", translation: "What do you like to do?", pronunciation: "keh teh GOOS-tah ah-SEHR" },
      { id: "es-u6-l2-p3", text: "Me gusta leer.", translation: "I like to read.", pronunciation: "meh GOOS-tah leh-EHR" },
    ],
    activities: [
      { id: "es-u6-l2-a1", type: "matching", instruction: "Match hobbies to their Spanish names." },
      { id: "es-u6-l2-a2", type: "ai-conversation", instruction: "Talk about your hobbies with your teacher." },
    ],
    aiTeacherContext: "Share your hobbies in Spanish. Use Me gusta and practice listening too.",
  },

  // ── French Unit 2 — Numbers & Time ──────────────────────────────────────
  {
    id: "french-unit-2-lesson-1",
    unitId: "french-unit-2",
    languageId: "french",
    title: "Numbers 1–20",
    description: "Count to twenty and use numbers in sentences.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: ["Count from un to vingt.", "Use numbers in short phrases."],
    vocabulary: [
      { id: "fr-u2-l1-un", term: "un / une", translation: "one", pronunciation: "uhn / OON" },
      { id: "fr-u2-l1-dix", term: "dix", translation: "ten", pronunciation: "dees" },
      { id: "fr-u2-l1-vingt", term: "vingt", translation: "twenty", pronunciation: "vahn" },
      { id: "fr-u2-l1-cinq", term: "cinq", translation: "five", pronunciation: "sank" },
    ],
    phrases: [
      { id: "fr-u2-l1-p1", text: "J'ai vingt ans.", translation: "I am twenty years old.", pronunciation: "zhay vahn ahn" },
      { id: "fr-u2-l1-p2", text: "Il y a cinq personnes.", translation: "There are five people.", pronunciation: "eel ee ah sank pehr-SON" },
      { id: "fr-u2-l1-p3", text: "Répétez, s'il vous plaît.", translation: "Repeat, please.", pronunciation: "reh-peh-TAY, seel voo pleh" },
    ],
    activities: [
      { id: "fr-u2-l1-a1", type: "vocabulary", instruction: "Count along with your teacher." },
      { id: "fr-u2-l1-a2", type: "speaking", instruction: "Say your age in French." },
    ],
    aiTeacherContext: "Practice counting in French and say your age with J'ai … ans.",
  },
  {
    id: "french-unit-2-lesson-2",
    unitId: "french-unit-2",
    languageId: "french",
    title: "What time is it?",
    description: "Ask and tell the time in French.",
    order: 2,
    xp: 10,
    estimatedMinutes: 5,
    goals: ["Ask Quelle heure est-il?", "Answer with Il est… heures."],
    vocabulary: [
      { id: "fr-u2-l2-heure", term: "heure", translation: "hour / o'clock", pronunciation: "uhr" },
      { id: "fr-u2-l2-matin", term: "matin", translation: "morning", pronunciation: "mah-TAN" },
      { id: "fr-u2-l2-soir", term: "soir", translation: "evening", pronunciation: "swahr" },
      { id: "fr-u2-l2-midi", term: "midi", translation: "noon", pronunciation: "mee-DEE" },
    ],
    phrases: [
      { id: "fr-u2-l2-p1", text: "Quelle heure est-il ?", translation: "What time is it?", pronunciation: "kel uhr eh-TEEL" },
      { id: "fr-u2-l2-p2", text: "Il est dix heures.", translation: "It is ten o'clock.", pronunciation: "eel eh dee-Z-uhr" },
      { id: "fr-u2-l2-p3", text: "À quelle heure ?", translation: "At what time?", pronunciation: "ah kel uhr" },
    ],
    activities: [
      { id: "fr-u2-l2-a1", type: "listening", instruction: "Listen and identify the time your teacher says." },
      { id: "fr-u2-l2-a2", type: "ai-conversation", instruction: "Ask your teacher for the time." },
    ],
    aiTeacherContext: "Practice telling the time. Ask Quelle heure est-il? and answer back.",
  },

  // ── French Unit 3 — Food & Café ──────────────────────────────────────────
  {
    id: "french-unit-3-lesson-1",
    unitId: "french-unit-3",
    languageId: "french",
    title: "Ordering at a café",
    description: "Order drinks and snacks in French.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Order with Je voudrais…", "Name café, thé, jus d'orange."],
    vocabulary: [
      { id: "fr-u3-l1-cafe", term: "café", translation: "coffee", pronunciation: "kah-FAY" },
      { id: "fr-u3-l1-the", term: "thé", translation: "tea", pronunciation: "tay" },
      { id: "fr-u3-l1-jus", term: "jus d'orange", translation: "orange juice", pronunciation: "zhoo doh-RAHNZH" },
      { id: "fr-u3-l1-stp", term: "s'il vous plaît", translation: "please", pronunciation: "seel voo pleh" },
    ],
    phrases: [
      { id: "fr-u3-l1-p1", text: "Je voudrais un café, s'il vous plaît.", translation: "I'd like a coffee, please.", pronunciation: "zhuh voo-DREH uhn kah-FAY" },
      { id: "fr-u3-l1-p2", text: "Un thé au lait, s'il vous plaît.", translation: "A tea with milk, please.", pronunciation: "uhn tay oh leh" },
      { id: "fr-u3-l1-p3", text: "L'addition, s'il vous plaît.", translation: "The bill, please.", pronunciation: "lah-dee-SYOHN" },
    ],
    activities: [
      { id: "fr-u3-l1-a1", type: "vocabulary", instruction: "Learn French café drink names." },
      { id: "fr-u3-l1-a2", type: "speaking", instruction: "Order a drink from your teacher." },
    ],
    aiTeacherContext: "You're in a Parisian café. Order your drink politely in French.",
  },
  {
    id: "french-unit-3-lesson-2",
    unitId: "french-unit-3",
    languageId: "french",
    title: "I'm hungry!",
    description: "Talk about food preferences and order a meal.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Say J'ai faim and J'ai soif.", "Order food with Je prends…."],
    vocabulary: [
      { id: "fr-u3-l2-faim", term: "j'ai faim", translation: "I'm hungry", pronunciation: "zhay fahn" },
      { id: "fr-u3-l2-soif", term: "j'ai soif", translation: "I'm thirsty", pronunciation: "zhay swaf" },
      { id: "fr-u3-l2-prends", term: "je prends", translation: "I'll have / I take", pronunciation: "zhuh prahn" },
      { id: "fr-u3-l2-delicieux", term: "délicieux", translation: "delicious", pronunciation: "deh-lee-SYUH" },
    ],
    phrases: [
      { id: "fr-u3-l2-p1", text: "J'ai faim. Je prends la salade.", translation: "I'm hungry. I'll have the salad.", pronunciation: "zhay fahn. zhuh prahn lah sah-LAD" },
      { id: "fr-u3-l2-p2", text: "C'est délicieux !", translation: "It's delicious!", pronunciation: "seh deh-lee-SYUH" },
      { id: "fr-u3-l2-p3", text: "Qu'est-ce que vous recommandez ?", translation: "What do you recommend?", pronunciation: "kes-kuh voo ruh-koh-mahn-DAY" },
    ],
    activities: [
      { id: "fr-u3-l2-a1", type: "ai-conversation", instruction: "Order a full meal in French." },
      { id: "fr-u3-l2-a2", type: "matching", instruction: "Match food phrases to their English meanings." },
    ],
    aiTeacherContext: "Order a meal at a French restaurant. Your teacher is the waiter.",
  },

  // ── French Unit 4 — Travel & Transport ──────────────────────────────────
  {
    id: "french-unit-4-lesson-1",
    unitId: "french-unit-4",
    languageId: "french",
    title: "At the station",
    description: "Buy tickets and find your platform.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Buy a ticket with Un billet pour…", "Ask Quel quai? for the platform."],
    vocabulary: [
      { id: "fr-u4-l1-billet", term: "billet", translation: "ticket", pronunciation: "bee-YEH" },
      { id: "fr-u4-l1-quai", term: "quai", translation: "platform", pronunciation: "keh" },
      { id: "fr-u4-l1-train", term: "train", translation: "train", pronunciation: "trahn" },
      { id: "fr-u4-l1-depart", term: "départ", translation: "departure", pronunciation: "day-PAHR" },
    ],
    phrases: [
      { id: "fr-u4-l1-p1", text: "Un billet pour Paris, s'il vous plaît.", translation: "A ticket to Paris, please.", pronunciation: "uhn bee-YEH poor pah-REE" },
      { id: "fr-u4-l1-p2", text: "Quel quai ?", translation: "Which platform?", pronunciation: "kel keh" },
      { id: "fr-u4-l1-p3", text: "À quelle heure part le train ?", translation: "What time does the train leave?", pronunciation: "ah kel uhr pahr luh trahn" },
    ],
    activities: [
      { id: "fr-u4-l1-a1", type: "vocabulary", instruction: "Learn station vocabulary." },
      { id: "fr-u4-l1-a2", type: "speaking", instruction: "Buy a train ticket in French." },
    ],
    aiTeacherContext: "Buy a train ticket to Paris. Your teacher is the ticket agent.",
  },
  {
    id: "french-unit-4-lesson-2",
    unitId: "french-unit-4",
    languageId: "french",
    title: "Asking for directions",
    description: "Ask and understand directions in French.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask Où est…? to find places.", "Understand à gauche, à droite, tout droit."],
    vocabulary: [
      { id: "fr-u4-l2-ou", term: "où", translation: "where", pronunciation: "oo" },
      { id: "fr-u4-l2-gauche", term: "à gauche", translation: "to the left", pronunciation: "ah gohsh" },
      { id: "fr-u4-l2-droite", term: "à droite", translation: "to the right", pronunciation: "ah drwaht" },
      { id: "fr-u4-l2-toutdroit", term: "tout droit", translation: "straight ahead", pronunciation: "too drwah" },
    ],
    phrases: [
      { id: "fr-u4-l2-p1", text: "Où est la gare ?", translation: "Where is the train station?", pronunciation: "oo eh lah gahr" },
      { id: "fr-u4-l2-p2", text: "Tournez à gauche.", translation: "Turn left.", pronunciation: "toor-NAY ah gohsh" },
      { id: "fr-u4-l2-p3", text: "C'est tout droit.", translation: "It's straight ahead.", pronunciation: "seh too drwah" },
    ],
    activities: [
      { id: "fr-u4-l2-a1", type: "listening", instruction: "Listen to directions and identify left or right." },
      { id: "fr-u4-l2-a2", type: "ai-conversation", instruction: "Ask your teacher how to get to the museum." },
    ],
    aiTeacherContext: "Ask how to get to the Louvre museum. Follow your teacher's directions.",
  },

  // ── French Unit 5 — Shopping ─────────────────────────────────────────────
  {
    id: "french-unit-5-lesson-1",
    unitId: "french-unit-5",
    languageId: "french",
    title: "How much is it?",
    description: "Ask for prices and understand money in French.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask C'est combien? to get a price.", "Say C'est trop cher if it's too expensive."],
    vocabulary: [
      { id: "fr-u5-l1-combien", term: "combien", translation: "how much", pronunciation: "kohm-BYAHN" },
      { id: "fr-u5-l1-cher", term: "cher", translation: "expensive", pronunciation: "shehr" },
      { id: "fr-u5-l1-bon-marche", term: "bon marché", translation: "cheap", pronunciation: "bohn mar-SHAY" },
      { id: "fr-u5-l1-euro", term: "euro", translation: "euro", pronunciation: "UH-ro" },
    ],
    phrases: [
      { id: "fr-u5-l1-p1", text: "C'est combien ?", translation: "How much is it?", pronunciation: "seh kohm-BYAHN" },
      { id: "fr-u5-l1-p2", text: "C'est dix euros.", translation: "It's ten euros.", pronunciation: "seh dee Z-uh-ro" },
      { id: "fr-u5-l1-p3", text: "C'est trop cher.", translation: "It's too expensive.", pronunciation: "seh tro shehr" },
    ],
    activities: [
      { id: "fr-u5-l1-a1", type: "vocabulary", instruction: "Learn price and money words." },
      { id: "fr-u5-l1-a2", type: "speaking", instruction: "Ask for prices in a French market." },
    ],
    aiTeacherContext: "Shop at a French market. Ask prices and decide what to buy.",
  },
  {
    id: "french-unit-5-lesson-2",
    unitId: "french-unit-5",
    languageId: "french",
    title: "Colors & clothes",
    description: "Describe clothing using colors in French.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Name colors: rouge, bleu, vert.", "Ask Vous avez en… to request a color."],
    vocabulary: [
      { id: "fr-u5-l2-rouge", term: "rouge", translation: "red", pronunciation: "roozh" },
      { id: "fr-u5-l2-bleu", term: "bleu", translation: "blue", pronunciation: "bluh" },
      { id: "fr-u5-l2-vert", term: "vert", translation: "green", pronunciation: "vehr" },
      { id: "fr-u5-l2-taille", term: "taille", translation: "size", pronunciation: "tie" },
    ],
    phrases: [
      { id: "fr-u5-l2-p1", text: "Vous avez en rouge ?", translation: "Do you have it in red?", pronunciation: "voo zah-VAY ahn roozh" },
      { id: "fr-u5-l2-p2", text: "Quelle est votre taille ?", translation: "What is your size?", pronunciation: "kel eh VOH-truh tie" },
      { id: "fr-u5-l2-p3", text: "Je le prends.", translation: "I'll take it.", pronunciation: "zhuh luh prahn" },
    ],
    activities: [
      { id: "fr-u5-l2-a1", type: "matching", instruction: "Match colors to their French names." },
      { id: "fr-u5-l2-a2", type: "ai-conversation", instruction: "Shop for clothes and ask about colors." },
    ],
    aiTeacherContext: "Shop for clothes in French. Ask about colors and sizes.",
  },

  // ── Japanese Unit 2 — Numbers & Counting ────────────────────────────────
  {
    id: "japanese-unit-2-lesson-1",
    unitId: "japanese-unit-2",
    languageId: "japanese",
    title: "Numbers 1–10",
    description: "Count from one to ten in Japanese.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: ["Count ichi to juu.", "Use numbers in short sentences."],
    vocabulary: [
      { id: "ja-u2-l1-ichi", term: "一 (いち)", translation: "one", pronunciation: "ichi" },
      { id: "ja-u2-l1-go", term: "五 (ご)", translation: "five", pronunciation: "go" },
      { id: "ja-u2-l1-juu", term: "十 (じゅう)", translation: "ten", pronunciation: "juu" },
      { id: "ja-u2-l1-nan", term: "何 (なん)", translation: "what / how many", pronunciation: "nan" },
    ],
    phrases: [
      { id: "ja-u2-l1-p1", text: "いち、に、さん…", translation: "One, two, three…", pronunciation: "ichi, ni, san" },
      { id: "ja-u2-l1-p2", text: "いくつですか？", translation: "How many?", pronunciation: "ikutsu desu ka" },
      { id: "ja-u2-l1-p3", text: "ごつです。", translation: "It's five.", pronunciation: "go-tsu desu" },
    ],
    activities: [
      { id: "ja-u2-l1-a1", type: "vocabulary", instruction: "Repeat each number after your teacher." },
      { id: "ja-u2-l1-a2", type: "speaking", instruction: "Count to ten in Japanese." },
    ],
    aiTeacherContext: "Count from one to ten in Japanese. Your teacher will count slowly for you to repeat.",
  },
  {
    id: "japanese-unit-2-lesson-2",
    unitId: "japanese-unit-2",
    languageId: "japanese",
    title: "What time is it?",
    description: "Tell and ask the time in Japanese.",
    order: 2,
    xp: 10,
    estimatedMinutes: 5,
    goals: ["Ask 何時ですか？", "Answer with …時です。"],
    vocabulary: [
      { id: "ja-u2-l2-nanji", term: "何時 (なんじ)", translation: "what time", pronunciation: "nan-ji" },
      { id: "ja-u2-l2-ji", term: "時 (じ)", translation: "o'clock", pronunciation: "ji" },
      { id: "ja-u2-l2-ima", term: "今 (いま)", translation: "now", pronunciation: "ima" },
      { id: "ja-u2-l2-fun", term: "分 (ふん)", translation: "minutes", pronunciation: "fun" },
    ],
    phrases: [
      { id: "ja-u2-l2-p1", text: "今何時ですか？", translation: "What time is it now?", pronunciation: "ima nan-ji desu ka" },
      { id: "ja-u2-l2-p2", text: "三時です。", translation: "It's three o'clock.", pronunciation: "san-ji desu" },
      { id: "ja-u2-l2-p3", text: "何時に起きますか？", translation: "What time do you wake up?", pronunciation: "nan-ji ni okimasu ka" },
    ],
    activities: [
      { id: "ja-u2-l2-a1", type: "listening", instruction: "Listen and identify the time." },
      { id: "ja-u2-l2-a2", type: "ai-conversation", instruction: "Ask your teacher what time it is." },
    ],
    aiTeacherContext: "Practice telling the time in Japanese. Ask 今何時ですか and answer.",
  },

  // ── Japanese Unit 3 — Food & Restaurant ─────────────────────────────────
  {
    id: "japanese-unit-3-lesson-1",
    unitId: "japanese-unit-3",
    languageId: "japanese",
    title: "I'll have this!",
    description: "Order food at a Japanese restaurant.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Order with これをください。", "Ask おすすめは何ですか？ for recommendations."],
    vocabulary: [
      { id: "ja-u3-l1-kore", term: "これ", translation: "this", pronunciation: "kore" },
      { id: "ja-u3-l1-kudasai", term: "ください", translation: "please give me", pronunciation: "kudasai" },
      { id: "ja-u3-l1-osusume", term: "おすすめ", translation: "recommendation", pronunciation: "osusume" },
      { id: "ja-u3-l1-oishii", term: "おいしい", translation: "delicious", pronunciation: "oishii" },
    ],
    phrases: [
      { id: "ja-u3-l1-p1", text: "これをください。", translation: "I'll have this, please.", pronunciation: "kore wo kudasai" },
      { id: "ja-u3-l1-p2", text: "おすすめは何ですか？", translation: "What do you recommend?", pronunciation: "osusume wa nan desu ka" },
      { id: "ja-u3-l1-p3", text: "おいしいです！", translation: "It's delicious!", pronunciation: "oishii desu" },
    ],
    activities: [
      { id: "ja-u3-l1-a1", type: "vocabulary", instruction: "Learn restaurant words in Japanese." },
      { id: "ja-u3-l1-a2", type: "speaking", instruction: "Order food from your teacher." },
    ],
    aiTeacherContext: "You're at a Japanese restaurant. Order from the menu using これをください.",
  },
  {
    id: "japanese-unit-3-lesson-2",
    unitId: "japanese-unit-3",
    languageId: "japanese",
    title: "Paying the bill",
    description: "Ask for the bill and pay in Japanese.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask お会計をお願いします。", "Understand いくらですか？"],
    vocabulary: [
      { id: "ja-u3-l2-okaikei", term: "お会計", translation: "the bill", pronunciation: "okaikei" },
      { id: "ja-u3-l2-ikura", term: "いくら", translation: "how much", pronunciation: "ikura" },
      { id: "ja-u3-l2-en", term: "円 (えん)", translation: "yen", pronunciation: "en" },
      { id: "ja-u3-l2-arigatou", term: "ありがとう", translation: "thank you", pronunciation: "arigatou" },
    ],
    phrases: [
      { id: "ja-u3-l2-p1", text: "お会計をお願いします。", translation: "Bill, please.", pronunciation: "okaikei wo onegaishimasu" },
      { id: "ja-u3-l2-p2", text: "いくらですか？", translation: "How much is it?", pronunciation: "ikura desu ka" },
      { id: "ja-u3-l2-p3", text: "ごちそうさまでした。", translation: "Thank you for the meal.", pronunciation: "gochisousama deshita" },
    ],
    activities: [
      { id: "ja-u3-l2-a1", type: "matching", instruction: "Match Japanese payment phrases to English." },
      { id: "ja-u3-l2-a2", type: "ai-conversation", instruction: "Pay for your meal in Japanese." },
    ],
    aiTeacherContext: "Finish your meal and ask for the bill in Japanese. Use polite forms.",
  },

  // ── Japanese Unit 4 — Shopping ───────────────────────────────────────────
  {
    id: "japanese-unit-4-lesson-1",
    unitId: "japanese-unit-4",
    languageId: "japanese",
    title: "How much?",
    description: "Ask prices and understand them in Japanese.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask これはいくらですか？", "Understand price responses."],
    vocabulary: [
      { id: "ja-u4-l1-takai", term: "高い (たかい)", translation: "expensive", pronunciation: "takai" },
      { id: "ja-u4-l1-yasui", term: "安い (やすい)", translation: "cheap", pronunciation: "yasui" },
      { id: "ja-u4-l1-kaimasu", term: "買います", translation: "I will buy", pronunciation: "kaimasu" },
      { id: "ja-u4-l1-mite", term: "見てもいいですか？", translation: "May I look?", pronunciation: "mite mo ii desu ka" },
    ],
    phrases: [
      { id: "ja-u4-l1-p1", text: "これはいくらですか？", translation: "How much is this?", pronunciation: "kore wa ikura desu ka" },
      { id: "ja-u4-l1-p2", text: "高いですね。", translation: "It's expensive.", pronunciation: "takai desu ne" },
      { id: "ja-u4-l1-p3", text: "これを買います。", translation: "I'll buy this.", pronunciation: "kore wo kaimasu" },
    ],
    activities: [
      { id: "ja-u4-l1-a1", type: "vocabulary", instruction: "Learn shopping vocabulary in Japanese." },
      { id: "ja-u4-l1-a2", type: "speaking", instruction: "Ask about item prices." },
    ],
    aiTeacherContext: "You're shopping in Japan. Ask prices and decide what to buy.",
  },
  {
    id: "japanese-unit-4-lesson-2",
    unitId: "japanese-unit-4",
    languageId: "japanese",
    title: "Sizes & colors",
    description: "Ask for clothing sizes and colors in Japanese.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask 別の色はありますか？", "Name colors: 赤、青、白。"],
    vocabulary: [
      { id: "ja-u4-l2-aka", term: "赤 (あか)", translation: "red", pronunciation: "aka" },
      { id: "ja-u4-l2-ao", term: "青 (あお)", translation: "blue", pronunciation: "ao" },
      { id: "ja-u4-l2-shiro", term: "白 (しろ)", translation: "white", pronunciation: "shiro" },
      { id: "ja-u4-l2-saizu", term: "サイズ", translation: "size", pronunciation: "saizu" },
    ],
    phrases: [
      { id: "ja-u4-l2-p1", text: "別の色はありますか？", translation: "Do you have it in another color?", pronunciation: "betsu no iro wa arimasu ka" },
      { id: "ja-u4-l2-p2", text: "Lサイズはありますか？", translation: "Do you have size L?", pronunciation: "L saizu wa arimasu ka" },
      { id: "ja-u4-l2-p3", text: "これにします。", translation: "I'll take this one.", pronunciation: "kore ni shimasu" },
    ],
    activities: [
      { id: "ja-u4-l2-a1", type: "matching", instruction: "Match colors to Japanese words." },
      { id: "ja-u4-l2-a2", type: "ai-conversation", instruction: "Shop for clothes in Japanese." },
    ],
    aiTeacherContext: "Ask about colors and sizes in a Japanese clothing store.",
  },

  // ── Japanese Unit 5 — Directions ─────────────────────────────────────────
  {
    id: "japanese-unit-5-lesson-1",
    unitId: "japanese-unit-5",
    languageId: "japanese",
    title: "Where is it?",
    description: "Ask and understand directions in Japanese.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask …はどこですか？", "Understand 右、左、まっすぐ。"],
    vocabulary: [
      { id: "ja-u5-l1-doko", term: "どこ", translation: "where", pronunciation: "doko" },
      { id: "ja-u5-l1-migi", term: "右 (みぎ)", translation: "right", pronunciation: "migi" },
      { id: "ja-u5-l1-hidari", term: "左 (ひだり)", translation: "left", pronunciation: "hidari" },
      { id: "ja-u5-l1-massugu", term: "まっすぐ", translation: "straight ahead", pronunciation: "massugu" },
    ],
    phrases: [
      { id: "ja-u5-l1-p1", text: "駅はどこですか？", translation: "Where is the station?", pronunciation: "eki wa doko desu ka" },
      { id: "ja-u5-l1-p2", text: "右に曲がってください。", translation: "Please turn right.", pronunciation: "migi ni magatte kudasai" },
      { id: "ja-u5-l1-p3", text: "まっすぐ行ってください。", translation: "Please go straight.", pronunciation: "massugu itte kudasai" },
    ],
    activities: [
      { id: "ja-u5-l1-a1", type: "vocabulary", instruction: "Learn direction words in Japanese." },
      { id: "ja-u5-l1-a2", type: "speaking", instruction: "Ask your teacher where the station is." },
    ],
    aiTeacherContext: "Ask for directions to the train station in Japanese.",
  },
  {
    id: "japanese-unit-5-lesson-2",
    unitId: "japanese-unit-5",
    languageId: "japanese",
    title: "Taking the train",
    description: "Buy a train ticket and find your platform.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Buy a ticket with …まで一枚ください。", "Ask 何番線ですか？ for the platform."],
    vocabulary: [
      { id: "ja-u5-l2-kippu", term: "切符 (きっぷ)", translation: "ticket", pronunciation: "kippu" },
      { id: "ja-u5-l2-eki", term: "駅 (えき)", translation: "station", pronunciation: "eki" },
      { id: "ja-u5-l2-nansen", term: "何番線 (なんばんせん)", translation: "which platform", pronunciation: "nan-ban-sen" },
      { id: "ja-u5-l2-norimasu", term: "乗ります", translation: "to board / get on", pronunciation: "norimasu" },
    ],
    phrases: [
      { id: "ja-u5-l2-p1", text: "東京まで一枚ください。", translation: "One ticket to Tokyo, please.", pronunciation: "Tokyo made ichimai kudasai" },
      { id: "ja-u5-l2-p2", text: "何番線ですか？", translation: "Which platform?", pronunciation: "nan-ban-sen desu ka" },
      { id: "ja-u5-l2-p3", text: "何時に着きますか？", translation: "What time does it arrive?", pronunciation: "nan-ji ni tsukimasu ka" },
    ],
    activities: [
      { id: "ja-u5-l2-a1", type: "listening", instruction: "Listen for platform announcements." },
      { id: "ja-u5-l2-a2", type: "ai-conversation", instruction: "Buy a train ticket in Japanese." },
    ],
    aiTeacherContext: "Buy a shinkansen ticket. Your teacher is the station staff.",
  },

  // ── Korean Unit 2 — Numbers & Counting ──────────────────────────────────
  {
    id: "korean-unit-2-lesson-1",
    unitId: "korean-unit-2",
    languageId: "korean",
    title: "Numbers 1–10",
    description: "Learn Korean native numbers one to ten.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: ["Count 하나 to 열 (native system).", "Use numbers to count objects."],
    vocabulary: [
      { id: "ko-u2-l1-hana", term: "하나", translation: "one", pronunciation: "hana" },
      { id: "ko-u2-l1-da-seot", term: "다섯", translation: "five", pronunciation: "da-seot" },
      { id: "ko-u2-l1-yeol", term: "열", translation: "ten", pronunciation: "yeol" },
      { id: "ko-u2-l1-myeot", term: "몇", translation: "how many", pronunciation: "myeot" },
    ],
    phrases: [
      { id: "ko-u2-l1-p1", text: "하나, 둘, 셋…", translation: "One, two, three…", pronunciation: "hana, dul, set" },
      { id: "ko-u2-l1-p2", text: "몇 개예요?", translation: "How many are there?", pronunciation: "myeot gae-ye-yo" },
      { id: "ko-u2-l1-p3", text: "다섯 개예요.", translation: "There are five.", pronunciation: "da-seot gae-ye-yo" },
    ],
    activities: [
      { id: "ko-u2-l1-a1", type: "vocabulary", instruction: "Count along in Korean." },
      { id: "ko-u2-l1-a2", type: "speaking", instruction: "Tell your teacher how many items you see." },
    ],
    aiTeacherContext: "Count objects in Korean using the native number system.",
  },
  {
    id: "korean-unit-2-lesson-2",
    unitId: "korean-unit-2",
    languageId: "korean",
    title: "What time is it?",
    description: "Ask and tell the time in Korean.",
    order: 2,
    xp: 10,
    estimatedMinutes: 5,
    goals: ["Ask 몇 시예요?", "Answer with …시예요."],
    vocabulary: [
      { id: "ko-u2-l2-si", term: "시 (時)", translation: "o'clock", pronunciation: "si" },
      { id: "ko-u2-l2-bun", term: "분 (分)", translation: "minutes", pronunciation: "bun" },
      { id: "ko-u2-l2-jigeum", term: "지금", translation: "now", pronunciation: "jigeum" },
      { id: "ko-u2-l2-myeot-si", term: "몇 시", translation: "what time", pronunciation: "myeot si" },
    ],
    phrases: [
      { id: "ko-u2-l2-p1", text: "지금 몇 시예요?", translation: "What time is it now?", pronunciation: "jigeum myeot si-ye-yo" },
      { id: "ko-u2-l2-p2", text: "세 시예요.", translation: "It's three o'clock.", pronunciation: "se si-ye-yo" },
      { id: "ko-u2-l2-p3", text: "몇 시에 만나요?", translation: "What time shall we meet?", pronunciation: "myeot si-e man-na-yo" },
    ],
    activities: [
      { id: "ko-u2-l2-a1", type: "listening", instruction: "Listen and identify the time." },
      { id: "ko-u2-l2-a2", type: "ai-conversation", instruction: "Ask your teacher what time it is." },
    ],
    aiTeacherContext: "Practice telling time in Korean. Ask 몇 시예요? and answer.",
  },

  // ── Korean Unit 3 — Food & Dining ────────────────────────────────────────
  {
    id: "korean-unit-3-lesson-1",
    unitId: "korean-unit-3",
    languageId: "korean",
    title: "I'll have this!",
    description: "Order food at a Korean restaurant.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Order with 이거 주세요.", "Ask 뭐가 맛있어요? for recommendations."],
    vocabulary: [
      { id: "ko-u3-l1-igeo", term: "이거", translation: "this", pronunciation: "igeo" },
      { id: "ko-u3-l1-juseyo", term: "주세요", translation: "please give me", pronunciation: "juseyo" },
      { id: "ko-u3-l1-masitda", term: "맛있다", translation: "delicious", pronunciation: "masitda" },
      { id: "ko-u3-l1-mwo", term: "뭐", translation: "what", pronunciation: "mwo" },
    ],
    phrases: [
      { id: "ko-u3-l1-p1", text: "이거 주세요.", translation: "I'll have this, please.", pronunciation: "igeo juseyo" },
      { id: "ko-u3-l1-p2", text: "뭐가 맛있어요?", translation: "What's delicious?", pronunciation: "mwoga masisseoyo" },
      { id: "ko-u3-l1-p3", text: "정말 맛있어요!", translation: "It's really delicious!", pronunciation: "jeongmal masisseoyo" },
    ],
    activities: [
      { id: "ko-u3-l1-a1", type: "vocabulary", instruction: "Learn restaurant phrases in Korean." },
      { id: "ko-u3-l1-a2", type: "speaking", instruction: "Order food from your teacher." },
    ],
    aiTeacherContext: "Order food at a Korean restaurant. Your teacher plays the server.",
  },
  {
    id: "korean-unit-3-lesson-2",
    unitId: "korean-unit-3",
    languageId: "korean",
    title: "Paying the bill",
    description: "Ask for the bill and pay in Korean.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask 계산해 주세요.", "Understand 얼마예요?"],
    vocabulary: [
      { id: "ko-u3-l2-gyesan", term: "계산", translation: "bill / payment", pronunciation: "gyesan" },
      { id: "ko-u3-l2-eolma", term: "얼마", translation: "how much", pronunciation: "eolma" },
      { id: "ko-u3-l2-won", term: "원 (₩)", translation: "won (currency)", pronunciation: "won" },
      { id: "ko-u3-l2-jal", term: "잘 먹었습니다", translation: "I ate well (after meal)", pronunciation: "jal meogeotseumnida" },
    ],
    phrases: [
      { id: "ko-u3-l2-p1", text: "계산해 주세요.", translation: "Bill, please.", pronunciation: "gyesanhae juseyo" },
      { id: "ko-u3-l2-p2", text: "얼마예요?", translation: "How much is it?", pronunciation: "eolmayeyo" },
      { id: "ko-u3-l2-p3", text: "잘 먹었습니다.", translation: "Thank you for the meal.", pronunciation: "jal meogeotseumnida" },
    ],
    activities: [
      { id: "ko-u3-l2-a1", type: "matching", instruction: "Match payment phrases to English." },
      { id: "ko-u3-l2-a2", type: "ai-conversation", instruction: "Pay the bill at a Korean restaurant." },
    ],
    aiTeacherContext: "Ask for the bill in Korean and pay politely.",
  },

  // ── Korean Unit 4 — Shopping ─────────────────────────────────────────────
  {
    id: "korean-unit-4-lesson-1",
    unitId: "korean-unit-4",
    languageId: "korean",
    title: "How much is this?",
    description: "Ask and understand prices in Korean.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask 이거 얼마예요?", "Say 비싸요 or 싸요 for price reactions."],
    vocabulary: [
      { id: "ko-u4-l1-bissayo", term: "비싸요", translation: "it's expensive", pronunciation: "bissayo" },
      { id: "ko-u4-l1-ssayo", term: "싸요", translation: "it's cheap", pronunciation: "ssayo" },
      { id: "ko-u4-l1-salge", term: "살게요", translation: "I'll buy it", pronunciation: "salgeyo" },
      { id: "ko-u4-l1-bolsu", term: "볼 수 있어요?", translation: "May I look?", pronunciation: "bol su isseoyo" },
    ],
    phrases: [
      { id: "ko-u4-l1-p1", text: "이거 얼마예요?", translation: "How much is this?", pronunciation: "igeo eolmayeyo" },
      { id: "ko-u4-l1-p2", text: "좀 비싸요.", translation: "It's a bit expensive.", pronunciation: "jom bissayo" },
      { id: "ko-u4-l1-p3", text: "살게요.", translation: "I'll buy it.", pronunciation: "salgeyo" },
    ],
    activities: [
      { id: "ko-u4-l1-a1", type: "vocabulary", instruction: "Learn price reaction words." },
      { id: "ko-u4-l1-a2", type: "speaking", instruction: "Ask prices at a Korean market." },
    ],
    aiTeacherContext: "Shop at a Korean market. Ask prices and react to them in Korean.",
  },
  {
    id: "korean-unit-4-lesson-2",
    unitId: "korean-unit-4",
    languageId: "korean",
    title: "Colors & clothes",
    description: "Ask for clothing colors and sizes in Korean.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask 다른 색 있어요?", "Name colors: 빨간색, 파란색, 흰색."],
    vocabulary: [
      { id: "ko-u4-l2-ppalgan", term: "빨간색", translation: "red", pronunciation: "ppalgan-saek" },
      { id: "ko-u4-l2-paran", term: "파란색", translation: "blue", pronunciation: "paran-saek" },
      { id: "ko-u4-l2-huin", term: "흰색", translation: "white", pronunciation: "huin-saek" },
      { id: "ko-u4-l2-saijeu", term: "사이즈", translation: "size", pronunciation: "sai-jeu" },
    ],
    phrases: [
      { id: "ko-u4-l2-p1", text: "다른 색 있어요?", translation: "Do you have another color?", pronunciation: "dareun saek isseoyo" },
      { id: "ko-u4-l2-p2", text: "M 사이즈 있어요?", translation: "Do you have size M?", pronunciation: "M saijeu isseoyo" },
      { id: "ko-u4-l2-p3", text: "이걸로 할게요.", translation: "I'll take this one.", pronunciation: "igeolo halgeyo" },
    ],
    activities: [
      { id: "ko-u4-l2-a1", type: "matching", instruction: "Match color names to Korean." },
      { id: "ko-u4-l2-a2", type: "ai-conversation", instruction: "Shop for clothes in Korean." },
    ],
    aiTeacherContext: "Buy clothes in Korean. Ask about colors and sizes.",
  },

  // ── Korean Unit 5 — Travel & Transport ──────────────────────────────────
  {
    id: "korean-unit-5-lesson-1",
    unitId: "korean-unit-5",
    languageId: "korean",
    title: "Where is it?",
    description: "Ask for directions in Korean.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask …이/가 어디예요?", "Understand 오른쪽, 왼쪽, 직진."],
    vocabulary: [
      { id: "ko-u5-l1-eodi", term: "어디", translation: "where", pronunciation: "eodi" },
      { id: "ko-u5-l1-oreunjjok", term: "오른쪽", translation: "right side", pronunciation: "oreunjjok" },
      { id: "ko-u5-l1-oenjjok", term: "왼쪽", translation: "left side", pronunciation: "oenjjok" },
      { id: "ko-u5-l1-jikjin", term: "직진", translation: "go straight", pronunciation: "jikjin" },
    ],
    phrases: [
      { id: "ko-u5-l1-p1", text: "지하철역이 어디예요?", translation: "Where is the subway station?", pronunciation: "jihachalyeogi eodiyeyo" },
      { id: "ko-u5-l1-p2", text: "오른쪽으로 가세요.", translation: "Go to the right.", pronunciation: "oreunjjogeuro gaseyo" },
      { id: "ko-u5-l1-p3", text: "직진하세요.", translation: "Go straight.", pronunciation: "jikjinhaseyo" },
    ],
    activities: [
      { id: "ko-u5-l1-a1", type: "vocabulary", instruction: "Learn direction words in Korean." },
      { id: "ko-u5-l1-a2", type: "speaking", instruction: "Ask where the subway is." },
    ],
    aiTeacherContext: "Ask for directions in Korean. Find the subway station with your teacher's help.",
  },
  {
    id: "korean-unit-5-lesson-2",
    unitId: "korean-unit-5",
    languageId: "korean",
    title: "Taking the subway",
    description: "Buy a metro card and navigate the Korean subway.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Buy a ticket with 일 장 주세요.", "Ask 몇 호선이에요? for the line."],
    vocabulary: [
      { id: "ko-u5-l2-jihacheol", term: "지하철", translation: "subway", pronunciation: "jihacheol" },
      { id: "ko-u5-l2-pyo", term: "표", translation: "ticket", pronunciation: "pyo" },
      { id: "ko-u5-l2-hoson", term: "호선", translation: "line (subway)", pronunciation: "hoson" },
      { id: "ko-u5-l2-naerida", term: "내리다", translation: "to get off", pronunciation: "naerida" },
    ],
    phrases: [
      { id: "ko-u5-l2-p1", text: "표 한 장 주세요.", translation: "One ticket, please.", pronunciation: "pyo han jang juseyo" },
      { id: "ko-u5-l2-p2", text: "몇 호선이에요?", translation: "Which subway line?", pronunciation: "myeot hosonieyo" },
      { id: "ko-u5-l2-p3", text: "여기서 내려요.", translation: "I get off here.", pronunciation: "yeogiseo naeryeoyo" },
    ],
    activities: [
      { id: "ko-u5-l2-a1", type: "listening", instruction: "Listen for subway stop announcements." },
      { id: "ko-u5-l2-a2", type: "ai-conversation", instruction: "Navigate the Seoul subway in Korean." },
    ],
    aiTeacherContext: "Buy a subway ticket and navigate the Seoul metro in Korean.",
  },

  // ── German Unit 2 — Numbers & Time ──────────────────────────────────────
  {
    id: "german-unit-2-lesson-1",
    unitId: "german-unit-2",
    languageId: "german",
    title: "Numbers 1–20",
    description: "Count to twenty in German.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: ["Count from eins to zwanzig.", "Use numbers in simple sentences."],
    vocabulary: [
      { id: "de-u2-l1-eins", term: "eins", translation: "one", pronunciation: "eyns" },
      { id: "de-u2-l1-fuenf", term: "fünf", translation: "five", pronunciation: "fyunf" },
      { id: "de-u2-l1-zehn", term: "zehn", translation: "ten", pronunciation: "tsayn" },
      { id: "de-u2-l1-zwanzig", term: "zwanzig", translation: "twenty", pronunciation: "TSVAHN-tsikh" },
    ],
    phrases: [
      { id: "de-u2-l1-p1", text: "Eins, zwei, drei…", translation: "One, two, three…", pronunciation: "eyns, tsvey, drey" },
      { id: "de-u2-l1-p2", text: "Ich bin zwanzig Jahre alt.", translation: "I am twenty years old.", pronunciation: "ikh bin TSVAHN-tsikh YAH-reh alt" },
      { id: "de-u2-l1-p3", text: "Wie viele?", translation: "How many?", pronunciation: "vee FEE-leh" },
    ],
    activities: [
      { id: "de-u2-l1-a1", type: "vocabulary", instruction: "Count with your teacher." },
      { id: "de-u2-l1-a2", type: "speaking", instruction: "Say your age in German." },
    ],
    aiTeacherContext: "Count in German and say your age using Ich bin … Jahre alt.",
  },
  {
    id: "german-unit-2-lesson-2",
    unitId: "german-unit-2",
    languageId: "german",
    title: "What time is it?",
    description: "Tell and ask the time in German.",
    order: 2,
    xp: 10,
    estimatedMinutes: 5,
    goals: ["Ask Wie spät ist es?", "Answer with Es ist … Uhr."],
    vocabulary: [
      { id: "de-u2-l2-uhr", term: "Uhr", translation: "o'clock", pronunciation: "oor" },
      { id: "de-u2-l2-spaet", term: "spät", translation: "late / time (in phrase)", pronunciation: "shpayt" },
      { id: "de-u2-l2-morgen", term: "morgen", translation: "tomorrow / morning", pronunciation: "MOR-gen" },
      { id: "de-u2-l2-abend", term: "Abend", translation: "evening", pronunciation: "AH-bent" },
    ],
    phrases: [
      { id: "de-u2-l2-p1", text: "Wie spät ist es?", translation: "What time is it?", pronunciation: "vee shpayt ist es" },
      { id: "de-u2-l2-p2", text: "Es ist zehn Uhr.", translation: "It is ten o'clock.", pronunciation: "es ist tsayn oor" },
      { id: "de-u2-l2-p3", text: "Um wie viel Uhr?", translation: "At what time?", pronunciation: "oom vee feel oor" },
    ],
    activities: [
      { id: "de-u2-l2-a1", type: "listening", instruction: "Listen and identify the time." },
      { id: "de-u2-l2-a2", type: "ai-conversation", instruction: "Ask your teacher what time it is." },
    ],
    aiTeacherContext: "Tell the time in German. Ask Wie spät ist es? and answer with Es ist … Uhr.",
  },

  // ── German Unit 3 — Food & Café ──────────────────────────────────────────
  {
    id: "german-unit-3-lesson-1",
    unitId: "german-unit-3",
    languageId: "german",
    title: "At the café",
    description: "Order coffee and cake at a German café.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Order with Ich hätte gerne…", "Name Kaffee, Tee, Kuchen."],
    vocabulary: [
      { id: "de-u3-l1-kaffee", term: "Kaffee", translation: "coffee", pronunciation: "KAH-feh" },
      { id: "de-u3-l1-tee", term: "Tee", translation: "tea", pronunciation: "tay" },
      { id: "de-u3-l1-kuchen", term: "Kuchen", translation: "cake", pronunciation: "KOO-khen" },
      { id: "de-u3-l1-bitte", term: "bitte", translation: "please", pronunciation: "BIT-teh" },
    ],
    phrases: [
      { id: "de-u3-l1-p1", text: "Ich hätte gerne einen Kaffee, bitte.", translation: "I'd like a coffee, please.", pronunciation: "ikh HET-teh GEHR-neh EYE-nen KAH-feh" },
      { id: "de-u3-l1-p2", text: "Einen Kuchen, bitte.", translation: "A piece of cake, please.", pronunciation: "EYE-nen KOO-khen, BIT-teh" },
      { id: "de-u3-l1-p3", text: "Die Rechnung, bitte.", translation: "The bill, please.", pronunciation: "dee REKH-nung, BIT-teh" },
    ],
    activities: [
      { id: "de-u3-l1-a1", type: "vocabulary", instruction: "Learn café vocabulary in German." },
      { id: "de-u3-l1-a2", type: "speaking", instruction: "Order a coffee and cake." },
    ],
    aiTeacherContext: "Order at a Viennese café in German. Your teacher is the barista.",
  },
  {
    id: "german-unit-3-lesson-2",
    unitId: "german-unit-3",
    languageId: "german",
    title: "I'm hungry!",
    description: "Talk about food and order a meal in German.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Say Ich habe Hunger / Durst.", "Order food with Ich nehme…."],
    vocabulary: [
      { id: "de-u3-l2-hunger", term: "Hunger", translation: "hunger", pronunciation: "HUNG-er" },
      { id: "de-u3-l2-durst", term: "Durst", translation: "thirst", pronunciation: "doorst" },
      { id: "de-u3-l2-nehme", term: "ich nehme", translation: "I'll have", pronunciation: "ikh NAY-meh" },
      { id: "de-u3-l2-lecker", term: "lecker", translation: "tasty / delicious", pronunciation: "LEK-er" },
    ],
    phrases: [
      { id: "de-u3-l2-p1", text: "Ich habe Hunger.", translation: "I'm hungry.", pronunciation: "ikh HAH-beh HUNG-er" },
      { id: "de-u3-l2-p2", text: "Ich nehme die Suppe.", translation: "I'll have the soup.", pronunciation: "ikh NAY-meh dee ZOO-peh" },
      { id: "de-u3-l2-p3", text: "Das ist sehr lecker!", translation: "That's very tasty!", pronunciation: "das ist zayr LEK-er" },
    ],
    activities: [
      { id: "de-u3-l2-a1", type: "ai-conversation", instruction: "Order a meal at a German restaurant." },
      { id: "de-u3-l2-a2", type: "matching", instruction: "Match food phrases to their meanings." },
    ],
    aiTeacherContext: "Order a full German meal. Say what you're hungry for and listen for the specials.",
  },

  // ── German Unit 4 — Shopping ─────────────────────────────────────────────
  {
    id: "german-unit-4-lesson-1",
    unitId: "german-unit-4",
    languageId: "german",
    title: "How much is it?",
    description: "Ask prices and react to them in German.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask Was kostet das?", "Say Das ist teuer or Das ist günstig."],
    vocabulary: [
      { id: "de-u4-l1-kostet", term: "kostet", translation: "costs", pronunciation: "KOS-tet" },
      { id: "de-u4-l1-teuer", term: "teuer", translation: "expensive", pronunciation: "TOY-er" },
      { id: "de-u4-l1-guenstig", term: "günstig", translation: "cheap / affordable", pronunciation: "GYUN-stikh" },
      { id: "de-u4-l1-kaufe", term: "ich kaufe", translation: "I buy", pronunciation: "ikh KOW-feh" },
    ],
    phrases: [
      { id: "de-u4-l1-p1", text: "Was kostet das?", translation: "How much does this cost?", pronunciation: "vas KOS-tet das" },
      { id: "de-u4-l1-p2", text: "Das ist zu teuer.", translation: "That's too expensive.", pronunciation: "das ist tsoo TOY-er" },
      { id: "de-u4-l1-p3", text: "Ich nehme es.", translation: "I'll take it.", pronunciation: "ikh NAY-meh es" },
    ],
    activities: [
      { id: "de-u4-l1-a1", type: "vocabulary", instruction: "Learn shopping words in German." },
      { id: "de-u4-l1-a2", type: "speaking", instruction: "Ask prices at a German market." },
    ],
    aiTeacherContext: "Shop at a German market. Ask Was kostet das? and react to the prices.",
  },
  {
    id: "german-unit-4-lesson-2",
    unitId: "german-unit-4",
    languageId: "german",
    title: "Colors & clothes",
    description: "Shop for clothes and ask about colors in German.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Name colors: rot, blau, grün.", "Ask Haben Sie das in…?"],
    vocabulary: [
      { id: "de-u4-l2-rot", term: "rot", translation: "red", pronunciation: "roht" },
      { id: "de-u4-l2-blau", term: "blau", translation: "blue", pronunciation: "blaow" },
      { id: "de-u4-l2-gruen", term: "grün", translation: "green", pronunciation: "gruen" },
      { id: "de-u4-l2-groesse", term: "Größe", translation: "size", pronunciation: "GRUH-seh" },
    ],
    phrases: [
      { id: "de-u4-l2-p1", text: "Haben Sie das in Blau?", translation: "Do you have it in blue?", pronunciation: "HAH-ben zee das in blaow" },
      { id: "de-u4-l2-p2", text: "Welche Größe?", translation: "Which size?", pronunciation: "VEL-kheh GRUH-seh" },
      { id: "de-u4-l2-p3", text: "Das gefällt mir.", translation: "I like this.", pronunciation: "das geh-FELT meer" },
    ],
    activities: [
      { id: "de-u4-l2-a1", type: "matching", instruction: "Match German color words to colors." },
      { id: "de-u4-l2-a2", type: "ai-conversation", instruction: "Shop for clothes in German." },
    ],
    aiTeacherContext: "Buy clothes in a German shop. Ask about colors and sizes.",
  },

  // ── German Unit 5 — Travel & Directions ─────────────────────────────────
  {
    id: "german-unit-5-lesson-1",
    unitId: "german-unit-5",
    languageId: "german",
    title: "Where is it?",
    description: "Ask and understand directions in German.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask Wo ist…?", "Understand rechts, links, geradeaus."],
    vocabulary: [
      { id: "de-u5-l1-wo", term: "wo", translation: "where", pronunciation: "vo" },
      { id: "de-u5-l1-rechts", term: "rechts", translation: "right", pronunciation: "rekhts" },
      { id: "de-u5-l1-links", term: "links", translation: "left", pronunciation: "links" },
      { id: "de-u5-l1-geradeaus", term: "geradeaus", translation: "straight ahead", pronunciation: "geh-RAH-deh-OWS" },
    ],
    phrases: [
      { id: "de-u5-l1-p1", text: "Wo ist der Bahnhof?", translation: "Where is the train station?", pronunciation: "vo ist dehr BAHN-hof" },
      { id: "de-u5-l1-p2", text: "Biegen Sie rechts ab.", translation: "Turn right.", pronunciation: "BEE-gen zee rekhts ap" },
      { id: "de-u5-l1-p3", text: "Gehen Sie geradeaus.", translation: "Go straight ahead.", pronunciation: "GAY-en zee geh-RAH-deh-OWS" },
    ],
    activities: [
      { id: "de-u5-l1-a1", type: "vocabulary", instruction: "Learn German direction words." },
      { id: "de-u5-l1-a2", type: "speaking", instruction: "Ask your teacher where the station is." },
    ],
    aiTeacherContext: "Navigate a German city by asking for directions.",
  },
  {
    id: "german-unit-5-lesson-2",
    unitId: "german-unit-5",
    languageId: "german",
    title: "At the station",
    description: "Buy train tickets and find your platform in German.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Buy a ticket with Eine Fahrkarte nach…", "Ask Welcher Bahnsteig? for the platform."],
    vocabulary: [
      { id: "de-u5-l2-fahrkarte", term: "Fahrkarte", translation: "train ticket", pronunciation: "FAHR-kar-teh" },
      { id: "de-u5-l2-bahnsteig", term: "Bahnsteig", translation: "platform", pronunciation: "BAHN-shteyg" },
      { id: "de-u5-l2-abfahrt", term: "Abfahrt", translation: "departure", pronunciation: "AP-fahrt" },
      { id: "de-u5-l2-ankunft", term: "Ankunft", translation: "arrival", pronunciation: "AN-koonft" },
    ],
    phrases: [
      { id: "de-u5-l2-p1", text: "Eine Fahrkarte nach Berlin, bitte.", translation: "One ticket to Berlin, please.", pronunciation: "EYE-neh FAHR-kar-teh nahkh behr-LEEN, BIT-teh" },
      { id: "de-u5-l2-p2", text: "Welcher Bahnsteig?", translation: "Which platform?", pronunciation: "VEL-khehr BAHN-shteyg" },
      { id: "de-u5-l2-p3", text: "Wann fährt der Zug ab?", translation: "When does the train depart?", pronunciation: "van fayhrt dehr tsoog ap" },
    ],
    activities: [
      { id: "de-u5-l2-a1", type: "listening", instruction: "Listen to platform announcements." },
      { id: "de-u5-l2-a2", type: "ai-conversation", instruction: "Buy a train ticket in German." },
    ],
    aiTeacherContext: "Buy a train ticket to Berlin and find your platform in German.",
  },

  // ── Chinese Unit 2 — Numbers & Time ─────────────────────────────────────
  {
    id: "chinese-unit-2-lesson-1",
    unitId: "chinese-unit-2",
    languageId: "chinese",
    title: "Numbers 1–10",
    description: "Count to ten in Mandarin Chinese.",
    order: 1,
    xp: 10,
    estimatedMinutes: 5,
    goals: ["Count from 一 (yī) to 十 (shí).", "Use numbers in simple phrases."],
    vocabulary: [
      { id: "zh-u2-l1-yi", term: "一", translation: "one", pronunciation: "yī" },
      { id: "zh-u2-l1-wu", term: "五", translation: "five", pronunciation: "wǔ" },
      { id: "zh-u2-l1-shi", term: "十", translation: "ten", pronunciation: "shí" },
      { id: "zh-u2-l1-ji", term: "几", translation: "how many", pronunciation: "jǐ" },
    ],
    phrases: [
      { id: "zh-u2-l1-p1", text: "一、二、三…", translation: "One, two, three…", pronunciation: "yī, èr, sān" },
      { id: "zh-u2-l1-p2", text: "你有几个？", translation: "How many do you have?", pronunciation: "nǐ yǒu jǐ gè" },
      { id: "zh-u2-l1-p3", text: "我有五个。", translation: "I have five.", pronunciation: "wǒ yǒu wǔ gè" },
    ],
    activities: [
      { id: "zh-u2-l1-a1", type: "vocabulary", instruction: "Count along with your teacher." },
      { id: "zh-u2-l1-a2", type: "speaking", instruction: "Count objects in Mandarin." },
    ],
    aiTeacherContext: "Count from one to ten in Mandarin. Your teacher counts first, then you repeat.",
  },
  {
    id: "chinese-unit-2-lesson-2",
    unitId: "chinese-unit-2",
    languageId: "chinese",
    title: "What time is it?",
    description: "Ask and tell the time in Mandarin.",
    order: 2,
    xp: 10,
    estimatedMinutes: 5,
    goals: ["Ask 几点了？", "Answer with …点。"],
    vocabulary: [
      { id: "zh-u2-l2-ji-dian", term: "几点", translation: "what time", pronunciation: "jǐ diǎn" },
      { id: "zh-u2-l2-dian", term: "点", translation: "o'clock", pronunciation: "diǎn" },
      { id: "zh-u2-l2-xianzai", term: "现在", translation: "now", pronunciation: "xiànzài" },
      { id: "zh-u2-l2-fen", term: "分", translation: "minutes", pronunciation: "fēn" },
    ],
    phrases: [
      { id: "zh-u2-l2-p1", text: "现在几点了？", translation: "What time is it now?", pronunciation: "xiànzài jǐ diǎn le" },
      { id: "zh-u2-l2-p2", text: "现在三点。", translation: "It's three o'clock.", pronunciation: "xiànzài sān diǎn" },
      { id: "zh-u2-l2-p3", text: "几点见？", translation: "What time shall we meet?", pronunciation: "jǐ diǎn jiàn" },
    ],
    activities: [
      { id: "zh-u2-l2-a1", type: "listening", instruction: "Listen and identify the time your teacher says." },
      { id: "zh-u2-l2-a2", type: "ai-conversation", instruction: "Ask your teacher what time it is." },
    ],
    aiTeacherContext: "Tell the time in Mandarin. Practice 几点了 and answer back.",
  },

  // ── Chinese Unit 3 — Food & Restaurant ──────────────────────────────────
  {
    id: "chinese-unit-3-lesson-1",
    unitId: "chinese-unit-3",
    languageId: "chinese",
    title: "I'll have this!",
    description: "Order food at a Chinese restaurant.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Order with 我要这个。", "Ask 有什么推荐？ for recommendations."],
    vocabulary: [
      { id: "zh-u3-l1-yao", term: "要", translation: "want / will have", pronunciation: "yào" },
      { id: "zh-u3-l1-zhege", term: "这个", translation: "this one", pronunciation: "zhège" },
      { id: "zh-u3-l1-haochi", term: "好吃", translation: "delicious", pronunciation: "hǎo chī" },
      { id: "zh-u3-l1-tuijian", term: "推荐", translation: "recommendation", pronunciation: "tuījiàn" },
    ],
    phrases: [
      { id: "zh-u3-l1-p1", text: "我要这个。", translation: "I'll have this.", pronunciation: "wǒ yào zhège" },
      { id: "zh-u3-l1-p2", text: "有什么推荐？", translation: "What do you recommend?", pronunciation: "yǒu shénme tuījiàn" },
      { id: "zh-u3-l1-p3", text: "太好吃了！", translation: "It's so delicious!", pronunciation: "tài hǎo chī le" },
    ],
    activities: [
      { id: "zh-u3-l1-a1", type: "vocabulary", instruction: "Learn restaurant words in Mandarin." },
      { id: "zh-u3-l1-a2", type: "speaking", instruction: "Order a meal from your teacher." },
    ],
    aiTeacherContext: "Order food at a Chinese restaurant. Ask for the chef's recommendation.",
  },
  {
    id: "chinese-unit-3-lesson-2",
    unitId: "chinese-unit-3",
    languageId: "chinese",
    title: "Paying the bill",
    description: "Ask for the check and pay in Mandarin.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask 买单。 for the bill.", "Understand 多少钱？"],
    vocabulary: [
      { id: "zh-u3-l2-maidan", term: "买单", translation: "bill / check", pronunciation: "mǎi dān" },
      { id: "zh-u3-l2-duoshao", term: "多少", translation: "how much", pronunciation: "duōshǎo" },
      { id: "zh-u3-l2-qian", term: "钱", translation: "money", pronunciation: "qián" },
      { id: "zh-u3-l2-xie", term: "谢谢", translation: "thank you", pronunciation: "xièxie" },
    ],
    phrases: [
      { id: "zh-u3-l2-p1", text: "买单。", translation: "Check, please.", pronunciation: "mǎi dān" },
      { id: "zh-u3-l2-p2", text: "多少钱？", translation: "How much is it?", pronunciation: "duōshǎo qián" },
      { id: "zh-u3-l2-p3", text: "谢谢，很好吃！", translation: "Thank you, it was delicious!", pronunciation: "xièxie, hěn hǎo chī" },
    ],
    activities: [
      { id: "zh-u3-l2-a1", type: "matching", instruction: "Match payment phrases in Mandarin." },
      { id: "zh-u3-l2-a2", type: "ai-conversation", instruction: "Ask for the bill at a Chinese restaurant." },
    ],
    aiTeacherContext: "Pay the bill at a Chinese restaurant in Mandarin.",
  },

  // ── Chinese Unit 4 — Shopping ────────────────────────────────────────────
  {
    id: "chinese-unit-4-lesson-1",
    unitId: "chinese-unit-4",
    languageId: "chinese",
    title: "How much is this?",
    description: "Ask prices and bargain in Mandarin.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask 这个多少钱？", "Say 太贵了 if it's too expensive."],
    vocabulary: [
      { id: "zh-u4-l1-gui", term: "贵", translation: "expensive", pronunciation: "guì" },
      { id: "zh-u4-l1-pian", term: "便宜", translation: "cheap", pronunciation: "piányí" },
      { id: "zh-u4-l1-mai", term: "买", translation: "to buy", pronunciation: "mǎi" },
      { id: "zh-u4-l1-pianyi", term: "打折", translation: "discount", pronunciation: "dǎ zhé" },
    ],
    phrases: [
      { id: "zh-u4-l1-p1", text: "这个多少钱？", translation: "How much is this?", pronunciation: "zhège duōshǎo qián" },
      { id: "zh-u4-l1-p2", text: "太贵了。", translation: "It's too expensive.", pronunciation: "tài guì le" },
      { id: "zh-u4-l1-p3", text: "我买了。", translation: "I'll buy it.", pronunciation: "wǒ mǎi le" },
    ],
    activities: [
      { id: "zh-u4-l1-a1", type: "vocabulary", instruction: "Learn shopping words in Mandarin." },
      { id: "zh-u4-l1-a2", type: "speaking", instruction: "Bargain at a Chinese market." },
    ],
    aiTeacherContext: "Shop at a Chinese market. Ask prices and try to bargain politely.",
  },
  {
    id: "chinese-unit-4-lesson-2",
    unitId: "chinese-unit-4",
    languageId: "chinese",
    title: "Colors & clothes",
    description: "Ask about clothing colors in Mandarin.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Name colors: 红色、蓝色、绿色。", "Ask 有没有别的颜色？"],
    vocabulary: [
      { id: "zh-u4-l2-hong", term: "红色", translation: "red", pronunciation: "hóngsè" },
      { id: "zh-u4-l2-lan", term: "蓝色", translation: "blue", pronunciation: "lánsè" },
      { id: "zh-u4-l2-lv", term: "绿色", translation: "green", pronunciation: "lǜsè" },
      { id: "zh-u4-l2-hao", term: "号", translation: "size", pronunciation: "hào" },
    ],
    phrases: [
      { id: "zh-u4-l2-p1", text: "有没有别的颜色？", translation: "Do you have other colors?", pronunciation: "yǒu méiyǒu biéde yánsè" },
      { id: "zh-u4-l2-p2", text: "有大号的吗？", translation: "Do you have a larger size?", pronunciation: "yǒu dà hào de ma" },
      { id: "zh-u4-l2-p3", text: "就这个吧。", translation: "I'll go with this one.", pronunciation: "jiù zhège ba" },
    ],
    activities: [
      { id: "zh-u4-l2-a1", type: "matching", instruction: "Match colors to their Chinese names." },
      { id: "zh-u4-l2-a2", type: "ai-conversation", instruction: "Shop for clothes in Mandarin." },
    ],
    aiTeacherContext: "Buy clothes in a Chinese shop. Ask about colors and sizes in Mandarin.",
  },

  // ── Chinese Unit 5 — Travel & Directions ────────────────────────────────
  {
    id: "chinese-unit-5-lesson-1",
    unitId: "chinese-unit-5",
    languageId: "chinese",
    title: "Where is it?",
    description: "Ask and understand directions in Mandarin.",
    order: 1,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Ask …在哪里？", "Understand 右边、左边、直走。"],
    vocabulary: [
      { id: "zh-u5-l1-nali", term: "哪里", translation: "where", pronunciation: "nǎlǐ" },
      { id: "zh-u5-l1-youbian", term: "右边", translation: "right side", pronunciation: "yòubiān" },
      { id: "zh-u5-l1-zuobian", term: "左边", translation: "left side", pronunciation: "zuǒbiān" },
      { id: "zh-u5-l1-zhizou", term: "直走", translation: "go straight", pronunciation: "zhí zǒu" },
    ],
    phrases: [
      { id: "zh-u5-l1-p1", text: "火车站在哪里？", translation: "Where is the train station?", pronunciation: "huǒchēzhàn zài nǎlǐ" },
      { id: "zh-u5-l1-p2", text: "往右边走。", translation: "Go to the right.", pronunciation: "wǎng yòubiān zǒu" },
      { id: "zh-u5-l1-p3", text: "一直走。", translation: "Go straight ahead.", pronunciation: "yīzhí zǒu" },
    ],
    activities: [
      { id: "zh-u5-l1-a1", type: "vocabulary", instruction: "Learn direction words in Mandarin." },
      { id: "zh-u5-l1-a2", type: "speaking", instruction: "Ask where the train station is." },
    ],
    aiTeacherContext: "Ask for directions to the train station in Mandarin Chinese.",
  },
  {
    id: "chinese-unit-5-lesson-2",
    unitId: "chinese-unit-5",
    languageId: "chinese",
    title: "Taking the subway",
    description: "Buy a metro card and navigate a Chinese city.",
    order: 2,
    xp: 15,
    estimatedMinutes: 6,
    goals: ["Buy a ticket with 买一张票。", "Ask 几号线？ for the metro line."],
    vocabulary: [
      { id: "zh-u5-l2-ditie", term: "地铁", translation: "subway / metro", pronunciation: "dìtiě" },
      { id: "zh-u5-l2-piao", term: "票", translation: "ticket", pronunciation: "piào" },
      { id: "zh-u5-l2-hao-xian", term: "几号线", translation: "which line", pronunciation: "jǐ hào xiàn" },
      { id: "zh-u5-l2-xia-che", term: "下车", translation: "to get off", pronunciation: "xià chē" },
    ],
    phrases: [
      { id: "zh-u5-l2-p1", text: "买一张票。", translation: "Buy one ticket.", pronunciation: "mǎi yī zhāng piào" },
      { id: "zh-u5-l2-p2", text: "坐几号线？", translation: "Which metro line?", pronunciation: "zuò jǐ hào xiàn" },
      { id: "zh-u5-l2-p3", text: "我在这里下车。", translation: "I get off here.", pronunciation: "wǒ zài zhèlǐ xià chē" },
    ],
    activities: [
      { id: "zh-u5-l2-a1", type: "listening", instruction: "Listen to subway announcements in Mandarin." },
      { id: "zh-u5-l2-a2", type: "ai-conversation", instruction: "Navigate the Beijing subway in Mandarin." },
    ],
    aiTeacherContext: "Buy a subway ticket and navigate the Beijing metro in Mandarin.",
  },
];

export const lessons: Lesson[] = lessonContent.map((lesson) => ({
  ...lesson,
  aiTeacherPrompt: buildAiTeacherPrompt({
    languageName: getLanguageById(lesson.languageId)?.name ?? lesson.languageId,
    title: lesson.title,
    goals: lesson.goals,
    vocabulary: lesson.vocabulary,
    phrases: lesson.phrases,
    context: lesson.aiTeacherContext,
  }),
}));

export function getLessonById(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id);
}

export function getLessonsByUnitId(unitId: string): Lesson[] {
  return lessons
    .filter((lesson) => lesson.unitId === unitId)
    .sort((a, b) => a.order - b.order);
}

export function getLessonsByLanguageId(languageId: string): Lesson[] {
  return lessons
    .filter((lesson) => lesson.languageId === languageId)
    .sort((a, b) => {
      const unitOrder =
        (getUnitById(a.unitId)?.order ?? 0) -
        (getUnitById(b.unitId)?.order ?? 0);

      if (unitOrder !== 0) {
        return unitOrder;
      }

      return a.order - b.order;
    });
}
