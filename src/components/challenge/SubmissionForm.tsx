import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, CloudUpload, Github, Linkedin, Loader2, PenLine, Send, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { tracks } from "@/lib/data";
import { cn } from "@/lib/utils";

const phoneRegex = /^[6-9]\d{9}$/;

const schema = z.object({
  fullName: z.string().trim().min(3, "Enter your full name (min 3 characters)").max(80),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, "").replace(/^\+91/, "").replace(/^91(?=\d{10}$)/, ""))
    .refine((v) => phoneRegex.test(v), "Enter a valid 10-digit Indian mobile number"),
  email: z.string().trim().email("Enter a valid email address").max(120),
  college: z.string().trim().min(3, "Enter your college name").max(120),
  year: z.string().min(1, "Select your current year"),
  track: z.string().min(1, "Select your learning track"),
  repoUrl: z
    .string()
    .trim()
    .url("Enter a valid URL")
    .refine((v) => v.includes("github.com"), "Must be a GitHub repository URL"),
  commitUrl: z
    .string()
    .trim()
    .url("Enter a valid URL")
    .refine((v) => v.includes("github.com") && v.includes("/commit/"), "Paste the full commit URL (…/commit/…)"),
  linkedinUrl: z
    .string()
    .trim()
    .url("Enter a valid URL")
    .refine((v) => v.includes("linkedin.com"), "Must be a LinkedIn post URL"),
});

type FormValues = z.infer<typeof schema>;

const years = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Postgrad"];

interface FieldProps {
  label: string;
  error?: string | undefined;
  valid?: boolean | undefined;
  children: React.ReactNode;
  htmlFor: string;
}

function FieldShell({ label, error, valid, children, htmlFor }: FieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold text-secondary-foreground">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-1.5 text-[11px] font-medium text-destructive">
          {error}
        </p>
      ) : valid ? (
        <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-success">
          <CheckCircle2 className="h-3 w-3" /> Looks good
        </p>
      ) : null}
    </div>
  );
}

const inputBase =
  "peer w-full rounded-xl border bg-surface/50 px-4 pb-2 pt-5 text-sm text-foreground placeholder-transparent outline-none transition-all focus:border-violet-accent focus:ring-2 focus:ring-violet-accent/30";

function FloatingInput({
  id,
  label,
  error,
  registration,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string | undefined;
  registration: object;
}) {
  return (
    <div className="relative">
      <input
        id={id}
        placeholder=" "
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          inputBase,
          error ? "border-destructive/70" : "border-border",
        )}
        {...registration}
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground transition-all peer-focus:top-2.5 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:text-violet-accent peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold"
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[11px] font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function SubmissionForm({ day }: { day: number }) {
  const storageKey = `abtalks-day${day}-submission`;
  const reflectionKey = `abtalks-day${day}-reflection`;
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const [reflection, setReflection] = useState("");
  const [reflectionSaved, setReflectionSaved] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, dirtyFields },
    getValues,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      college: "",
      year: "",
      track: "",
      repoUrl: "",
      commitUrl: "",
      linkedinUrl: "",
    },
  });

  // Restore saved submission + reflection
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as FormValues;
        setSubmitted(parsed);
        reset(parsed);
      }
      setReflection(window.localStorage.getItem(reflectionKey) ?? "");
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, reflectionKey]);

  // Debounced reflection autosave
  useEffect(() => {
    if (!reflection) return;
    setReflectionSaved(false);
    const t = setTimeout(() => {
      try {
        window.localStorage.setItem(reflectionKey, reflection);
        setReflectionSaved(true);
      } catch {
        /* ignore */
      }
    }, 600);
    return () => clearTimeout(t);
  }, [reflection, reflectionKey]);

  const onSubmit = async (values: FormValues) => {
    await new Promise((r) => setTimeout(r, 700)); // simulated network
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(values));
    } catch {
      /* ignore */
    }
    setSubmitted(values);
  };

  if (submitted) {
    return (
      <section aria-labelledby="submitted-heading" className="glass card-shadow rounded-3xl p-6 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-success/15 ring-1 ring-success/40">
          <CheckCircle2 className="h-7 w-7 text-success" />
        </div>
        <h2 id="submitted-heading" className="mt-4 font-display text-xl font-bold text-foreground">
          Proof submitted for Day {day} 🎉
        </h2>
        <p className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
          Saved locally. Your streak is safe tonight — see you tomorrow, {submitted.fullName.split(" ")[0]}.
        </p>
        <dl className="mt-5 space-y-2 rounded-2xl bg-surface/50 p-4 text-left text-xs ring-1 ring-border/60">
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">GitHub</dt>
            <dd className="truncate font-medium text-violet-accent">{submitted.repoUrl}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">LinkedIn</dt>
            <dd className="truncate font-medium text-violet-accent">{submitted.linkedinUrl}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Track</dt>
            <dd className="font-medium text-foreground">{submitted.track}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-surface px-5 text-sm font-semibold text-foreground ring-1 ring-border transition-colors hover:ring-violet-accent/60"
        >
          <PenLine className="h-4 w-4" />
          Edit submission
        </button>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label={`Day ${day} submission form`}
      className="glass card-shadow space-y-6 rounded-3xl p-5"
    >
      {/* Student details */}
      <fieldset>
        <legend className="flex items-center gap-2 font-display text-[15px] font-semibold text-foreground">
          <User className="h-4 w-4 text-violet-accent" />
          Student Details
        </legend>
        <div className="mt-4 space-y-4">
          <FloatingInput
            id="fullName"
            label="Full Name"
            autoComplete="name"
            error={errors.fullName?.message}
            registration={register("fullName")}
          />
          <FloatingInput
            id="phone"
            label="Phone Number (10-digit Indian mobile)"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={13}
            error={errors.phone?.message}
            registration={register("phone")}
          />
          <FloatingInput
            id="email"
            label="Email Address"
            type="email"
            inputMode="email"
            autoComplete="email"
            error={errors.email?.message}
            registration={register("email")}
          />
          <FloatingInput
            id="college"
            label="College Name"
            autoComplete="organization"
            error={errors.college?.message}
            registration={register("college")}
          />
          <div className="grid grid-cols-2 gap-3">
            <FieldShell label="Current Year" htmlFor="year" error={errors.year?.message}>
              <select
                id="year"
                aria-invalid={!!errors.year}
                className={cn(
                  "w-full appearance-none rounded-xl border bg-surface/50 px-3.5 py-3 text-sm outline-none transition-all focus:border-violet-accent focus:ring-2 focus:ring-violet-accent/30",
                  errors.year ? "border-destructive/70" : "border-border",
                  getValues("year") ? "text-foreground" : "text-muted-foreground",
                )}
                {...register("year")}
              >
                <option value="" disabled>
                  Select year
                </option>
                {years.map((y) => (
                  <option key={y} value={y} className="bg-card text-foreground">
                    {y}
                  </option>
                ))}
              </select>
            </FieldShell>
            <FieldShell label="Learning Track" htmlFor="track" error={errors.track?.message}>
              <select
                id="track"
                aria-invalid={!!errors.track}
                className={cn(
                  "w-full appearance-none rounded-xl border bg-surface/50 px-3.5 py-3 text-sm outline-none transition-all focus:border-violet-accent focus:ring-2 focus:ring-violet-accent/30",
                  errors.track ? "border-destructive/70" : "border-border",
                  getValues("track") ? "text-foreground" : "text-muted-foreground",
                )}
                {...register("track")}
              >
                <option value="" disabled>
                  Select track
                </option>
                {tracks.map((t) => (
                  <option key={t.name} value={t.name} className="bg-card text-foreground">
                    {t.name}
                  </option>
                ))}
              </select>
            </FieldShell>
          </div>
        </div>
      </fieldset>

      {/* GitHub proof */}
      <fieldset>
        <legend className="flex items-center gap-2 font-display text-[15px] font-semibold text-foreground">
          <Github className="h-4 w-4 text-violet-accent" />
          GitHub Submission
        </legend>
        <div className="mt-4 space-y-4">
          <FloatingInput
            id="repoUrl"
            label="Repository URL"
            type="url"
            inputMode="url"
            placeholder=" "
            error={errors.repoUrl?.message}
            registration={register("repoUrl")}
          />
          <FloatingInput
            id="commitUrl"
            label="Commit URL (today's commit)"
            type="url"
            inputMode="url"
            error={errors.commitUrl?.message}
            registration={register("commitUrl")}
          />
        </div>
      </fieldset>

      {/* LinkedIn proof */}
      <fieldset>
        <legend className="flex items-center gap-2 font-display text-[15px] font-semibold text-foreground">
          <Linkedin className="h-4 w-4 text-violet-accent" />
          LinkedIn Submission
        </legend>
        <div className="mt-4">
          <FloatingInput
            id="linkedinUrl"
            label="LinkedIn Post URL"
            type="url"
            inputMode="url"
            error={errors.linkedinUrl?.message}
            registration={register("linkedinUrl")}
          />
        </div>
      </fieldset>

      {/* Reflection */}
      <fieldset>
        <legend className="flex items-center gap-2 font-display text-[15px] font-semibold text-foreground">
          <PenLine className="h-4 w-4 text-violet-accent" />
          Reflection
        </legend>
        <div className="mt-4">
          <label htmlFor="reflection" className="mb-1.5 block text-xs font-semibold text-secondary-foreground">
            What did you learn today?
          </label>
          <textarea
            id="reflection"
            rows={4}
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            maxLength={500}
            placeholder="One honest line beats ten fake ones…"
            className="w-full resize-none rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/70 focus:border-violet-accent focus:ring-2 focus:ring-violet-accent/30"
          />
          <p className="mt-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
            <span aria-live="polite">
              {reflectionSaved ? (
                <span className="flex items-center gap-1 text-success">
                  <CloudUpload className="h-3 w-3" /> Saved locally
                </span>
              ) : (
                "Autosaves as you type"
              )}
            </span>
            <span>{reflection.length}/500</span>
          </p>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-glow flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-primary-glow py-4 text-sm font-bold text-white transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting proof…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Day {day} Proof
          </>
        )}
      </button>
      <p className="text-center text-[11px] text-muted-foreground">
        {Object.keys(dirtyFields).length > 0
          ? "Your progress is kept if you leave this page."
          : "Fake submissions get you banned from the leaderboard. Build for real."}
      </p>
    </form>
  );
}