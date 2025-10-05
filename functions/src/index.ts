import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { onAuthUserCreate } from "firebase-functions/v2/auth";
import { defineSecret } from "firebase-functions/params";

initializeApp();

const ADMIN_EMAIL = defineSecret("ADMIN_EMAIL");

export const handleNewUser = onAuthUserCreate(
  { secrets: [ADMIN_EMAIL] },
  async (event) => {
    const user = event.data;
    const email = (user.email || "").toLowerCase();
    const isGoogle = (user.providerData || []).some(
      (p) => p?.providerId === "google.com",
    );
    if (!email) return;

    if (isGoogle) {
      const whitelist = (ADMIN_EMAIL.value() || "").toLowerCase();
      if (email === whitelist) {
        await getAuth().setCustomUserClaims(user.uid, {
          role: "national_admin",
        });
        return;
      }
      await getAuth().updateUser(user.uid, { disabled: true });
      return;
    }
    // Non-Google users should be provisioned by admins and assigned claims separately
  },
);
