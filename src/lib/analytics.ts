import posthog from "posthog-js";

// Public PostHog project key (phc_...) and region host. Set them as Vercel environment variables;
// without a key analytics stay off (local dev, tests, participant packages).
const key = import.meta.env.VITE_POSTHOG_KEY as string | undefined;
const host =
  (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || "https://eu.i.posthog.com";

export function initAnalytics() {
  if (!key || typeof window === "undefined") return;
  posthog.init(key, {
    api_host: host,
    defaults: "2026-08-30",
    autocapture: true,
    capture_pageview: "history_change",
    person_profiles: "identified_only",
    // Elements marked with .ph-no-capture (free-text fields, CVs, recruiter notes) are skipped by
    // autocapture and blocked in session recordings; all inputs are masked as well.
    session_recording: { maskAllInputs: true, blockClass: "ph-no-capture" },
  });
}
