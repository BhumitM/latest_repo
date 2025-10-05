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
    admin.initializeApp({ credential: admin.credential.cert(saJson) });
    console.log("Firebase admin initialized");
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
    const snap = await admin.firestore().doc(`user_roles/${uid}`).get();
    if (!snap.exists) return res.status(404).json({ error: "role_not_found" });
    const role = (snap.data() as any).role;
    return res.status(200).json({ role });
  } catch (err: any) {
    console.error("/api/role error", err);
    return res.status(500).json({ error: err.message || "internal" });
  }
};
