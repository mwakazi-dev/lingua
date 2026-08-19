import { getLanguageById } from "@/data/languages";
import { getLessonById } from "@/data/lessons";
import { getAuthenticatedClerkUser } from "@/lib/clerk-server";
import {
  STREAM_AGENT_USER_ID,
  STREAM_CALL_TYPE,
  buildLessonCallId,
  getStreamServerClient,
  toStreamUserId,
} from "@/lib/stream-server";
import type { LanguageId } from "@/types/learning";

type CreateCallBody = {
  lessonId?: unknown;
  languageId?: unknown;
};

export async function POST(request: Request) {
  try {
    const clerkUser = await getAuthenticatedClerkUser(request);
    if (!clerkUser) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as CreateCallBody;
    const lessonId = typeof body.lessonId === "string" ? body.lessonId : "";
    const languageId = typeof body.languageId === "string" ? body.languageId : "";

    if (!lessonId || !languageId) {
      return Response.json(
        { error: "lessonId and languageId are required." },
        { status: 400 },
      );
    }

    const lesson = getLessonById(lessonId);
    if (!lesson) {
      return Response.json({ error: "Lesson not found." }, { status: 404 });
    }

    if (lesson.languageId !== languageId) {
      return Response.json(
        { error: "Selected language does not match this lesson." },
        { status: 400 },
      );
    }

    const language = getLanguageById(languageId as LanguageId);
    if (!language) {
      return Response.json({ error: "Language not found." }, { status: 404 });
    }

    const streamUserId = toStreamUserId(clerkUser.id);
    const userName = clerkUser.name;
    const stream = getStreamServerClient();
    const callId = buildLessonCallId(streamUserId, lesson.id);

    await stream.upsertUsers([
      {
        id: streamUserId,
        name: userName,
        image: clerkUser.imageUrl,
      },
      {
        id: STREAM_AGENT_USER_ID,
        name: "Luna",
      },
    ]);

    const call = stream.video.call(STREAM_CALL_TYPE, callId);
    await call.getOrCreate({
      video: false,
      data: {
        created_by_id: streamUserId,
        members: [
          { user_id: streamUserId, role: "admin" },
          { user_id: STREAM_AGENT_USER_ID, role: "admin" },
        ],
        custom: {
          lessonId: lesson.id,
          languageId: language.id,
          languageName: language.name,
          lessonTitle: lesson.title,
          lessonGoals: JSON.stringify(lesson.goals),
          lessonVocabulary: JSON.stringify(
            lesson.vocabulary.map((v) => ({
              term: v.term,
              translation: v.translation,
              pronunciation: v.pronunciation,
            })),
          ),
          lessonPhrases: JSON.stringify(
            lesson.phrases.map((p) => ({
              text: p.text,
              translation: p.translation,
              pronunciation: p.pronunciation,
            })),
          ),
          aiTeacherPrompt: lesson.aiTeacherPrompt,
          clerkUserId: clerkUser.id,
          userName,
        },
        settings_override: {
          audio: {
            default_device: "speaker",
            mic_default_on: false,
            speaker_default_on: true,
          },
          video: {
            enabled: false,
            camera_default_on: false,
            target_resolution: {
              width: 240,
              height: 240,
            },
          },
          transcription: {
            mode: "available",
            closed_caption_mode: "auto-on",
            language: "auto",
          },
        },
      },
    });

    try {
      await call.startClosedCaptions({ language: "auto" });
    } catch (captionError) {
      console.error("Failed to start closed captions:", captionError);
    }

    return Response.json({
      callId,
      callType: STREAM_CALL_TYPE,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not create the lesson call.";
    return Response.json({ error: message }, { status: 500 });
  }
}
