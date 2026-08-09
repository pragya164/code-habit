import { Reveal } from "@/components/Reveal";
import { tracks } from "@/lib/data";
import { BarChart3, Brain, FolderGit2, Globe, ShieldCheck, Smartphone, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Globe,
  BarChart3,
  Smartphone,
  ShieldCheck,
};

const difficultyStyles: Record<string, string> = {
  Beginner: "bg-success/15 text-success",
  Intermediate: "bg-warning/15 text-warning",
  Advanced: "bg-destructive/15 text-destructive",
};

export function Tracks() {
  return (
    <section id="tracks" aria-labelledby="tracks-heading" className="scroll-mt-16 px-5 py-14">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-accent">Challenge Tracks</p>
          <h2 id="tracks-heading" className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Pick your battlefield
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Five tracks. Sixty days. Real projects — never toy tutorials.
          </p>
        </Reveal>

        <div className="mt-10 space-y-3 sm:grid sm:grid-cols-2 sm:gap-4 sm:space-y-0">
          {tracks.map((track, i) => {
            const Icon = iconMap[track.icon] ?? Globe;
            return (
              <Reveal key={track.name} delay={i * 0.06} className={cn(i === 0 && "sm:col-span-2")}>
                <article className="glass card-shadow group relative h-full overflow-hidden rounded-2xl p-5 transition-all hover:-translate-y-1 hover:border-violet-accent/60">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-accent/15 blur-2xl transition-opacity group-hover:opacity-100" />
                  <div className="flex items-start justify-between gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface ring-1 ring-border">
                      <Icon className="h-5 w-5 text-violet-accent" />
                    </div>
                    <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-semibold", difficultyStyles[track.difficulty])}>
                      {track.difficulty}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{track.name}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{track.description}</p>
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-secondary-foreground">
                    <FolderGit2 className="h-3.5 w-3.5 text-violet-accent" />
                    {track.projects} guided projects
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}