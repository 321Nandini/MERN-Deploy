import admin from "firebase-admin";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let serviceAccount = null;

// 1) Prefer explicit env var (recommended for deployments)
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  try {
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

    // Ensure private_key newlines are correctly formatted when stored in env
    if (
      serviceAccount.private_key &&
      typeof serviceAccount.private_key === "string" &&
      serviceAccount.private_key.includes("\\n")
    ) {
      serviceAccount.private_key = serviceAccount.private_key.replace(
        /\\n/g,
        "\n",
      );
    }
  } catch (err) {
    console.error("Invalid FIREBASE_SERVICE_ACCOUNT JSON:", err.message);
  }
}

// 2) Fallback to local file (useful for local dev)
if (!serviceAccount) {
  const serviceAccountPath = path.join(
    __dirname,
    "firebaseServiceAccount.json",
  );
  if (fs.existsSync(serviceAccountPath)) {
    try {
      serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, "utf8"));
    } catch (err) {
      console.error("Failed to read firebaseServiceAccount.json:", err.message);
    }
  } else {
    // If GOOGLE_APPLICATION_CREDENTIALS is set, the SDK can load default credentials
    if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      console.warn(
        "No Firebase service account found. Set FIREBASE_SERVICE_ACCOUNT env or provide firebaseServiceAccount.json",
      );
    }
  }
}

if (!admin.apps.length) {
  if (serviceAccount) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } else {
    // Let the SDK pick up default credentials (e.g., via GOOGLE_APPLICATION_CREDENTIALS)
    admin.initializeApp();
  }
}

export default admin;
