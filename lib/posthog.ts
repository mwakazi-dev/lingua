import PostHog from "posthog-react-native";

const projectToken = process.env.EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const host = process.env.EXPO_PUBLIC_POSTHOG_HOST?.trim();

function isUsableProjectToken(token: string | undefined): boolean {
  if (!token) return false;
  if (/your_project_token|phc_your/i.test(token)) return false;
  // Project tokens look like phc_... Personal API keys (phx_...) are not valid here.
  if (token.startsWith("phx_")) return false;
  return token.startsWith("phc_");
}

const canInit = isUsableProjectToken(projectToken) && !!host && !/your-posthog-host/i.test(host);

if (__DEV__ && projectToken && !isUsableProjectToken(projectToken)) {
  console.warn(
    "[PostHog] EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN must be a project token (phc_...), not a personal API key (phx_...). Analytics disabled until fixed.",
  );
}

export const posthog = canInit
  ? new PostHog(projectToken!, {
      host,
      captureAppLifecycleEvents: true,
    })
  : undefined;
