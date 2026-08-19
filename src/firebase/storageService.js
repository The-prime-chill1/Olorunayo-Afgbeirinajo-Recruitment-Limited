import { firebaseConfig, isFirebaseConfigured } from "./config";

/**
 * Upload Receipt Image / Document (File object, Blob, or base64 DataURL) to Firebase Storage
 * Endpoint: https://firebasestorage.googleapis.com/v0/b/{bucket}/o?name={path}
 */
export async function uploadReceiptToStorage(candidateId, fileOrDataUrl, originalFileName = "receipt.pdf") {
  if (!isFirebaseConfigured || !firebaseConfig.storageBucket) {
    if (typeof fileOrDataUrl === "string") {
      return { success: true, url: fileOrDataUrl, isLocal: true };
    }
    return { success: true, url: URL.createObjectURL(fileOrDataUrl), isLocal: true };
  }

  try {
    const timestamp = Date.now();
    const cleanFileName = encodeURIComponent(`${timestamp}_${originalFileName.replace(/[^a-zA-Z0-9._-]/g, "_")}`);
    const storagePath = `receipts%2F${candidateId}%2F${cleanFileName}`;
    const uploadUrl = `https://firebasestorage.googleapis.com/v0/b/${firebaseConfig.storageBucket}/o?name=${storagePath}`;

    let bodyData;
    let contentType = "application/octet-stream";

    if (typeof fileOrDataUrl === "string" && fileOrDataUrl.startsWith("data:")) {
      const matches = fileOrDataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (matches && matches.length === 3) {
        contentType = matches[1];
        const byteCharacters = atob(matches[2]);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        bodyData = new Uint8Array(byteNumbers);
      } else {
        bodyData = fileOrDataUrl;
      }
    } else {
      bodyData = fileOrDataUrl;
      if (fileOrDataUrl.type) contentType = fileOrDataUrl.type;
    }

    const response = await fetch(uploadUrl, {
      method: "POST",
      headers: {
        "Content-Type": contentType,
      },
      body: bodyData,
    });

    if (!response.ok) {
      throw new Error(`Firebase Storage upload failed (${response.status})`);
    }

    const data = await response.json();
    const downloadUrl = `https://firebasestorage.googleapis.com/v0/b/${firebaseConfig.storageBucket}/o/${storagePath}?alt=media&token=${data.downloadTokens || ""}`;

    return {
      success: true,
      url: downloadUrl,
      storagePath,
      isLocal: false,
    };
  } catch (error) {
    console.error("[Firebase Storage REST] Error:", error);
    if (typeof fileOrDataUrl === "string") {
      return { success: true, url: fileOrDataUrl, error: error.message, isLocal: true };
    }
    return { success: false, error: error.message };
  }
}

/**
 * Upload Resume / Document to Firebase Storage
 */
export async function uploadDocumentToStorage(candidateId, fileOrDataUrl, category = "resume", fileName = "document.pdf") {
  if (!isFirebaseConfigured || !firebaseConfig.storageBucket) {
    if (typeof fileOrDataUrl === "string") {
      return { success: true, url: fileOrDataUrl, isLocal: true };
    }
    return { success: true, url: URL.createObjectURL(fileOrDataUrl), isLocal: true };
  }

  try {
    const timestamp = Date.now();
    const cleanFileName = encodeURIComponent(`${timestamp}_${fileName.replace(/[^a-zA-Z0-9._-]/g, "_")}`);
    const storagePath = `documents%2F${candidateId}%2F${category}%2F${cleanFileName}`;
    const uploadUrl = `https://firebasestorage.googleapis.com/v0/b/${firebaseConfig.storageBucket}/o?name=${storagePath}`;

    let bodyData = fileOrDataUrl;
    let contentType = "application/pdf";
    if (fileOrDataUrl.type) contentType = fileOrDataUrl.type;

    const response = await fetch(uploadUrl, {
      method: "POST",
      headers: { "Content-Type": contentType },
      body: bodyData,
    });

    if (!response.ok) {
      throw new Error(`Document upload failed (${response.status})`);
    }

    const data = await response.json();
    const downloadUrl = `https://firebasestorage.googleapis.com/v0/b/${firebaseConfig.storageBucket}/o/${storagePath}?alt=media&token=${data.downloadTokens || ""}`;

    return { success: true, url: downloadUrl, storagePath, isLocal: false };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
