import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useAuth, useUser } from "@clerk/expo";
import {
  StreamVideo,
  StreamVideoClient,
  type DeepPartial,
  type Theme,
  type TokenProvider,
  type User,
} from "@stream-io/video-react-native-sdk";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { fetchStreamSession, type StreamSession } from "@/lib/stream";

type StreamContextValue = {
  client: StreamVideoClient | undefined;
  error: string | null;
  user: StreamSession | null;
};

const LinguaStreamContext = createContext<StreamContextValue>({
  client: undefined,
  error: null,
  user: null,
});

export function useLinguaStream() {
  return useContext(LinguaStreamContext);
}

export function VideoWithInsets({
  children,
  client,
}: {
  children: ReactNode;
  client: StreamVideoClient;
}) {
  const { top, right, bottom, left } = useSafeAreaInsets();
  const theme = useMemo<DeepPartial<Theme>>(
    () => ({
      variants: { insets: { top, right, bottom, left } },
    }),
    [top, right, bottom, left],
  );

  return (
    <StreamVideo client={client} style={theme}>
      {children}
    </StreamVideo>
  );
}

export function StreamVideoProvider({ children }: { children: ReactNode }) {
  const { isLoaded, isSignedIn, getToken, userId } = useAuth();
  const { user: clerkUser } = useUser();
  const getTokenRef = useRef(getToken);
  getTokenRef.current = getToken;
  const displayName =
    clerkUser?.fullName || clerkUser?.firstName || clerkUser?.username;
  const displayImage = clerkUser?.imageUrl;

  const [client, setClient] = useState<StreamVideoClient>();
  const [session, setSession] = useState<StreamSession | null>(null);
  const [error, setError] = useState<string | null>(null);
  const clientRef = useRef<StreamVideoClient | undefined>(undefined);

  useEffect(() => {
    if (!isLoaded) return;

    if (!isSignedIn || !userId) {
      const existing = clientRef.current;
      clientRef.current = undefined;
      setClient(undefined);
      setSession(null);
      setError(null);
      existing?.disconnectUser().catch((disconnectError) => {
        console.error(disconnectError);
      });
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const nextSession = await fetchStreamSession(() => getTokenRef.current());
        if (cancelled) return;

        const streamUser: User = {
          id: nextSession.userId,
          name: nextSession.userName,
          image: nextSession.userImage,
        };
        const tokenProvider: TokenProvider = async () => {
          const fresh = await fetchStreamSession(() => getTokenRef.current());
          return fresh.token;
        };

        const nextClient = StreamVideoClient.getOrCreateInstance({
          apiKey: nextSession.apiKey,
          user: streamUser,
          token: nextSession.token,
          tokenProvider,
        });
        clientRef.current = nextClient;
        setClient(nextClient);
        setSession(nextSession);
        setError(null);
      } catch (err) {
        if (cancelled) return;
        setError(
          err instanceof Error ? err.message : "Could not connect to Stream.",
        );
        setClient(undefined);
        setSession(null);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, userId]);

  const user = useMemo(() => {
    if (!session) return null;
    return {
      ...session,
      userName: displayName || session.userName,
      userImage: displayImage || session.userImage,
    };
  }, [displayImage, displayName, session]);

  const value = useMemo(
    () => ({ client, error, user }),
    [client, error, user],
  );

  return (
    <LinguaStreamContext.Provider value={value}>
      {children}
    </LinguaStreamContext.Provider>
  );
}
