import Constants from "expo-constants";
import { NativeModules, Platform } from "react-native";

function stripTrailingSlash(value: string): string {
  return value.replace(/\/$/, "");
}

function hostFromValue(value?: string | null): string | null {
  if (!value) return null;

  const normalized = value
    .replace(/^exps?:\/\//, "http://")
    .replace(/^exp\+[^:]+:\/\//, "http://");

  if (normalized.startsWith("file:")) return null;

  const withProtocol = /^[a-zA-Z]+:\/\//.test(normalized)
    ? normalized
    : `http://${normalized}`;

  try {
    const url = new URL(withProtocol);
    if (!url.hostname) return null;
    return url.port ? `${url.hostname}:${url.port}` : url.hostname;
  } catch {
    const host = normalized.replace(/^[a-zA-Z]+:\/\//, "").split("/")[0];
    return host || null;
  }
}

function hostFromScriptURL(): string | null {
  const scriptURL = NativeModules.SourceCode?.scriptURL as string | undefined;
  return hostFromValue(scriptURL);
}

function getDevHost(): string | null {
  const expoGoHost = (
    Constants.expoGoConfig as { debuggerHost?: string } | null
  )?.debuggerHost;

  return (
    hostFromScriptURL() ??
    hostFromValue(Constants.expoConfig?.hostUri) ??
    hostFromValue(Constants.platform?.hostUri) ??
    hostFromValue(expoGoHost) ??
    hostFromValue(Constants.experienceUrl) ??
    hostFromValue(Constants.linkingUri)
  );
}

export function getApiBaseUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  if (Platform.OS === "web" && typeof window !== "undefined") {
    return stripTrailingSlash(window.location.origin);
  }

  const host = getDevHost();
  if (host) {
    return `http://${host}`;
  }

  if (__DEV__ && Platform.OS === "ios") {
    return "http://127.0.0.1:8081";
  }

  if (__DEV__ && Platform.OS === "android") {
    return "http://10.0.2.2:8081";
  }

  throw new Error(
    "Unable to resolve the API URL. Set EXPO_PUBLIC_API_URL in your env file.",
  );
}

export async function fetchAuthed(
  path: string,
  getToken: () => Promise<string | null>,
  init?: RequestInit,
): Promise<Response> {
  const token = await getToken();
  if (!token) {
    throw new Error("You need to be signed in to start a lesson call.");
  }

  const headers = new Headers(init?.headers);
  headers.set("Authorization", `Bearer ${token}`);
  if (!headers.has("Content-Type") && init?.body) {
    headers.set("Content-Type", "application/json");
  }

  return fetch(`${getApiBaseUrl()}${path}`, {
    ...init,
    headers,
  });
}
