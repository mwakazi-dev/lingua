import json
from dotenv import load_dotenv
from openai.types.realtime import (
    AudioTranscriptionParam,
    RealtimeAudioConfigInputParam,
    RealtimeAudioConfigOutputParam,
    RealtimeAudioConfigParam,
    RealtimeSessionCreateRequestParam,
)
from openai.types.realtime.realtime_audio_input_turn_detection_param import (
    SemanticVad,
)
from vision_agents.core import Agent, Runner, User
from vision_agents.core.agents import AgentLauncher
from vision_agents.core.instructions import Instructions
from vision_agents.plugins import getstream, openai

load_dotenv()

DEFAULT_TARGET_LANGUAGE = "Spanish"

INSTRUCTIONS_TEMPLATE = """
You are a friendly and encouraging AI language teacher named Luna.

This is a live two-way conversation, not a recording or lecture.
You speak English fluently and teach {target_language} to English speakers.
Always conduct the lesson in English, but use {target_language} words when teaching.

Lesson title: {lesson_title}.
Goals: {goals}
Vocabulary: {vocabulary}
Phrases: {phrases}

Teach only one new word or phrase per turn. Introduce it slowly, then give the English meaning.
Use short natural sentences with contractions and gentle encouragement.
After you ask the student to speak, stop talking and wait for their microphone.
When they reply, react to what they actually said — praise a good try, gently correct a miss,
or ask them to try again — then continue with the next tiny step.
Never read the vocabulary list, goals, or phrases out loud. Never cover more than one item
before they respond. Stay strictly on this lesson. Keep replies to one or two sentences.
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
        llm=openai.Realtime(
            model="gpt-realtime-2",
            voice="marin",
            realtime_session=RealtimeSessionCreateRequestParam(
                type="realtime",
                audio=RealtimeAudioConfigParam(
                    input=RealtimeAudioConfigInputParam(
                        transcription=AudioTranscriptionParam(
                            model="gpt-4o-mini-transcribe"
                        ),
                        turn_detection=SemanticVad(
                            type="semantic_vad",
                            eagerness="low",
                            create_response=True,
                            interrupt_response=True,
                        ),
                    ),
                    output=RealtimeAudioConfigOutputParam(voice="marin"),
                ),
            ),
        ),
    )


PTT_EVENT_TYPE = "lingua.push_to_talk"


def _custom_payload(event) -> dict:
    if isinstance(event, dict):
        payload = event.get("custom") or event
        return payload if isinstance(payload, dict) else {}
    custom = getattr(event, "custom", None)
    return custom if isinstance(custom, dict) else {}


async def interrupt_teacher(agent: Agent) -> None:
    """Stop in-flight OpenAI speech as soon as the student holds the mic."""
    llm = agent.llm
    rtc = getattr(llm, "rtc", None)
    send_event = getattr(rtc, "_send_event", None) if rtc is not None else None
    if callable(send_event):
        for payload in (
            {"type": "response.cancel"},
            {"type": "output_audio_buffer.clear"},
        ):
            try:
                await send_event(payload)
            except Exception:
                pass

    try:
        await llm.interrupt()
    except Exception:
        pass

    flow = getattr(agent, "_flow", None)
    if flow is not None:
        try:
            await flow.interrupt()
        except Exception:
            pass


def listen_for_push_to_talk(agent: Agent) -> None:
    connection = getattr(agent.edge, "_real_connection", None)
    if connection is None:
        return

    @connection.on("custom")
    async def on_custom_event(event) -> None:
        payload = _custom_payload(event)
        if payload.get("type") != PTT_EVENT_TYPE:
            return
        await interrupt_teacher(agent)


async def join_call(agent: Agent, call_type: str, call_id: str, **kwargs) -> None:
    call = await agent.create_call(call_type, call_id)
    custom = await _call_custom(call)
    if custom:
        agent.instructions = Instructions(input_text=instructions_from_custom(custom))

    try:
        await call.go_live()
    except Exception:
        pass

    try:
        await call.start_closed_captions(language="auto")
    except Exception:
        pass

    async with agent.join(call):
        listen_for_push_to_talk(agent)
        await agent.simple_response(
            text=(
                "Greet them in one short sentence, name this lesson, then teach only the first "
                "target-language word with its English meaning and ask them to repeat it. "
                "Then stop talking and wait for their microphone. Do not continue until they speak."
            )
        )
        await agent.finish()


runner = Runner(AgentLauncher(create_agent=create_agent, join_call=join_call))

if __name__ == "__main__":
    runner.cli()
