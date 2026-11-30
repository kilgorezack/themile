"use client";

import { useEffect } from "react";
import { firebaseApp, startAnalytics } from "@/lib/firebase";

/**
 * Boots Firebase once on the client. Renders nothing. App Check starts right
 * away (sign-in and the profile need it); Analytics waits until the page has
 * loaded and the browser is idle, so it doesn't slow the first paint.
 */
export function FirebaseInit() {
  useEffect(() => {
    firebaseApp();
    const start = () => startAnalytics().catch((e) => console.warn("[firebase] analytics not started:", e?.message ?? e));
    const idle = () => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(start, { timeout: 4000 });
      else setTimeout(start, 2000);
    };
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
  }, []);
  return null;
}
