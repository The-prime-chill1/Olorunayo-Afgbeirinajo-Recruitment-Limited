import { firebaseConfig, isFirebaseConfigured } from "./config";

const FIRESTORE_BASE = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents`;

// Rate limit / 429 backoff mechanism to protect Firestore quota
let rateLimitCooldownUntil = 0;
let rateLimitWarningLogged = false;

export function isFirestoreRateLimited() {
  return Date.now() < rateLimitCooldownUntil;
}

export function handleFirestoreRateLimit(endpoint = "Firestore") {
  // Set cooldown for 5 minutes when a 429 is encountered
  rateLimitCooldownUntil = Date.now() + 5 * 60 * 1000;
  if (!rateLimitWarningLogged) {
    console.warn(
      `[Firestore REST] Rate Limit / Quota (429) encountered for ${endpoint}. Pausing Firestore polling for 5 minutes to prevent network spam and allow quota reset. Local app data and storage will continue seamlessly.`
    );
    rateLimitWarningLogged = true;
    setTimeout(() => {
      rateLimitWarningLogged = false;
    }, 5 * 60 * 1000);
  }
}

// Robust recursive converter to Firestore REST value format
export function toFirestoreValue(value) {
  if (value === null || value === undefined) {
    return { nullValue: null };
  }
  if (typeof value === "boolean") {
    return { booleanValue: value };
  }
  if (typeof value === "number") {
    return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value };
  }
  if (typeof value === "string") {
    return { stringValue: value };
  }
  if (Array.isArray(value)) {
    return {
      arrayValue: {
        values: value.map(toFirestoreValue),
      },
    };
  }
  if (typeof value === "object") {
    const fields = {};
    for (const [k, v] of Object.entries(value)) {
      if (v !== undefined) {
        fields[k] = toFirestoreValue(v);
      }
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(value) };
}

// Convert whole object to Firestore Document fields map
export function toFirestoreFields(obj) {
  const fields = {};
  for (const [key, value] of Object.entries(obj || {})) {
    if (value !== undefined) {
      fields[key] = toFirestoreValue(value);
    }
  }
  return fields;
}

// Helper to convert Firestore Document response back to standard JS object
function fromFirestoreValue(valObj) {
  if (!valObj || typeof valObj !== "object") return null;
  if ("stringValue" in valObj) return valObj.stringValue;
  if ("integerValue" in valObj) return parseInt(valObj.integerValue, 10);
  if ("doubleValue" in valObj) return valObj.doubleValue;
  if ("booleanValue" in valObj) return valObj.booleanValue;
  if ("nullValue" in valObj) return null;
  if ("arrayValue" in valObj) {
    return (valObj.arrayValue?.values || []).map(fromFirestoreValue);
  }
  if ("mapValue" in valObj) {
    const sub = {};
    for (const [k, sv] of Object.entries(valObj.mapValue?.fields || {})) {
      sub[k] = fromFirestoreValue(sv);
    }
    return sub;
  }
  return null;
}

export function fromFirestoreDocument(doc) {
  if (!doc || !doc.fields) return null;
  const result = {};
  for (const [key, valObj] of Object.entries(doc.fields)) {
    result[key] = fromFirestoreValue(valObj);
  }
  if (doc.name) {
    const parts = doc.name.split("/");
    result.id = parts[parts.length - 1];
  }
  return result;
}

/**
 * Save / Update Candidate Profile in Firestore
 */
export async function saveCandidateToFirestore(candidateId, candidateData, idToken = null) {
  if (!isFirebaseConfigured || !candidateId) {
    console.warn("[Firestore REST] Firebase not configured or invalid candidateId");
    return { success: false, reason: "not_configured" };
  }
  if (isFirestoreRateLimited()) {
    return { success: false, reason: "rate_limited" };
  }

  try {
    const headers = { "Content-Type": "application/json" };
    if (idToken) {
      headers["Authorization"] = `Bearer ${idToken}`;
    }

    const payload = {
      fields: toFirestoreFields({
        ...candidateData,
        id: candidateId,
        updatedAt: new Date().toISOString(),
      }),
    };

    // First attempt PATCH to candidate document
    const patchUrl = `${FIRESTORE_BASE}/candidates/${candidateId}?key=${firebaseConfig.apiKey}`;
    const response = await fetch(patchUrl, {
      method: "PATCH",
      headers,
      body: JSON.stringify(payload),
    });

    if (response.status === 429) {
      handleFirestoreRateLimit("candidates");
      return { success: false, error: "rate_limited_429" };
    }

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      console.warn("[Firestore REST] PATCH attempt result:", response.status, errData);

      // Fallback: POST to collection endpoint with explicit documentId
      const postUrl = `${FIRESTORE_BASE}/candidates?documentId=${candidateId}&key=${firebaseConfig.apiKey}`;
      const postRes = await fetch(postUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      if (postRes.status === 429) {
        handleFirestoreRateLimit("candidates");
        return { success: false, error: "rate_limited_429" };
      }

      if (!postRes.ok) {
        const postErr = await postRes.json().catch(() => ({}));
        console.error("[Firestore REST] Critical: Both PATCH and POST failed:", postRes.status, postErr);
        return { success: false, error: postErr.error?.message || errData.error?.message || `HTTP ${postRes.status}` };
      }
    }

    console.log("[Firestore REST] Successfully stored candidate in Firestore collection 'candidates':", candidateId);
    return { success: true };
  } catch (error) {
    console.error("[Firestore REST] Network error saving candidate:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Fetch candidate document from Firestore
 */
export async function getCandidateFromFirestore(candidateId) {
  if (!isFirebaseConfigured || !candidateId || isFirestoreRateLimited()) return null;
  try {
    const url = `${FIRESTORE_BASE}/candidates/${candidateId}?key=${firebaseConfig.apiKey}`;
    const response = await fetch(url);
    if (response.status === 429) {
      handleFirestoreRateLimit("candidates");
      return null;
    }
    if (!response.ok) return null;
    const doc = await response.json();
    return fromFirestoreDocument(doc);
  } catch (error) {
    console.error("[Firestore REST] Error fetching candidate:", error);
    return null;
  }
}

/**
 * Real-time / Polling listener for Candidates
 */
export function subscribeToAllCandidates(onUpdate) {
  if (!isFirebaseConfigured) return () => {};

  const fetchCandidates = async () => {
    if (isFirestoreRateLimited()) return;
    try {
      const url = `${FIRESTORE_BASE}/candidates?key=${firebaseConfig.apiKey}`;
      const response = await fetch(url);
      if (response.status === 429) {
        handleFirestoreRateLimit("candidates");
        return;
      }
      if (!response.ok) return;
      const data = await response.json();
      if (data.documents && data.documents.length > 0) {
        const parsed = data.documents.map(fromFirestoreDocument).filter(Boolean);
        onUpdate(parsed);
      } else {
        onUpdate([]);
      }
    } catch (e) {
      console.warn("[Firestore REST] Polling candidates:", e.message);
    }
  };

  fetchCandidates();
  const interval = setInterval(fetchCandidates, 60000); // 60s quota-friendly polling
  return () => clearInterval(interval);
}

/**
 * Delete all candidate records from Firestore
 */
export async function clearAllCandidatesFromFirestore() {
  if (!isFirebaseConfigured || isFirestoreRateLimited()) return false;
  try {
    const url = `${FIRESTORE_BASE}/candidates?key=${firebaseConfig.apiKey}`;
    const response = await fetch(url);
    if (!response.ok) return false;
    const data = await response.json();
    if (data.documents && data.documents.length > 0) {
      await Promise.all(
        data.documents.map(async (doc) => {
          const parts = doc.name.split("/");
          const docId = parts[parts.length - 1];
          const delUrl = `${FIRESTORE_BASE}/candidates/${docId}?key=${firebaseConfig.apiKey}`;
          await fetch(delUrl, { method: "DELETE" }).catch(() => {});
        })
      );
    }
    console.log("[Firestore REST] All candidate documents purged from Firestore.");
    return true;
  } catch (error) {
    console.error("[Firestore REST] Error clearing candidates:", error);
    return false;
  }
}

/**
 * Delete all employer records from Firestore
 */
export async function clearAllEmployersFromFirestore() {
  if (!isFirebaseConfigured || isFirestoreRateLimited()) return false;
  try {
    const url = `${FIRESTORE_BASE}/employers?key=${firebaseConfig.apiKey}`;
    const response = await fetch(url);
    if (!response.ok) return false;
    const data = await response.json();
    if (data.documents && data.documents.length > 0) {
      await Promise.all(
        data.documents.map(async (doc) => {
          const parts = doc.name.split("/");
          const docId = parts[parts.length - 1];
          const delUrl = `${FIRESTORE_BASE}/employers/${docId}?key=${firebaseConfig.apiKey}`;
          await fetch(delUrl, { method: "DELETE" }).catch(() => {});
        })
      );
    }
    console.log("[Firestore REST] All employer documents purged from Firestore.");
    return true;
  } catch (error) {
    console.error("[Firestore REST] Error clearing employers:", error);
    return false;
  }
}

/**
 * Save Audit Log to Firestore
 */
export async function logAuditToFirestore(auditEntry) {
  if (!isFirebaseConfigured || isFirestoreRateLimited()) return false;
  try {
    const url = `${FIRESTORE_BASE}/audit_logs?key=${firebaseConfig.apiKey}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: toFirestoreFields({
          ...auditEntry,
          timestamp: auditEntry.timestamp || new Date().toISOString(),
        }),
      }),
    });
    if (response.status === 429) {
      handleFirestoreRateLimit("audit_logs");
      return false;
    }
    return response.ok;
  } catch (error) {
    console.error("[Firestore REST] Error saving audit log:", error);
    return false;
  }
}

/**
 * Real-time / Polling listener for Audit Logs
 */
export function subscribeToAuditLogs(onUpdate) {
  if (!isFirebaseConfigured) return () => {};

  const fetchLogs = async () => {
    if (isFirestoreRateLimited()) return;
    try {
      const url = `${FIRESTORE_BASE}/audit_logs?key=${firebaseConfig.apiKey}`;
      const response = await fetch(url);
      if (response.status === 429) {
        handleFirestoreRateLimit("audit_logs");
        return;
      }
      if (!response.ok) return;
      const data = await response.json();
      if (data.documents && data.documents.length > 0) {
        const parsed = data.documents.map(fromFirestoreDocument).filter(Boolean);
        onUpdate(parsed);
      }
    } catch (e) {
      console.warn("[Firestore REST] Polling audit logs:", e.message);
    }
  };

  fetchLogs();
  const interval = setInterval(fetchLogs, 60000); // 60s quota-friendly polling
  return () => clearInterval(interval);
}

/**
 * Save Job Vacancy to Firestore
 */
export async function saveJobToFirestore(jobData) {
  if (!isFirebaseConfigured || isFirestoreRateLimited()) return false;
  try {
    const jobId = jobData.id || "job-" + Date.now();
    const url = `${FIRESTORE_BASE}/jobs/${jobId}?key=${firebaseConfig.apiKey}`;
    const response = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: toFirestoreFields(jobData),
      }),
    });
    if (response.status === 429) {
      handleFirestoreRateLimit("jobs");
      return false;
    }
    return response.ok;
  } catch (error) {
    return false;
  }
}

/**
 * Save Employer Profile to Firestore
 */
export async function saveEmployerToFirestore(employerId, employerData) {
  if (!isFirebaseConfigured || !employerId || isFirestoreRateLimited()) return false;
  try {
    const url = `${FIRESTORE_BASE}/employers/${employerId}?key=${firebaseConfig.apiKey}`;
    const payload = {
      fields: toFirestoreFields({
        ...employerData,
        id: employerId,
        updatedAt: new Date().toISOString(),
      }),
    };
    const response = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.status === 429) {
      handleFirestoreRateLimit("employers");
      return false;
    }

    if (!response.ok) {
      const postUrl = `${FIRESTORE_BASE}/employers?documentId=${employerId}&key=${firebaseConfig.apiKey}`;
      const postRes = await fetch(postUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (postRes.status === 429) {
        handleFirestoreRateLimit("employers");
        return false;
      }
    }

    console.log("[Firestore REST] Stored employer in Firestore collection 'employers':", employerId);
    return true;
  } catch (error) {
    console.error("[Firestore REST] Error saving employer:", error);
    return false;
  }
}

/**
 * Save Live Chat Message to Firestore collection 'live_chats'
 */
export async function saveLiveChatMessageToFirestore(msgData) {
  if (!isFirebaseConfigured || !msgData || isFirestoreRateLimited()) return false;
  try {
    const msgId = msgData.id || "msg-" + Date.now();
    const url = `${FIRESTORE_BASE}/live_chats/${msgId}?key=${firebaseConfig.apiKey}`;
    const payload = {
      fields: toFirestoreFields({
        ...msgData,
        id: msgId,
        timestamp: msgData.timestamp || new Date().toISOString(),
      }),
    };
    const response = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.status === 429) {
      handleFirestoreRateLimit("live_chats");
      return false;
    }

    if (!response.ok) {
      const postUrl = `${FIRESTORE_BASE}/live_chats?documentId=${msgId}&key=${firebaseConfig.apiKey}`;
      const postRes = await fetch(postUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (postRes.status === 429) {
        handleFirestoreRateLimit("live_chats");
        return false;
      }
    }
    return true;
  } catch (error) {
    console.error("[Firestore REST] Error saving live chat message:", error);
    return false;
  }
}

/**
 * Real-time / Polling listener for Live Chat Messages
 */
export function subscribeToLiveChatMessages(onUpdate) {
  if (!isFirebaseConfigured) return () => {};

  const fetchChats = async () => {
    if (isFirestoreRateLimited()) return;
    try {
      const url = `${FIRESTORE_BASE}/live_chats?key=${firebaseConfig.apiKey}`;
      const response = await fetch(url);
      if (response.status === 429) {
        handleFirestoreRateLimit("live_chats");
        return;
      }
      if (!response.ok) return;
      const data = await response.json();
      if (data.documents && data.documents.length > 0) {
        const parsed = data.documents.map(fromFirestoreDocument).filter(Boolean);
        // Sort chronologically
        parsed.sort((a, b) => new Date(a.timestamp || 0) - new Date(b.timestamp || 0));
        onUpdate(parsed);
      } else {
        onUpdate([]);
      }
    } catch (e) {
      console.warn("[Firestore REST] Polling live chats:", e.message);
    }
  };

  fetchChats();
  const interval = setInterval(fetchChats, 15000); // 15-second polling
  return () => clearInterval(interval);
}

/**
 * Delete all live chat messages from Firestore
 */
export async function clearAllLiveChatsFromFirestore() {
  if (!isFirebaseConfigured || isFirestoreRateLimited()) return false;
  try {
    const url = `${FIRESTORE_BASE}/live_chats?key=${firebaseConfig.apiKey}`;
    const response = await fetch(url);
    if (!response.ok) return false;
    const data = await response.json();
    if (data.documents && data.documents.length > 0) {
      await Promise.all(
        data.documents.map(async (doc) => {
          const parts = doc.name.split("/");
          const docId = parts[parts.length - 1];
          const delUrl = `${FIRESTORE_BASE}/live_chats/${docId}?key=${firebaseConfig.apiKey}`;
          await fetch(delUrl, { method: "DELETE" }).catch(() => {});
        })
      );
    }
    console.log("[Firestore REST] All live chat messages purged from Firestore.");
    return true;
  } catch (error) {
    console.error("[Firestore REST] Error clearing live chats:", error);
    return false;
  }
}

/**
 * Real-time / Polling listener for Jobs
 */
export function subscribeToJobs(onUpdate) {
  if (!isFirebaseConfigured) return () => {};

  const fetchJobs = async () => {
    if (isFirestoreRateLimited()) return;
    try {
      const url = `${FIRESTORE_BASE}/jobs?key=${firebaseConfig.apiKey}`;
      const response = await fetch(url);
      if (response.status === 429) {
        handleFirestoreRateLimit("jobs");
        return;
      }
      if (!response.ok) return;
      const data = await response.json();
      if (data.documents && data.documents.length > 0) {
        const parsed = data.documents.map(fromFirestoreDocument).filter(Boolean);
        onUpdate(parsed);
      }
    } catch (e) {
      console.warn("[Firestore REST] Polling jobs:", e.message);
    }
  };

  fetchJobs();
  const interval = setInterval(fetchJobs, 60000);
  return () => clearInterval(interval);
}
