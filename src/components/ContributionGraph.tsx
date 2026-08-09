import { CHALLENGE_TOTAL_DAYS, getDayState, seededIntensity, type DayState } from "@/lib/data";
import { cn } from "@/lib/utils";

const heatClasses = ["bg-heat-0", "bg-heat-1", "bg-heat-2", "bg-heat-3", "bg-heat-4"];

/** GitHub-style year contribution graph (landing page visualization). */
export function YearGraph({ weeks = 24 }: { weeks?: number }) {
  const cells = Array.from({ length: weeks * 7 }, (_, i) => seededIntensity(i));
  return (
    <div className="w-full overflow-x-auto no-scrollbar" role="img"
      aria-label="Contribution graph showing daily commits growing more consistent over six months">
      <div className="grid min-w-[520px] grid-rows-7 grid-flow-col gap-[3px]">
        {cells.map((level, i) => (
          <div key={i} className={cn("aspect-square w-full rounded-[3px]", heatClasses[level])} />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-muted-foreground">
        <span>Less</span>
        {heatClasses.map((c) => (
          <div key={c} className={cn("h-2.5 w-2.5 rounded-[3px]", c)} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

const stateClasses: Record<DayState, string> = {
  completed: "bg-heat-3",
  missed: "bg-destructive/25 ring-1 ring-destructive/50",
  today: "bg-heat-4 animate-pulse-ring",
  future: "bg-heat-0/40 ring-1 ring-border/60",
};

/** 60-day challenge heatmap — completed / missed / today / future states. */
export function ChallengeHeatmap() {
  const days = Array.from({ length: CHALLENGE_TOTAL_DAYS }, (_, i) => i + 1);
  return (
    <div>
      <div
        className="grid grid-rows-5 grid-flow-col gap-1.5"
        role="img"
        aria-label="60 day challenge heatmap. 18 days completed, day 12 missed, day 20 is today."
      >
        {days.map((day) => (
          <div
            key={day}
            title={`Day ${day} — ${getDayState(day)}`}
            className={cn("aspect-square w-full rounded-[4px]", stateClasses[getDayState(day)])}
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-heat-3" /> Completed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-destructive/25 ring-1 ring-destructive/50" /> Missed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-heat-4" /> Today
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-heat-0/40 ring-1 ring-border/60" /> Upcoming
        </span>
      </div>
    </div>
  );
}