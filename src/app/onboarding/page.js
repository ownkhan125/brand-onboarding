import { OnboardingClient } from "@/components/onboarding/OnboardingClient";

export const metadata = {
  title: "Brand Onboarding · Nanolix Digital",
  description: "Nanolix Digital step-by-step brand onboarding intake.",
};

export default function Page() {
  return <OnboardingClient storageKey="nanolix-brand-onboarding" />;
}
