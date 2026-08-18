import { createClerkClient, verifyToken } from "@clerk/backend";
import { decodeJwt, verifyJwt } from "@clerk/backend/jwt";

export type AuthUser = {
  id: string;
  name: string;
  imageUrl?: string;
};

type JwkKey = JsonWebKey & { kid?: string };

function getBearerToken(request: Request): string | null {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return null;
  return authorization.slice("Bearer ".length);
}

async function verifySessionWithJwks(sessionToken: string) {
  const decoded = decodeJwt(sessionToken);
  const kid = decoded.header.kid;
  const issuer = decoded.payload.iss;

  if (!kid || !issuer) {
    throw new Error("Invalid Clerk session token.");
  }

  const jwksUrl = `${issuer.replace(/\/$/, "")}/.well-known/jwks.json`;
  const jwksResponse = await fetch(jwksUrl);
  if (!jwksResponse.ok) {
    throw new Error("Could not verify the Clerk session.");
  }

  const { keys } = (await jwksResponse.json()) as { keys?: JwkKey[] };
  const jwk = keys?.find((key) => key.kid === kid);
  if (!jwk) {
    throw new Error("Could not verify the Clerk session.");
  }

  return verifyJwt(sessionToken, { key: jwk });
}

export async function getAuthenticatedClerkUser(
  request: Request,
): Promise<AuthUser | null> {
  const sessionToken = getBearerToken(request);
  if (!sessionToken) return null;

  const secretKey = process.env.CLERK_SECRET_KEY;
  if (secretKey) {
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

  const payload = await verifySessionWithJwks(sessionToken);
  if (!payload.sub) return null;

  return {
    id: payload.sub,
    name: "Learner",
  };
}
