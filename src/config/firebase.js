import { initializeApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getStorage, connectStorageEmulator } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDM4OYn-AHhdYkULuLU9QWZ69SOJSxba2E",
  authDomain: "digityzewebsite.firebaseapp.com",
  projectId: "digityzewebsite",
  storageBucket: "digityzewebsite.firebasestorage.app",
  messagingSenderId: "900672023783",
  appId: "1:900672023783:web:f6878f2b8ba4fe12118642"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

// Local testing: `npm run dev:emulators` points the app at the Firebase Emulator Suite
// (started with `npm run emulators`) instead of the live project. Off by default.
if (import.meta.env.VITE_USE_FIREBASE_EMULATORS === "true") {
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectStorageEmulator(storage, "127.0.0.1", 9199);
  console.info("[firebase] Using local emulators");
}
