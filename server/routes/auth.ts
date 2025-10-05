import { RequestHandler } from "express";
import admin from "firebase-admin";

function initAdmin() {
  const env = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!env) {
    console.warn("FIREBASE_SERVICE_ACCOUNT not set - admin SDK will not initialize");
    return;
  }
  if (admin.apps.length) return;
  try {
    const saJson = JSON.parse(Buffer.from(env, "base64").toString("utf8"));
    // Ensure projectId is provided to the admin SDK
    const projectId = saJson.project_id || saJson.projectId;
    admin.initializeApp({
      credential: admin.credential.cert(saJson),
      projectId,
    });
    console.log("Firebase admin initialized for project:", projectId);
  } catch (err) {
    console.error("Failed to initialize Firebase admin", err);
  }
}

initAdmin();

export const handleRole: RequestHandler = async (req, res) => {
  if (!admin.apps.length) {
    return res.status(500).json({ error: "Server: Firebase admin not configured" });
  }
  try {
    const authHeader = (req.headers.authorization as string) || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : (req.body && req.body.idToken);
    if (!token) return res.status(400).json({ error: "No ID token provided" });

    const decoded = await admin.auth().verifyIdToken(token);
    const uid = decoded.uid;
    console.log(`/api/role: verified token for uid=${uid}`);

    try {
      const docRef = admin.firestore().doc(`user_roles/${uid}`);
      const snap = await docRef.get();
      if (!snap.exists) return res.status(404).json({ error: "role_not_found" });
      const role = (snap.data() as any).role;
      return res.status(200).json({ role });
    } catch (dbErr: any) {
      console.error(`/api/role firestore error for uid=${uid}`, dbErr);
      // common errors: NOT_FOUND when Firestore not enabled or permission issues
      if (dbErr && dbErr.code) {
        return res.status(502).json({ error: `firestore_error_${dbErr.code}` });
      }
      return res.status(500).json({ error: dbErr.message || "firestore_error" });
    }
  } catch (err: any) {
    console.error("/api/role auth error", err);
    if (err && err.code === "auth/id-token-expired") {
      return res.status(401).json({ error: "id_token_expired" });
    }
    return res.status(401).json({ error: err.message || "invalid_token" });
  }
};
