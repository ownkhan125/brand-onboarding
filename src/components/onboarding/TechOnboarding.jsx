"use client";

import { OnboardingClient } from "./OnboardingClient";
import { STEPS, SECTIONS, SUMMARY } from "@/lib/onboarding/tech";

export function TechOnboarding() {
  return (
    <OnboardingClient
      steps={STEPS}
      sections={SECTIONS}
      summary={SUMMARY}
      storageKey="brand-onboarding-tech"
    />
  );
}
