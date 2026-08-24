import { OnboardingClient } from "@/components/onboarding/OnboardingClient";

export const metadata = {
  title: "Political Onboarding · Client Onboarding",
  description: "Step-by-step intake for political brands.",
};

export default function Page() {
  return <OnboardingClient storageKey="brand-onboarding-political" />;
}
