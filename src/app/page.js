import Link from "next/link";

export const metadata = {
  title: "Nanolix Digital · Brand Onboarding",
  description:
    "Nanolix Digital brand onboarding — tell us about your brand and we'll ship it fast.",
};

export default function Page() {
  return (
    <main className="container-page py-16 md:py-24">
      <div className="max-w-2xl">
        <span className="eyebrow">Nanolix Digital · Brand Onboarding</span>
        <h1 className="mt-5 text-4xl md:text-6xl font-medium text-foreground tracking-tight">
          Let's build a brand <span className="text-brand">that ships fast.</span>
        </h1>
        <p className="mt-4 text-base md:text-lg text-body max-w-xl">
          A short, step-by-step brief to scope your brand. Answer at your own pace —
          progress saves automatically and you can come back later.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/onboarding"
            className="btn btn-primary py-3 px-6 text-sm"
          >
            Start onboarding
            <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current fill-none" strokeWidth="2" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <span className="text-xs text-muted">
            Takes 5–8 minutes · 12 steps
          </span>
        </div>
      </div>

      <div className="mt-14 md:mt-20 grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "Brand Identity",
            desc: "Logo systems, colour palettes, typography, and guidelines.",
          },
          {
            title: "Websites & UI/UX",
            desc: "Marketing sites, product UI, and e-commerce that convert.",
          },
          {
            title: "Ships Fast",
            desc: "Weeks, not months. Clear scope, tight iterations, real launches.",
          },
        ].map((c) => (
          <div
            key={c.title}
            className="rounded-[14px] border border-border bg-card p-6"
          >
            <h2 className="text-lg font-medium text-foreground">{c.title}</h2>
            <p className="mt-2 text-sm text-body leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
