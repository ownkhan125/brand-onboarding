"use client";

import { OnboardingClient } from "./OnboardingClient";
import { STEPS, SECTIONS, SUMMARY } from "@/lib/onboarding/other";

export function OtherOnboarding() {
  return (
    <OnboardingClient
      steps={STEPS}
      sections={SECTIONS}
      summary={SUMMARY}
      storageKey="brand-onboarding-other"
    />
  );
}
