import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Reveal } from "@/components/Reveal";
import { CalendarCheck, GitCommitHorizontal, Linkedin, Users } from "lucide-react";

const stats = [
  { icon: Users, value: 10000, suffix: "+", label: "Students" },
  { icon: GitCommitHorizontal, value: 500000, suffix: "+", label: "GitHub Commits" },
  { icon: Linkedin, value: 50000, suffix: "+", label: "LinkedIn Posts" },
  { icon: CalendarCheck, value: 60, suffix: "", label: "Day Challenge" },
];

export function TrustBar() {
  return (
    <section aria-label="Community statistics" className="px-5 py-14">
      <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08}>
            <div className="glass card-shadow group rounded-2xl p-4 text-center transition-transform hover:-translate-y-1 sm:p-5">
              <stat.icon className="mx-auto h-5 w-5 text-violet-accent transition-transform group-hover:scale-110" />
              <p className="mt-2.5 font-display text-2xl font-bold text-foreground sm:text-[1.7rem]">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-muted-foreground sm:text-xs">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}