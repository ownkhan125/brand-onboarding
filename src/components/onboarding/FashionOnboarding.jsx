"use client";

import { OnboardingClient } from "./OnboardingClient";
import { STEPS, SECTIONS, SUMMARY } from "@/lib/onboarding/fashion";

export function FashionOnboarding() {
  return (
    <OnboardingClient
      steps={STEPS}
      sections={SECTIONS}
      summary={SUMMARY}
      storageKey="brand-onboarding-fashion"
    />
  );
}
