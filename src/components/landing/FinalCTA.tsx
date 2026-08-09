import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Flame, MoonStar } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden px-5 py-20">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-[120px]" aria-hidden="true" />

      <Reveal className="relative mx-auto max-w-2xl text-center">
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-secondary-foreground">
          <MoonStar className="h-3.5 w-3.5 text-violet-accent" />
          Most students start at 11 PM
        </span>
        <h2 id="cta-heading" className="text-gradient mt-6 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Your Day 1 Starts Tonight.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          Sixty days from now you'll either have 60 reasons to be hired — or 60 excuses. Pick tonight.
        </p>
        <motion.div whileTap={{ scale: 0.96 }} className="mt-8 inline-block w-full sm:w-auto">
          <Link
            to="/dashboard"
            className="btn-glow flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-primary-glow px-10 py-4 text-base font-bold text-white transition-transform hover:scale-[1.03] sm:w-auto"
          >
            <Flame className="h-5 w-5" fill="currentColor" />
            Join Challenge
          </Link>
        </motion.div>
        <p className="mt-4 text-xs text-muted-foreground">Free for students · No card · 2-minute setup</p>
      </Reveal>
    </section>
  );
}