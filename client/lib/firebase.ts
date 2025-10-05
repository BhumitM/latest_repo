import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, type Auth } from "firebase/auth";
import {
  getFirestore,
  initializeFirestore,
  type Firestore,
} from "firebase/firestore";

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as
    | string
    | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as
    | string
    | undefined,
};

function hasAllKeys(obj: Record<string, unknown>) {
  return ["apiKey", "authDomain", "projectId", "appId"].every(
    (k) => typeof obj[k] === "string" && (obj[k] as string).length > 0,
  );
}

export const isFirebaseEnabled = hasAllKeys(config);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let googleProvider: GoogleAuthProvider | null = null;
let db: Firestore | null = null;

if (isFirebaseEnabled) {
  app = getApps().length
    ? getApps()[0]!
    : initializeApp(config as Required<typeof config>);
  auth = getAuth(app);
  googleProvider = new GoogleAuthProvider();
  try {
    // Use initializeFirestore with fallbacks to avoid ReadableStream / IFrame
    // streaming issues in some environments (iframe, proxy, or cloud workers)
    // experimentalForceLongPolling and useFetchStreams are known workarounds.
    // If initializeFirestore is not desired, fall back to getFirestore.
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    db = initializeFirestore(app, {
      experimentalForceLongPolling: true,
      useFetchStreams: false,
    }) as Firestore;
  } catch (err) {
    console.warn("initializeFirestore failed, falling back to getFirestore", err);
    db = getFirestore(app);
  }
}

export { app, auth, googleProvider, db };
