import { Check, ListChecks, PartyPopper } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ChecklistProps {
  day: number;
  requirements: string[];
}

/** Interactive requirements checklist persisted per-day in localStorage. */
export function Checklist({ day, requirements }: ChecklistProps) {
  const storageKey = `abtalks-day${day}-checklist`;
  const [checked, setChecked] = useState<boolean[]>(() => {
    if (typeof window === "undefined") return requirements.map(() => false);
    try {
      const raw = window.localStorage.getItem(storageKey);
      const parsed = raw ? (JSON.parse(raw) as boolean[]) : null;
      return Array.isArray(parsed) && parsed.length === requirements.length
        ? parsed
        : requirements.map(() => false);
    } catch {
      return requirements.map(() => false);
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(checked));
    } catch {
      /* storage unavailable */
    }
  }, [checked, storageKey]);

  const done = checked.filter(Boolean).length;
  const allDone = done === requirements.length;

  return (
    <section aria-labelledby="checklist-heading" className="glass card-shadow rounded-3xl p-5">
      <div className="mb-1 flex items-center justify-between">
        <h2 id="checklist-heading" className="flex items-center gap-2 font-display text-[15px] font-semibold text-foreground">
          <ListChecks className="h-4 w-4 text-violet-accent" />
          Requirements
        </h2>
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-[10px] font-semibold",
            allDone ? "bg-success/15 text-success" : "bg-surface text-muted-foreground",
          )}
          aria-live="polite"
        >
          {done} of {requirements.length} complete
        </span>
      </div>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-heat-0">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary-glow to-violet-accent transition-all duration-500"
          style={{ width: `${(done / requirements.length) * 100}%` }}
        />
      </div>

      <ul className="space-y-2">
        {requirements.map((req, i) => (
          <li key={req}>
            <label
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3.5 ring-1 transition-all active:scale-[0.98]",
                checked[i]
                  ? "bg-violet-accent/10 ring-violet-accent/40"
                  : "bg-surface/40 ring-border/50 hover:ring-border",
              )}
            >
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "grid h-6 w-6 shrink-0 place-items-center rounded-md ring-1 transition-all",
                  checked[i]
                    ? "bg-gradient-to-br from-primary-glow to-violet-accent ring-transparent"
                    : "bg-surface ring-border",
                )}
              >
                {checked[i] && <Check className="h-4 w-4 text-white" strokeWidth={3} />}
              </span>
              <span
                className={cn(
                  "text-sm font-medium transition-colors",
                  checked[i] ? "text-muted-foreground line-through" : "text-foreground",
                )}
              >
                {req}
              </span>
            </label>
          </li>
        ))}
      </ul>

      {allDone && (
        <p className="mt-4 flex items-center gap-2 rounded-xl bg-success/10 px-3.5 py-2.5 text-xs font-medium text-success ring-1 ring-success/25">
          <PartyPopper className="h-4 w-4 shrink-0" />
          All requirements done — submit your proof below to protect the streak.
        </p>
      )}
    </section>
  );
}