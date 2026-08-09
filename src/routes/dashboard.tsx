import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Crown,
  Flame,
  GitCommitHorizontal,
  Hammer,
  Linkedin,
  Medal,
  Mountain,
  Signal,
  Sparkles,
  Timer,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { ChallengeHeatmap } from "@/components/ContributionGraph";
import { InitialAvatar } from "@/components/InitialAvatar";
import { MomentumRing } from "@/components/MomentumRing";
import { StreakFlame } from "@/components/StreakFlame";
import {
  badges,
  completionPct,
  computeMomentum,
  getChallenge,
  leaderboard,
  student,
  CHALLENGE_TOTAL_DAYS,
} from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  head: () => ({
    meta: [
      { title: "Dashboard — ABTalks Challenge" },
      {
        name: "description",
        content:
          "Your ABTalks command center: current streak, 60-day progress, today's coding challenge, contribution heatmap, Momentum Score, achievements and leaderboard.",
      },
      { property: "og:title", content: "Dashboard — ABTalks Challenge" },
      {
        property: "og:description",
        content: "Track your 60-day coding streak, Momentum Score and daily challenges.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/dashboard" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/dashboard" }],
  }),
});

const badgeIcons: Record<string, LucideIcon> = {
  GitCommitHorizontal,
  Flame,
  Hammer,
  Linkedin,
  Mountain,
  Trophy,
};

function DashboardSkeleton() {
  return (
    <div className="space-y-4 px-5 pt-20" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="skeleton-shimmer h-4 w-24 rounded-md" />
          <div className="skeleton-shimmer h-6 w-40 rounded-md" />
        </div>
        <div className="skeleton-shimmer h-11 w-11 rounded-full" />
      </div>
      <div className="skeleton-shimmer h-32 rounded-3xl" />
      <div className="skeleton-shimmer h-20 rounded-3xl" />
      <div className="skeleton-shimmer h-40 rounded-3xl" />
      <div className="skeleton-shimmer h-56 rounded-3xl" />
    </div>
  );
}

function SectionCard({
  title,
  action,
  children,
  className,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("glass card-shadow rounded-3xl p-5", className)}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-[15px] font-semibold text-foreground">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Dashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(t);
  }, []);

  const momentum = computeMomentum();
  const todayChallenge = getChallenge(student.today);
  const missed = student.missedDays[0];

  return (
    <div className="min-h-dvh bg-background pb-28">
      <main className="mx-auto max-w-md sm:max-w-2xl">
        {loading ? (
          <DashboardSkeleton />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 px-5 pt-8"
          >
            {/* Header */}
            <header className="flex items-center justify-between">
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Day {student.today} of {CHALLENGE_TOTAL_DAYS}</p>
                <h1 className="truncate font-display text-2xl font-bold tracking-tight text-foreground">
                  Good Evening, {student.name} 👋
                </h1>
              </div>
              <InitialAvatar name={student.fullName} size="md" />
            </header>

            {/* Streak card */}
            <section
              aria-label="Streak"
              className="glass card-shadow relative overflow-hidden rounded-3xl p-5"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-warning/15 blur-3xl" />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Current Streak
                  </p>
                  <p className="mt-1 font-display text-5xl font-bold leading-none text-foreground">
                    {student.currentStreak}
                    <span className="ml-1.5 text-base font-medium text-muted-foreground">days</span>
                  </p>
                  <p className="mt-2.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Medal className="h-3.5 w-3.5 text-violet-accent" />
                    Longest: {student.longestStreak} days
                  </p>
                </div>
                <StreakFlame size={64} />
              </div>
              {missed !== undefined && (
                <Link
                  to="/day/$dayId"
                  params={{ dayId: String(missed) }}
                  className="mt-4 flex items-center justify-between rounded-xl bg-warning/10 px-3.5 py-2.5 text-xs font-medium text-warning ring-1 ring-warning/25 transition-colors hover:bg-warning/15"
                >
                  <span>You missed Day {missed} — take the recovery challenge</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
              )}
            </section>

            {/* Progress */}
            <SectionCard
              title={`${student.daysCompleted} / ${CHALLENGE_TOTAL_DAYS} Days Completed`}
              action={<span className="font-display text-sm font-bold text-violet-accent">{completionPct}%</span>}
            >
              <div
                className="h-3 overflow-hidden rounded-full bg-heat-0"
                role="progressbar"
                aria-valuenow={completionPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Challenge progress, ${completionPct} percent`}
              >
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-primary-glow to-violet-accent"
                  initial={{ width: 0 }}
                  animate={{ width: `${completionPct}%` }}
                  transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                {CHALLENGE_TOTAL_DAYS - student.daysCompleted} days to legend status. Keep the flame alive tonight.
              </p>
            </SectionCard>

            {/* Today's challenge */}
            <section aria-labelledby="today-heading" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-glow to-violet-accent p-[1px] btn-glow">
              <div className="rounded-[calc(1.5rem-1px)] bg-card/95 p-5">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-accent">
                    <Sparkles className="h-3.5 w-3.5" />
                    Today's Challenge
                  </p>
                  <span className="rounded-full bg-warning/15 px-2.5 py-1 text-[10px] font-semibold text-warning">
                    {todayChallenge.difficulty}
                  </span>
                </div>
                <h2 id="today-heading" className="mt-3 font-display text-xl font-bold leading-snug text-foreground">
                  Day {todayChallenge.day}: {todayChallenge.title}
                </h2>
                <div className="mt-2.5 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Timer className="h-3.5 w-3.5" />
                    {todayChallenge.minutes} min
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    Due tonight, 11:59 PM
                  </span>
                </div>
                <Link
                  to="/day/$dayId"
                  params={{ dayId: String(student.today) }}
                  className="btn-glow mt-5 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-glow text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-95"
                >
                  Start Today's Challenge
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </section>

            {/* Heatmap */}
            <SectionCard title="Your 60-Day Map">
              <ChallengeHeatmap />
            </SectionCard>

            {/* Momentum Score */}
            <SectionCard
              title="Momentum Score"
              action={
                <span className="flex items-center gap-1 rounded-full bg-violet-accent/10 px-2.5 py-1 text-[10px] font-semibold text-violet-accent">
                  <Signal className="h-3 w-3" />
                  Signature Metric
                </span>
              }
            >
              <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
                <MomentumRing score={momentum.score} tier={momentum.tier} />
                <div className="w-full max-w-[220px] space-y-3">
                  {[
                    { label: "Consistency", value: momentum.consistency },
                    { label: "Streak Health", value: momentum.streakHealth },
                    { label: "Completion", value: momentum.completion },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="mb-1 flex items-center justify-between text-[11px]">
                        <span className="text-muted-foreground">{row.label}</span>
                        <span className="font-semibold text-foreground">{row.value}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-heat-0">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary-glow to-violet-accent"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${row.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.3 }}
                        />
                      </div>
                    </div>
                  ))}
                  <p className="pt-1 text-[11px] leading-relaxed text-muted-foreground">
                    Recruiters see momentum, not motivation. Score 85+ unlocks the Unstoppable tier.
                  </p>
                </div>
              </div>
            </SectionCard>

            {/* Achievements */}
            <SectionCard title="Achievements">
              <ul className="grid grid-cols-3 gap-2.5">
                {badges.map((badge) => {
                  const Icon = badgeIcons[badge.icon] ?? Trophy;
                  return (
                    <li
                      key={badge.name}
                      title={badge.description}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-2xl p-3 text-center ring-1 transition-all",
                        badge.earned
                          ? "bg-surface/70 ring-violet-accent/30"
                          : "bg-surface/30 opacity-45 grayscale ring-border/50",
                      )}
                    >
                      <div
                        className={cn(
                          "grid h-10 w-10 place-items-center rounded-xl",
                          badge.earned ? "bg-gradient-to-br from-primary to-violet-accent glow-accent" : "bg-surface",
                        )}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <p className="text-[10px] font-semibold leading-tight text-foreground">{badge.name}</p>
                    </li>
                  );
                })}
              </ul>
            </SectionCard>

            {/* Leaderboard */}
            <SectionCard
              title="Leaderboard"
              action={
                <span className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                  <Crown className="h-3.5 w-3.5 text-warning" />
                  This week
                </span>
              }
            >
              <ol className="space-y-1">
                {leaderboard.map((leader, i) => {
                  const isYou = leader.name === student.fullName;
                  return (
                    <li
                      key={leader.name}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5",
                        isYou ? "bg-violet-accent/10 ring-1 ring-violet-accent/40" : "hover:bg-surface/50",
                      )}
                    >
                      <span
                        className={cn(
                          "w-5 text-center font-display text-sm font-bold",
                          i === 0 ? "text-warning" : "text-muted-foreground",
                        )}
                      >
                        {i + 1}
                      </span>
                      <InitialAvatar name={leader.name} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-semibold text-foreground">
                          {leader.name}
                          {isYou && <span className="ml-1.5 text-[10px] font-bold text-violet-accent">YOU</span>}
                        </p>
                        <p className="truncate text-[11px] text-muted-foreground">{leader.college}</p>
                      </div>
                      <div className="text-right">
                        <p className="flex items-center justify-end gap-1 text-[13px] font-bold text-foreground">
                          <Flame className="h-3.5 w-3.5 text-warning" fill="currentColor" />
                          {leader.streak}
                        </p>
                        <p className="text-[10px] text-muted-foreground">Momentum {leader.momentum}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </SectionCard>
          </motion.div>
        )}
      </main>
      <BottomNav />
    </div>
  );
}