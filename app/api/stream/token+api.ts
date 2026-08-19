import { getAuthenticatedClerkUser } from "@/lib/clerk-server";
import { getStreamApiKey, getStreamServerClient, toStreamUserId } from "@/lib/stream-server";

export async function GET(request: Request) {
  try {
    const clerkUser = await getAuthenticatedClerkUser(request);
    if (!clerkUser) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const streamUserId = toStreamUserId(clerkUser.id);
    const userName = clerkUser.name;
    const userImage = clerkUser.imageUrl;
    const stream = getStreamServerClient();

    await stream.upsertUsers([
      {
        id: streamUserId,
        name: userName,
        image: userImage,
      },
    ]);

    const token = stream.generateUserToken({
      user_id: streamUserId,
      validity_in_seconds: 60 * 60 * 4,
    });

    return Response.json({
      apiKey: getStreamApiKey(),
      token,
      userId: streamUserId,
      userName,
      userImage,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not create a Stream token.";
    return Response.json({ error: message }, { status: 500 });
  }
}
