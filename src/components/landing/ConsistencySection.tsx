import { YearGraph } from "@/components/ContributionGraph";
import { Reveal } from "@/components/Reveal";
import { TrendingUp } from "lucide-react";

export function ConsistencySection() {
  return (
    <section aria-labelledby="consistency-heading" className="px-5 py-14">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-accent">Compounding</p>
          <h2 id="consistency-heading" className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Small daily efforts,
            <br />
            undeniable proof
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            This is what 60 days of showing up looks like on your GitHub. Recruiters check this graph before your resume.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="glass card-shadow mt-10 rounded-3xl p-5 sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <TrendingUp className="h-4 w-4 text-success" />
                rahul-dev's year
              </p>
              <span className="rounded-full bg-success/10 px-2.5 py-1 text-[10px] font-semibold text-success">
                214 commits in 60 days
              </span>
            </div>
            <YearGraph weeks={22} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}