import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Flame,
  GraduationCap,
  HeartCrack,
  Lock,
  Target,
  Timer,
  Video,
  FileText,
  Lightbulb,
} from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { Checklist } from "@/components/challenge/Checklist";
import { SubmissionForm } from "@/components/challenge/SubmissionForm";
import { StreakFlame } from "@/components/StreakFlame";
import {
  CHALLENGE_TOTAL_DAYS,
  completionPct,
  getChallenge,
  getDayState,
  resources,
  student,
} from "@/lib/data";
import { cn } from "@/lib/utils";

const resourceIcons: Record<string, typeof Video> = {
  Tutorial: Video,
  Docs: FileText,
  Inspiration: Lightbulb,
};

const difficultyStyles: Record<string, string> = {
  Beginner: "bg-success/15 text-success",
  Intermediate: "bg-warning/15 text-warning",
  Advanced: "bg-destructive/15 text-destructive",
};

export const Route = createFileRoute("/day/$dayId")({
  component: ChallengeDay,
  head: ({ params }) => ({
    meta: [
      { title: `Day ${params.dayId} Challenge — ABTalks Challenge` },
      {
        name: "description",
        content: `Day ${params.dayId} of the ABTalks 60-day coding challenge: tonight's project brief, requirements checklist, resources and proof submission.`,
      },
      { property: "og:title", content: `Day ${params.dayId} Challenge — ABTalks Challenge` },
      {
        property: "og:description",
        content: "Tonight's project brief, requirements checklist, resources and proof submission.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `/day/${params.dayId}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `/day/${params.dayId}` }],
  }),
});

function ChallengeDay() {
  const { dayId } = Route.useParams();
  const day = Math.min(Math.max(parseInt(dayId, 10) || 1, 1), CHALLENGE_TOTAL_DAYS);
  const challenge = getChallenge(day);
  const state = getDayState(day);

  return (
    <div className="min-h-dvh bg-background pb-28">
      <main className="mx-auto max-w-md px-5 pt-6 sm:max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-4"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between">
            <Link
              to="/dashboard"
              className="flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Back to dashboard"
            >
              <ArrowLeft className="h-4 w-4" />
              Dashboard
            </Link>
            <div className="flex items-center gap-1.5 rounded-full bg-warning/10 px-3 py-1.5 text-xs font-bold text-warning ring-1 ring-warning/25">
              <Flame className="h-3.5 w-3.5" fill="currentColor" />
              {student.currentStreak}-day streak
            </div>
          </div>

          {/* Day hero */}
          <header className="glass card-shadow relative overflow-hidden rounded-3xl p-5">
            <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-violet-accent/20 blur-3xl" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-accent">
                  Day {day} of {CHALLENGE_TOTAL_DAYS}
                </p>
                <h1 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-foreground">
                  {challenge.title}
                </h1>
              </div>
              <StreakFlame size={40} />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className={cn("rounded-full px-3 py-1 text-[11px] font-semibold", difficultyStyles[challenge.difficulty])}>
                {challenge.difficulty}
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-medium text-secondary-foreground ring-1 ring-border/60">
                <Timer className="h-3 w-3" />
                {challenge.minutes} Minutes
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-medium text-secondary-foreground ring-1 ring-border/60">
                <Target className="h-3 w-3" />
                {completionPct}% journey complete
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills covered">
              {challenge.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-violet-accent/10 px-2.5 py-1 text-[11px] font-semibold text-violet-accent ring-1 ring-violet-accent/25"
                >
                  {skill}
                </span>
              ))}
            </div>
          </header>

          {/* Edge-case banners */}
          {state === "missed" && (
            <aside
              role="status"
              className="flex items-start gap-3 rounded-2xl bg-destructive/10 p-4 ring-1 ring-destructive/40"
            >
              <HeartCrack className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
              <div>
                <p className="text-sm font-semibold text-foreground">You missed this day</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Streaks break — champions recover. Complete this recovery challenge tonight and submit proof
                  below to restore your momentum.
                </p>
              </div>
            </aside>
          )}
          {state === "future" && (
            <aside role="status" className="flex items-start gap-3 rounded-2xl bg-surface/60 p-4 ring-1 ring-border">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
              <div>
                <p className="text-sm font-semibold text-foreground">This day unlocks soon</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  You're previewing a future challenge. Finish Day {student.today} first — consistency beats
                  skipping ahead.
                </p>
              </div>
            </aside>
          )}

          {/* Learning outcomes */}
          <section aria-labelledby="outcomes-heading" className="glass card-shadow rounded-3xl p-5">
            <h2 id="outcomes-heading" className="flex items-center gap-2 font-display text-[15px] font-semibold text-foreground">
              <GraduationCap className="h-4 w-4 text-violet-accent" />
              What you'll learn
            </h2>
            <ul className="mt-4 space-y-3">
              {challenge.outcomes.map((outcome, i) => (
                <li key={outcome} className="flex items-start gap-3 text-[13px] leading-relaxed text-secondary-foreground">
                  <span className="grid h-5.5 w-5.5 shrink-0 place-items-center rounded-md bg-violet-accent/15 font-display text-[10px] font-bold text-violet-accent">
                    {i + 1}
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </section>

          {/* Interactive checklist */}
          <Checklist day={day} requirements={challenge.requirements} />

          {/* Resources */}
          <section aria-labelledby="resources-heading" className="glass card-shadow rounded-3xl p-5">
            <h2 id="resources-heading" className="flex items-center gap-2 font-display text-[15px] font-semibold text-foreground">
              <BookOpen className="h-4 w-4 text-violet-accent" />
              Resources
            </h2>
            <ul className="mt-4 space-y-2">
              {resources.map((res) => {
                const Icon = resourceIcons[res.type] ?? FileText;
                return (
                  <li key={res.title}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="flex min-h-12 items-center gap-3 rounded-xl bg-surface/40 px-3.5 ring-1 ring-border/50 transition-all hover:ring-violet-accent/50 active:scale-[0.99]"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet-accent/10">
                        <Icon className="h-4 w-4 text-violet-accent" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-semibold text-foreground">{res.title}</span>
                        <span className="block text-[11px] text-muted-foreground">
                          {res.type} · {res.meta}
                        </span>
                      </span>
                      <Clock className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Submission form */}
          <SubmissionForm day={day} />
        </motion.div>
      </main>
      <BottomNav />
    </div>
  );
}