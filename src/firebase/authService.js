import { firebaseConfig, isFirebaseConfigured, auth } from "./config";

const FIREBASE_AUTH_BASE = "https://identitytoolkit.googleapis.com/v1";

/**
 * Register Candidate with Firebase Auth
 */
export async function registerCandidateWithFirebase(email, password, fullName, phone = "") {
  if (!isFirebaseConfigured) {
    const localUser = {
      uid: "cand-" + Date.now(),
      email,
      displayName: fullName,
      phone,
    };
    auth.currentUser = localUser;
    return { success: true, user: localUser, mode: "local" };
  }

  try {
    const response = await fetch(`${FIREBASE_AUTH_BASE}/accounts:signUp?key=${firebaseConfig.apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        returnSecureToken: true,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error?.message || "Firebase registration failed");
    }

    // Update display name via Firebase Auth update endpoint
    try {
      await fetch(`${FIREBASE_AUTH_BASE}/accounts:update?key=${firebaseConfig.apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idToken: data.idToken,
          displayName: fullName,
          returnSecureToken: true,
        }),
      });
    } catch (e) {
      console.warn("[Firebase Auth] DisplayName update notice:", e);
    }

    const user = {
      uid: data.localId,
      email: data.email,
      displayName: fullName,
      idToken: data.idToken,
      refreshToken: data.refreshToken,
    };
    auth.currentUser = user;

    return { success: true, user, mode: "firebase" };
  } catch (error) {
    console.error("[Firebase Auth] Sign up error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Sign In User with Firebase Auth
 */
export async function loginWithFirebase(email, password) {
  if (!isFirebaseConfigured) {
    const localUser = {
      uid: "cand-" + Date.now(),
      email,
    };
    auth.currentUser = localUser;
    return { success: true, user: localUser, mode: "local" };
  }

  try {
    const response = await fetch(`${FIREBASE_AUTH_BASE}/accounts:signInWithPassword?key=${firebaseConfig.apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
        returnSecureToken: true,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error?.message || "Firebase login failed");
    }

    const user = {
      uid: data.localId,
      email: data.email,
      displayName: data.displayName || "",
      idToken: data.idToken,
      refreshToken: data.refreshToken,
    };
    auth.currentUser = user;

    return { success: true, user, mode: "firebase" };
  } catch (error) {
    console.error("[Firebase Auth] Login error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Sign Out
 */
export async function logoutFromFirebase() {
  auth.currentUser = null;
  return { success: true };
}

/**
 * Send Password Reset Email
 */
export async function resetPasswordWithFirebase(email) {
  if (!isFirebaseConfigured) {
    return { success: true, message: "Password reset instructions sent (local mode)" };
  }

  try {
    const response = await fetch(`${FIREBASE_AUTH_BASE}/accounts:sendOobCode?key=${firebaseConfig.apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        requestType: "PASSWORD_RESET",
        email,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error?.message || "Failed to send password reset email");
    }

    return { success: true, message: "Password reset link sent to your email" };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * Auth state listener
 */
export function subscribeToAuthState(callback) {
  callback(auth.currentUser);
  return () => {};
}
