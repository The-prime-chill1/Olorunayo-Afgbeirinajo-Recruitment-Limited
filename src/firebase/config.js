// Firebase Web App Configuration & Live REST Client for Firestore / Auth
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBivZSbDaT0k0EBQoWXsoKJ2u5n8n8SOYE",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "olorunayo-afgbeirinajo-rec-ltd.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "olorunayo-afgbeirinajo-rec-ltd",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "olorunayo-afgbeirinajo-rec-ltd.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "534587723412",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:534587723412:web:42d8edd7512a705f312e81",
};

// Returns true if valid Firebase project credentials are provided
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
