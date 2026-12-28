import { createClerkClient, verifyToken } from "@clerk/backend";

export type AuthUser = {
  id: string;
  name: string;
  imageUrl?: string;
};

function getBearerToken(request: Request): string | null {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return null;
  return authorization.slice("Bearer ".length);
}

export async function getAuthenticatedClerkUser(
  request: Request,
): Promise<AuthUser | null> {
  const sessionToken = getBearerToken(request);
  if (!sessionToken) return null;

  const secretKey = process.env.CLERK_SECRET_KEY;
  if (!secretKey) throw new Error("CLERK_SECRET_KEY is not set.");

  const payload = await verifyToken(sessionToken, { secretKey });
  const userId = payload.sub;
  if (!userId) return null;

  const clerk = createClerkClient({
    secretKey,
    publishableKey: process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY,
  });
  const user = await clerk.users.getUser(userId);

  return {
    id: user.id,
    name:
      user.fullName ||
      user.firstName ||
      user.username ||
      user.primaryEmailAddress?.emailAddress ||
      "Learner",
    imageUrl: user.imageUrl,
  };
}
