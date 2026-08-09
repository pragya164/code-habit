import { InitialAvatar } from "@/components/InitialAvatar";
import { Reveal } from "@/components/Reveal";
import { testimonials } from "@/lib/data";
import { BadgeCheck, Flame, GraduationCap, Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section aria-labelledby="stories-heading" className="px-5 py-14">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-accent">Student Stories</p>
          <h2 id="stories-heading" className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            They stayed consistent. It paid off.
          </h2>
        </Reveal>

        <div className="mt-10 space-y-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:space-y-0">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} className="h-full">
              <figure className="glass card-shadow flex h-full flex-col rounded-2xl p-5 transition-transform hover:-translate-y-1">
                <Quote className="h-5 w-5 text-violet-accent/70" fill="currentColor" />
                <blockquote className="mt-3 flex-1 text-[13px] leading-relaxed text-secondary-foreground">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-border/60 pt-4">
                  <div className="flex items-center gap-3">
                    <InitialAvatar name={t.name} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <GraduationCap className="h-3 w-3 shrink-0" />
                        <span className="truncate">{t.college}</span>
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="flex items-center gap-1 rounded-full bg-warning/10 px-2.5 py-1 text-[10px] font-semibold text-warning">
                      <Flame className="h-3 w-3" fill="currentColor" />
                      {t.streak}-day streak
                    </span>
                    <span className="flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-[10px] font-semibold text-success">
                      <BadgeCheck className="h-3 w-3" />
                      {t.outcome}
                    </span>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}