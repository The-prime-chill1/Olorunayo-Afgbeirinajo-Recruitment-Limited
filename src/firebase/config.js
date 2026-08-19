// Firebase Client Configuration
// Reads environment variables from .env or Vite import.meta.env

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "",
};

// Returns true if valid Firebase project credentials are provided in .env
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  !firebaseConfig.apiKey.includes("YOUR_") &&
  firebaseConfig.apiKey.length > 10
);

export const auth = {
  currentUser: null,
  config: firebaseConfig,
};

export const db = {
  projectId: firebaseConfig.projectId,
};

export const storage = {
  bucket: firebaseConfig.storageBucket,
};

export const app = {
  name: "[DEFAULT]",
  options: firebaseConfig,
};
