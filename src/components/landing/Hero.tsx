import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { Flame, Github, Sparkles } from "lucide-react";
import { PhoneMockup } from "@/components/PhoneMockup";

function GlowArc() {
  return (
    <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-[560px] w-[130%] max-w-none sm:-top-40" aria-hidden="true">
      <svg viewBox="0 0 1200 600" className="animate-arc h-full w-full" fill="none">
        <defs>
          <linearGradient id="arc-line" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#5B21B6" stopOpacity="0" />
            <stop offset="0.25" stopColor="#7C3AED" />
            <stop offset="0.55" stopColor="#A855F7" />
            <stop offset="0.8" stopColor="#C084FC" />
            <stop offset="1" stopColor="#A855F7" stopOpacity="0" />
          </linearGradient>
          <filter id="arc-blur" x="-20%" y="-60%" width="140%" height="220%">
            <feGaussianBlur stdDeviation="26" />
          </filter>
        </defs>
        {/* soft glow bed */}
        <ellipse cx="600" cy="640" rx="560" ry="430" stroke="url(#arc-line)" strokeWidth="34" filter="url(#arc-blur)" opacity="0.55" />
        {/* crisp line */}
        <ellipse cx="600" cy="640" rx="560" ry="430" stroke="url(#arc-line)" strokeWidth="2.5" />
      </svg>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative overflow-hidden pb-16 pt-24 sm:pt-28" aria-labelledby="hero-heading">
      {/* ambient nebula */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-primary/25 blur-[130px]" aria-hidden="true" />
      <GlowArc />

      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <motion.div {...rise(0)}>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-secondary-foreground">
            <Sparkles className="h-3.5 w-3.5 text-violet-accent" />
            60-Day Student Consistency Challenge
          </span>
        </motion.div>

        <motion.h1
          id="hero-heading"
          {...rise(0.1)}
          className="text-gradient mt-6 font-display text-[2.6rem] font-bold leading-[1.08] tracking-tight sm:text-6xl"
        >
          Build Every Day.
          <br />
          Get Hired Faster.
        </motion.h1>

        <motion.p {...rise(0.2)} className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
          Join a 60-day coding challenge where consistency becomes projects, visibility, and opportunities.
        </motion.p>

        <motion.div {...rise(0.3)} className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <motion.div whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
            <Link
              to="/dashboard"
              className="btn-glow flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-glow px-7 text-sm font-semibold text-white transition-transform hover:scale-[1.02] sm:w-auto"
            >
              <Flame className="h-4 w-4" fill="currentColor" />
              Start Challenge
            </Link>
          </motion.div>
          <motion.div whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
            <a
              href="#tracks"
              className="glass flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-7 text-sm font-semibold text-foreground transition-colors hover:border-violet-accent/60 sm:w-auto"
            >
              Explore Tracks
            </a>
          </motion.div>
        </motion.div>

        <motion.div {...rise(0.4)} className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Github className="h-3.5 w-3.5" />
          Proof by GitHub commits & LinkedIn posts — free forever
        </motion.div>
      </div>

      {/* dashboard preview */}
      <motion.div
        {...(reduce
          ? {}
          : {
              initial: { opacity: 0, y: 60 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] as const },
            })}
        className="relative mt-14 px-5"
      >
        <div className="animate-float-slow">
          <PhoneMockup />
        </div>
      </motion.div>
    </section>
  );
}