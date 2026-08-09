import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame } from "lucide-react";
import { Hero } from "@/components/landing/Hero";
import { TrustBar } from "@/components/landing/TrustBar";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Tracks } from "@/components/landing/Tracks";
import { Testimonials } from "@/components/landing/Testimonials";
import { ConsistencySection } from "@/components/landing/ConsistencySection";
import { FinalCTA } from "@/components/landing/FinalCTA";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "ABTalks Challenge — Build Every Day. Get Hired Faster." },
      {
        name: "description",
        content:
          "Join 10,000+ Indian college students in a 60-day coding challenge. Build projects daily, grow your GitHub streak, post on LinkedIn, and turn consistency into job offers.",
      },
      { property: "og:title", content: "ABTalks Challenge — Build Every Day. Get Hired Faster." },
      {
        property: "og:description",
        content:
          "A 60-day coding challenge where consistency becomes projects, visibility, and opportunities. GitHub proof. LinkedIn proof. Real momentum.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ABTalks Challenge — Build Every Day. Get Hired Faster." },
      {
        name: "twitter:description",
        content: "A 60-day coding challenge for students. Daily projects, GitHub streaks, LinkedIn visibility.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Course",
          name: "ABTalks 60-Day Coding Challenge",
          description:
            "A 60-day consistency challenge for Indian college students: build a project every day, prove it with GitHub commits and LinkedIn posts, and grow a recruiter-ready profile.",
          provider: {
            "@type": "Organization",
            name: "ABTalks",
          },
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR", category: "Free" },
        }),
      },
    ],
  }),
});

function LandingNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <nav
        aria-label="Main"
        className="glass-strong mx-auto flex max-w-3xl items-center justify-between rounded-2xl px-4 py-2.5 card-shadow"
      >
        <Link to="/" className="flex items-center gap-2" aria-label="ABTalks Challenge home">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-violet-accent btn-glow">
            <Flame className="h-4.5 w-4.5 text-white" fill="currentColor" />
          </span>
          <span className="font-display text-[15px] font-bold tracking-tight text-foreground">
            ABTalks<span className="text-violet-accent"> Challenge</span>
          </span>
        </Link>
        <Link
          to="/dashboard"
          className="btn-glow min-h-10 rounded-xl bg-gradient-to-r from-primary to-primary-glow px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
        >
          Get Started
        </Link>
      </nav>
    </header>
  );
}

function LandingFooter() {
  return (
    <footer className="border-t border-border/60 px-5 py-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
        <span className="flex items-center gap-2 font-display text-sm font-bold text-foreground">
          <Flame className="h-4 w-4 text-violet-accent" fill="currentColor" />
          ABTalks Challenge
        </span>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Built for the student who codes at midnight.
          <br />
          Consistency is the only shortcut.
        </p>
        <p className="text-[11px] text-muted-foreground/70">© 2026 ABTalks. Made with 🔥 in India.</p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-dvh bg-background">
      <LandingNav />
      <main>
        <Hero />
        <TrustBar />
        <HowItWorks />
        <Tracks />
        <Testimonials />
        <ConsistencySection />
        <FinalCTA />
      </main>
      <LandingFooter />
    </div>
  );
}
