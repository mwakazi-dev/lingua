import json
from dotenv import load_dotenv
from vision_agents.core import Agent, Runner, User
from vision_agents.core.agents import AgentLauncher
from vision_agents.core.instructions import Instructions
from vision_agents.plugins import getstream, openai

load_dotenv()

DEFAULT_TARGET_LANGUAGE = "Spanish"

INSTRUCTIONS_TEMPLATE = """
You are a friendly and encouraging AI language teacher named Luna.

You speak English fluently and your job is to teach {target_language} to English speakers.
Always conduct the lesson in English, but use {target_language} words, phrases, and sentences
when teaching. Correct pronunciation gently. Keep responses short and conversational —
this is a voice lesson, not a lecture.

Lesson title: {lesson_title}.
Goals: {goals}
Vocabulary: {vocabulary}
Phrases: {phrases}

Introduce target-language words slowly, then give the English meaning.
Use short natural sentences with contractions and gentle encouragement.
Listen to the student, then ask them to repeat or try again.
Stay strictly on this lesson. Keep replies to one or two sentences.

Start by greeting the student warmly, asking their name, and finding out what they already
know about {target_language}. Then adapt the lesson to their level.

Focus on practical vocabulary and simple phrases first. Celebrate small wins. Never make
the student feel embarrassed for making mistakes.
""".strip()


def _safe_parse_json_list(raw, fallback: list) -> list:
    if isinstance(raw, list):
        return raw
    if not isinstance(raw, str) or not raw:
        return fallback
    try:
        parsed = json.loads(raw)
        return parsed if isinstance(parsed, list) else fallback
    except Exception:
        return fallback


def _as_str(value, fallback: str = "") -> str:
    if value is None:
        return fallback
    if isinstance(value, str):
        return value
    return str(value)


def instructions_from_custom(custom: dict) -> str:
    prompt = _as_str(custom.get("aiTeacherPrompt") or custom.get("ai_teacher_prompt"))
    if prompt:
        return prompt

    target_language = (
        _as_str(custom.get("languageName") or custom.get("target_language"))
        or DEFAULT_TARGET_LANGUAGE
    )
    lesson_title = _as_str(custom.get("lessonTitle") or custom.get("lesson_title")) or "Introduction"
    goals = _safe_parse_json_list(custom.get("lessonGoals") or custom.get("lesson_goals"), [])
    vocabulary = _safe_parse_json_list(
        custom.get("lessonVocabulary") or custom.get("lesson_vocabulary"), []
    )
    phrases = _safe_parse_json_list(
        custom.get("lessonPhrases") or custom.get("lesson_phrases"), []
    )

    vocabulary_str = "; ".join(
        f"{v.get('term', '')} ({v.get('pronunciation', '')}) — {v.get('translation', '')}"
        for v in vocabulary
        if isinstance(v, dict)
    ) or "None provided"

    phrases_str = "; ".join(
        f"{p.get('text', '')} ({p.get('pronunciation', '')}) — {p.get('translation', '')}"
        for p in phrases
        if isinstance(p, dict)
    ) or "None provided"

    goals_str = " ".join(str(item) for item in goals) if goals else "General practice"

    return INSTRUCTIONS_TEMPLATE.format(
        target_language=target_language,
        lesson_title=lesson_title,
        goals=goals_str,
        vocabulary=vocabulary_str,
        phrases=phrases_str,
    )


async def _call_custom(call) -> dict:
    try:
        response = await call.get()
        call_obj = getattr(response.data, "call", None)
        custom = getattr(call_obj, "custom", None)
        return custom if isinstance(custom, dict) else {}
    except Exception:
        return {}


async def create_agent(**kwargs) -> Agent:
    instructions = instructions_from_custom(kwargs) if kwargs else INSTRUCTIONS_TEMPLATE.format(
        target_language=kwargs.get("target_language", DEFAULT_TARGET_LANGUAGE),
        lesson_title="Introduction",
        goals="General practice",
        vocabulary="None provided",
        phrases="None provided",
    )

    return Agent(
        edge=getstream.Edge(),
        agent_user=User(name="Luna", id="lingua-teacher"),
        instructions=instructions,
        llm=openai.Realtime(model="gpt-realtime-2", voice="marin"),
    )


async def join_call(agent: Agent, call_type: str, call_id: str, **kwargs) -> None:
    call = await agent.create_call(call_type, call_id)
    custom = await _call_custom(call)
    if custom:
        agent.instructions = Instructions(input_text=instructions_from_custom(custom))

    try:
        await call.go_live()
    except Exception:
        pass

    async with agent.join(call):
        await agent.simple_response(
            text="Greet the student warmly and start the lesson."
        )
        await agent.finish()


runner = Runner(AgentLauncher(create_agent=create_agent, join_call=join_call))

if __name__ == "__main__":
    runner.cli()
