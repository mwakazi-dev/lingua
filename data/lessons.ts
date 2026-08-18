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
    `You are a warm, energetic ${input.languageName} teacher.`,
    `Always speak English, and teach only ${input.languageName} in this lesson.`,
    `Lesson title: ${input.title}.`,
    `Goals: ${input.goals.join(" ")}`,
    `Vocabulary: ${vocabularyList}.`,
    `Phrases: ${phraseList}.`,
    `Introduce target-language words slowly, then give the English meaning.`,
    `Use short natural sentences with contractions and gentle encouragement.`,
    `Listen to the student, then ask them to repeat or try again.`,
    `Stay strictly on this lesson. Keep replies to one or two sentences.`,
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
];

export const lessons: Lesson[] = lessonContent.map((lesson) => ({
  ...lesson,
  aiTeacherPrompt: buildAiTeacherPrompt({
    languageName: getLanguageById(lesson.languageId)?.name ?? lesson.languageId,
    title: lesson.title,
    goals: lesson.goals,
    vocabulary: lesson.vocabulary,
    phrases: lesson.phrases,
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
