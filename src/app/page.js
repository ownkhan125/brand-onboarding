import Link from "next/link";

export const metadata = {
  title: "Client Onboarding",
  description: "Pick your category to begin the onboarding.",
};

const CATEGORIES = [
  {
    href: "/political",
    title: "Political",
    desc: "Candidates, parties, PACs, and political nonprofits.",
  },
  {
    href: "/tech",
    title: "Tech",
    desc: "SaaS, consumer apps, AI products, dev tools, and platforms.",
  },
  {
    href: "/food",
    title: "Food",
    desc: "Restaurants, cafés, bakeries, catering, and food products.",
  },
  {
    href: "/fashion",
    title: "Fashion",
    desc: "Labels, designers, collections, accessories, and footwear.",
  },
  {
    href: "/other",
    title: "Other",
    desc: "Anything that doesn't fit neatly into the categories above.",
  },
];

export default function Page() {
  return (
    <main className="container-page py-16 md:py-24">
      <div className="max-w-2xl">
        <span className="eyebrow">Client Onboarding</span>
        <h1 className="mt-5 text-4xl md:text-6xl font-medium text-foreground tracking-tight">
          Which best describes <span className="text-brand">your brand?</span>
        </h1>
        <p className="mt-4 text-base md:text-lg text-body max-w-xl">
          Pick a category to begin. Every path is a full step-by-step intake — you can save
          progress and come back later.
        </p>
      </div>

      <div className="mt-10 md:mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group relative rounded-[14px] border border-border bg-card p-6 md:p-7 transition-all duration-200 hover:border-white/25 hover:bg-[rgba(30,30,30,0.7)] focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl md:text-2xl font-medium text-foreground">
                  {c.title}
                </h2>
                <p className="mt-2 text-sm text-body leading-relaxed">
                  {c.desc}
                </p>
              </div>
              <span
                aria-hidden
                className="mt-1 grid place-items-center h-8 w-8 shrink-0 rounded-full border border-border text-muted group-hover:text-brand group-hover:border-brand transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current fill-none" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
