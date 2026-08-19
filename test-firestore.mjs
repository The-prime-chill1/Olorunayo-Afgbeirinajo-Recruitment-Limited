// Quick test: write a document to Firestore REST API and read it back
const API_KEY = "AIzaSyBivZSbDaT0k0EBQoWXsoKJ2u5n8n8SOYE";
const PROJECT_ID = "olorunayo-afgbeirinajo-rec-ltd";
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

async function testFirestore() {
  console.log("=== FIRESTORE REST API TEST ===\n");

  // 1. Try to READ the candidates collection
  console.log("1) Reading 'candidates' collection...");
  try {
    const readRes = await fetch(`${BASE}/candidates?key=${API_KEY}&pageSize=3`);
    const readData = await readRes.json();
    console.log("   Status:", readRes.status);
    if (readRes.ok) {
      const count = readData.documents ? readData.documents.length : 0;
      console.log(`   Found ${count} candidate document(s) in Firestore.`);
    } else {
      console.log("   ERROR reading:", JSON.stringify(readData.error || readData, null, 2));
    }
  } catch (e) {
    console.log("   Network error:", e.message);
  }

  // 2. Try to WRITE a test candidate document
  console.log("\n2) Writing test document to 'candidates/test-doc-001'...");
  try {
    const testPayload = {
      fields: {
        fullName: { stringValue: "Test Candidate" },
        email: { stringValue: "test@example.com" },
        registeredAt: { stringValue: new Date().toISOString() },
        testField: { booleanValue: true },
      },
    };

    const writeRes = await fetch(`${BASE}/candidates/test-doc-001?key=${API_KEY}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(testPayload),
    });
    const writeData = await writeRes.json();
    console.log("   Status:", writeRes.status);

    if (writeRes.ok) {
      console.log("   SUCCESS! Document written to Firestore.");
      console.log("   Document name:", writeData.name);
    } else {
      console.log("   FAILED to write. Error:", JSON.stringify(writeData.error || writeData, null, 2));
      console.log("\n   >>> If you see PERMISSION_DENIED, you need to update Firestore Security Rules. <<<");
      console.log("   >>> Go to Firebase Console > Firestore > Rules, and set:               <<<");
      console.log("   >>> allow read, write: if true;                                         <<<");
    }
  } catch (e) {
    console.log("   Network error:", e.message);
  }

  console.log("\n=== TEST COMPLETE ===");
}

testFirestore();
