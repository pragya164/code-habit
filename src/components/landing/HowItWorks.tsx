import { Reveal } from "@/components/Reveal";
import { Code2, Github, Linkedin, Route, Flame, Trophy } from "lucide-react";

const steps = [
  { icon: Route, title: "Pick a Track", text: "Choose from 5 career tracks matched to your goals." },
  { icon: Code2, title: "Build Daily", text: "One guided project every night. 45–120 minutes." },
  { icon: Github, title: "Submit GitHub Proof", text: "Push your code and link the commit. No code, no streak." },
  { icon: Linkedin, title: "Submit LinkedIn Proof", text: "Post what you built. Recruiters are watching." },
  { icon: Flame, title: "Grow Your Streak", text: "Watch your flame, heatmap and Momentum Score compound." },
  { icon: Trophy, title: "Complete 60 Days", text: "Graduate with 20+ shipped projects and proof of work." },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="px-5 py-14">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-accent">The System</p>
          <h2 id="how-heading" className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Consistency, engineered
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Six steps between you and a GitHub profile that gets callbacks.
          </p>
        </Reveal>

        <ol className="relative mt-10 space-y-3">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.06}>
              <li className="glass card-shadow flex items-start gap-4 rounded-2xl p-4 transition-colors hover:border-violet-accent/50">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-primary-glow btn-glow">
                  <step.icon className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="flex items-center gap-2 font-display text-[15px] font-semibold text-foreground">
                    <span className="text-xs font-bold text-violet-accent">{String(i + 1).padStart(2, "0")}</span>
                    {step.title}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}