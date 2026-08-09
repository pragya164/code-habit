import { ChallengeHeatmap } from "@/components/ContributionGraph";
import { InitialAvatar } from "@/components/InitialAvatar";
import { Flame, Home, LayoutDashboard, Zap } from "lucide-react";

/**
 * Realistic phone-frame preview of the ABTalks dashboard,
 * rendered live in the landing hero — pure UI, no image.
 */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[320px]" aria-hidden="true">
      {/* halo */}
      <div className="absolute -inset-10 rounded-full bg-violet-accent/25 blur-[70px]" />

      <div className="relative overflow-hidden rounded-[2.6rem] border border-border/80 bg-background p-2 shadow-[0_40px_90px_-30px_rgba(91,33,182,0.65)]">
        <div className="overflow-hidden rounded-[2.1rem] bg-card">
          {/* status bar */}
          <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-medium text-muted-foreground">
            <span>9:41</span>
            <div className="h-4 w-16 rounded-full bg-background/90" />
            <span className="tracking-tight">5G ▰</span>
          </div>

          <div className="space-y-3 px-4 pb-4 pt-3">
            {/* greeting */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] text-muted-foreground">Good Evening,</p>
                <p className="font-display text-sm font-bold text-foreground">Rahul 👋</p>
              </div>
              <InitialAvatar name="Rahul Verma" size="sm" />
            </div>

            {/* streak card */}
            <div className="glass flex items-center justify-between rounded-2xl p-3">
              <div>
                <p className="text-[9px] uppercase tracking-wider text-muted-foreground">Current Streak</p>
                <p className="font-display text-xl font-bold text-foreground">
                  7 <span className="text-[10px] font-medium text-muted-foreground">days</span>
                </p>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary-glow to-violet-accent glow-accent">
                <Flame className="h-5 w-5 text-white" fill="currentColor" />
              </div>
            </div>

            {/* progress */}
            <div className="glass rounded-2xl p-3">
              <div className="mb-1.5 flex items-center justify-between text-[9px] text-muted-foreground">
                <span>18 / 60 days</span>
                <span className="font-semibold text-violet-accent">30%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-heat-0">
                <div className="h-full w-[30%] rounded-full bg-gradient-to-r from-primary-glow to-violet-accent" />
              </div>
            </div>

            {/* mini heatmap */}
            <div className="glass rounded-2xl p-3">
              <div className="pointer-events-none scale-[0.96] origin-top-left">
                <ChallengeHeatmap />
              </div>
            </div>

            {/* CTA */}
            <div className="rounded-xl bg-gradient-to-r from-primary to-primary-glow py-2 text-center text-[11px] font-semibold text-white btn-glow">
              Start Day 20 Challenge
            </div>
          </div>

          {/* bottom nav */}
          <div className="flex items-center justify-around border-t border-border/60 bg-background/70 px-6 py-2.5">
            <Home className="h-4 w-4 text-muted-foreground" />
            <LayoutDashboard className="h-4 w-4 text-violet-accent" />
            <Zap className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}