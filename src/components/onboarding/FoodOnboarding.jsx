"use client";

import { OnboardingClient } from "./OnboardingClient";
import { STEPS, SECTIONS, SUMMARY } from "@/lib/onboarding/food";

export function FoodOnboarding() {
  return (
    <OnboardingClient
      steps={STEPS}
      sections={SECTIONS}
      summary={SUMMARY}
      storageKey="brand-onboarding-food"
    />
  );
}
