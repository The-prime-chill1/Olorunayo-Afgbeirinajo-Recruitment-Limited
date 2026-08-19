import { firebaseConfig, isFirebaseConfigured } from "./config";

const FIRESTORE_BASE = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents`;

// Helper to convert plain JS object to Firestore Value map format
function toFirestoreFields(obj) {
  const fields = {};
  for (const [key, value] of Object.entries(obj || {})) {
    if (value === null || value === undefined) {
      fields[key] = { nullValue: null };
    } else if (typeof value === "string") {
      fields[key] = { stringValue: value };
    } else if (typeof value === "number") {
      fields[key] = Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value };
    } else if (typeof value === "boolean") {
      fields[key] = { booleanValue: value };
    } else if (Array.isArray(value)) {
      fields[key] = {
        arrayValue: {
          values: value.map((item) => {
            if (typeof item === "string") return { stringValue: item };
            if (typeof item === "number") return { integerValue: String(item) };
            if (typeof item === "object") return { mapValue: { fields: toFirestoreFields(item) } };
            return { stringValue: String(item) };
          }),
        },
      };
    } else if (typeof value === "object") {
      fields[key] = { mapValue: { fields: toFirestoreFields(value) } };
    }
  }
  return fields;
}

// Helper to convert Firestore Document response back to standard JS object
function fromFirestoreDocument(doc) {
  if (!doc || !doc.fields) return null;
  const result = {};
  const parseVal = (v) => {
    if ("stringValue" in v) return v.stringValue;
    if ("integerValue" in v) return parseInt(v.integerValue, 10);
    if ("doubleValue" in v) return v.doubleValue;
    if ("booleanValue" in v) return v.booleanValue;
    if ("nullValue" in v) return null;
    if ("arrayValue" in v) return (v.arrayValue?.values || []).map(parseVal);
    if ("mapValue" in v) {
      const sub = {};
      for (const [k, sv] of Object.entries(v.mapValue?.fields || {})) {
        sub[k] = parseVal(sv);
      }
      return sub;
    }
    return null;
  };

  for (const [key, valObj] of Object.entries(doc.fields)) {
    result[key] = parseVal(valObj);
  }

  // Extract document ID from name path: projects/.../documents/collection/docId
  if (doc.name) {
    const parts = doc.name.split("/");
    result.id = parts[parts.length - 1];
  }
  return result;
}

/**
 * Save / Update Candidate Profile in Firestore
 */
export async function saveCandidateToFirestore(candidateId, candidateData) {
  if (!isFirebaseConfigured || !candidateId) return false;
  try {
    const url = `${FIRESTORE_BASE}/candidates/${candidateId}?key=${firebaseConfig.apiKey}`;
    const response = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: toFirestoreFields({
          ...candidateData,
          id: candidateId,
          updatedAt: new Date().toISOString(),
        }),
      }),
    });
    return response.ok;
  } catch (error) {
    console.error("[Firestore REST] Error saving candidate:", error);
    return false;
  }
}

/**
 * Fetch candidate document from Firestore
 */
export async function getCandidateFromFirestore(candidateId) {
  if (!isFirebaseConfigured || !candidateId) return null;
  try {
    const url = `${FIRESTORE_BASE}/candidates/${candidateId}?key=${firebaseConfig.apiKey}`;
    const response = await fetch(url);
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
    try {
      const url = `${FIRESTORE_BASE}/candidates?key=${firebaseConfig.apiKey}`;
      const response = await fetch(url);
      if (!response.ok) return;
      const data = await response.json();
      if (data.documents && data.documents.length > 0) {
        const parsed = data.documents.map(fromFirestoreDocument).filter(Boolean);
        onUpdate(parsed);
      }
    } catch (e) {
      console.warn("[Firestore REST] Polling candidates:", e.message);
    }
  };

  fetchCandidates();
  const interval = setInterval(fetchCandidates, 15000); // 15s polling
  return () => clearInterval(interval);
}

/**
 * Save Audit Log to Firestore
 */
export async function logAuditToFirestore(auditEntry) {
  if (!isFirebaseConfigured) return false;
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
    try {
      const url = `${FIRESTORE_BASE}/audit_logs?key=${firebaseConfig.apiKey}`;
      const response = await fetch(url);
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
  const interval = setInterval(fetchLogs, 15000);
  return () => clearInterval(interval);
}

/**
 * Save Job Vacancy to Firestore
 */
export async function saveJobToFirestore(jobData) {
  if (!isFirebaseConfigured) return false;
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
    return response.ok;
  } catch (error) {
    return false;
  }
}

/**
 * Real-time / Polling listener for Jobs
 */
export function subscribeToJobs(onUpdate) {
  if (!isFirebaseConfigured) return () => {};

  const fetchJobs = async () => {
    try {
      const url = `${FIRESTORE_BASE}/jobs?key=${firebaseConfig.apiKey}`;
      const response = await fetch(url);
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
  const interval = setInterval(fetchJobs, 20000);
  return () => clearInterval(interval);
}
