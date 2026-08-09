// ABTalks Challenge — mock data layer (no backend, localStorage for user state)

export const CHALLENGE_TOTAL_DAYS = 60;

/** Shared mock student state — Rahul is on Day 20 of 60. */
export const student = {
  name: "Rahul",
  fullName: "Rahul Verma",
  college: "IIIT Hyderabad",
  track: "Web Development",
  today: 20, // current day number (in progress)
  daysCompleted: 18,
  missedDays: [12], // Day 12 was missed → recovery available
  currentStreak: 7,
  longestStreak: 11,
  githubCommits: 214,
  linkedinPosts: 17,
};

export const completionPct = Math.round(
  (student.daysCompleted / CHALLENGE_TOTAL_DAYS) * 100,
);

/** Signature Momentum Score: consistency × streak × completion. */
export function computeMomentum(s = student) {
  const elapsed = s.today - 1;
  const consistency = (s.daysCompleted / elapsed) * 100;
  const streakHealth = Math.min(s.currentStreak / Math.max(s.longestStreak, 1), 1) * 100;
  const completion = (s.daysCompleted / CHALLENGE_TOTAL_DAYS) * 100;
  const score = Math.round(consistency * 0.5 + streakHealth * 0.2 + completion * 0.3);
  const tier =
    score >= 85 ? "Unstoppable" : score >= 60 ? "On Fire" : score >= 30 ? "Building Steam" : "Warming Up";
  return {
    score,
    tier,
    consistency: Math.round(consistency),
    streakHealth: Math.round(streakHealth),
    completion: Math.round(completion),
  };
}

export type DayState = "completed" | "missed" | "today" | "future";

export function getDayState(day: number): DayState {
  if (day === student.today) return "today";
  if (day > student.today) return "future";
  if (student.missedDays.includes(day)) return "missed";
  return "completed";
}

export interface Challenge {
  day: number;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  minutes: number;
  skills: string[];
  outcomes: string[];
  requirements: string[];
}

const curated: Record<number, Omit<Challenge, "day">> = {
  12: {
    title: "Build a Responsive Portfolio Website",
    difficulty: "Beginner",
    minutes: 60,
    skills: ["HTML", "CSS", "Responsive Design"],
    outcomes: [
      "Structure a semantic, accessible HTML page from scratch",
      "Style layouts with Flexbox and media queries",
      "Design mobile-first sections that adapt to any screen",
      "Ship a live portfolio you can link on your resume",
    ],
    requirements: ["Hero Section", "Projects Section", "Contact Section", "Responsive Layout"],
  },
  20: {
    title: "Build a Weather App with a Live API",
    difficulty: "Intermediate",
    minutes: 90,
    skills: ["JavaScript", "Fetch API", "Async/Await", "DOM"],
    outcomes: [
      "Call a real REST API and handle JSON responses",
      "Manage loading, error, and success UI states",
      "Render dynamic data into the DOM cleanly",
      "Handle edge cases like invalid city names",
    ],
    requirements: ["City Search Input", "Current Weather Card", "Loading & Error States", "5-Day Forecast Row"],
  },
};

const fallbackTitles = [
  { title: "Build a Landing Page Clone", difficulty: "Beginner", minutes: 60, skills: ["HTML", "CSS"] },
  { title: "Create a To-Do App with Local Storage", difficulty: "Beginner", minutes: 75, skills: ["JavaScript", "DOM"] },
  { title: "Design a Pricing Section", difficulty: "Beginner", minutes: 45, skills: ["CSS", "Flexbox"] },
  { title: "Build a Quiz App", difficulty: "Intermediate", minutes: 90, skills: ["JavaScript", "State"] },
  { title: "Create a GitHub Profile Finder", difficulty: "Intermediate", minutes: 80, skills: ["APIs", "Async"] },
  { title: "Build an Animated Navbar", difficulty: "Beginner", minutes: 50, skills: ["CSS", "Transitions"] },
  { title: "Create a Markdown Notes App", difficulty: "Intermediate", minutes: 100, skills: ["React", "State"] },
  { title: "Train Your First ML Model", difficulty: "Advanced", minutes: 120, skills: ["Python", "scikit-learn"] },
] as const;

export function getChallenge(day: number): Challenge {
  const c = curated[day];
  if (c) return { day, ...c };
  const f = fallbackTitles[(day - 1) % fallbackTitles.length]!;
  return {
    day,
    title: f.title,
    difficulty: f.difficulty as Challenge["difficulty"],
    minutes: f.minutes,
    skills: [...f.skills, "Git"],
    outcomes: [
      "Break a project brief into small buildable pieces",
      "Write clean, commit-worthy code in one sitting",
      "Debug your own work without tutorial dependency",
      "Document your build for a public LinkedIn post",
    ],
    requirements: ["Core Feature Working", "Clean UI on Mobile", "Pushed to GitHub", "README with Screenshots"],
  };
}

export interface Track {
  name: string;
  icon: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  projects: number;
  description: string;
}

export const tracks: Track[] = [
  {
    name: "AI Engineering",
    icon: "Brain",
    difficulty: "Advanced",
    projects: 24,
    description: "LLM apps, RAG pipelines, agents and prompt engineering — build the AI products recruiters fight over.",
  },
  {
    name: "Web Development",
    icon: "Globe",
    difficulty: "Beginner",
    projects: 32,
    description: "HTML to React to full-stack. Ship real websites every single day and a portfolio that proves it.",
  },
  {
    name: "Data Science",
    icon: "BarChart3",
    difficulty: "Intermediate",
    projects: 26,
    description: "Python, pandas, visualization and ML basics — turn raw datasets into stories worth posting about.",
  },
  {
    name: "Mobile Development",
    icon: "Smartphone",
    difficulty: "Intermediate",
    projects: 22,
    description: "React Native apps with native feel. Build, ship and demo real mobile experiences from your phone.",
  },
  {
    name: "Cyber Security",
    icon: "ShieldCheck",
    difficulty: "Advanced",
    projects: 18,
    description: "CTF challenges, web exploits and secure coding — learn to break systems so you can defend them.",
  },
];

export interface Testimonial {
  name: string;
  college: string;
  streak: number;
  outcome: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Priya Sharma",
    college: "VIT Vellore",
    streak: 60,
    outcome: "3 internship offers in final year",
    quote: "I failed every '100 days of code' attempt before. The streak plus public proof changed everything — my GitHub went from empty to impossible to ignore.",
  },
  {
    name: "Arjun Mehta",
    college: "NSUT Delhi",
    streak: 47,
    outcome: "SDE intern at a fintech startup",
    quote: "Recruiters literally mentioned my daily commits in the interview. ABTalks made consistency feel like a game I didn't want to lose.",
  },
  {
    name: "Sneha Reddy",
    college: "SRM Chennai",
    streak: 60,
    outcome: "10k+ LinkedIn impressions",
    quote: "Posting my build every night felt awkward for a week. By week four, founders were DMing me. Momentum Score is weirdly addictive.",
  },
];

export interface Leader {
  name: string;
  college: string;
  streak: number;
  momentum: number;
}

export const leaderboard: Leader[] = [
  { name: "Ananya Iyer", college: "BITS Pilani", streak: 19, momentum: 94 },
  { name: "Kabir Singh", college: "IIT BHU", streak: 19, momentum: 91 },
  { name: "Diya Patel", college: "NIT Trichy", streak: 16, momentum: 88 },
  { name: "Rohan Das", college: "Jadavpur University", streak: 15, momentum: 85 },
  { name: "Rahul Verma", college: "IIIT Hyderabad", streak: 7, momentum: computeMomentum().score },
];

export interface Badge {
  name: string;
  icon: string;
  description: string;
  earned: boolean;
}

export const badges: Badge[] = [
  { name: "First Commit", icon: "GitCommitHorizontal", description: "Shipped your first project", earned: true },
  { name: "7 Day Warrior", icon: "Flame", description: "7-day streak survived", earned: true },
  { name: "14 Day Builder", icon: "Hammer", description: "14 days of daily builds", earned: true },
  { name: "LinkedIn Creator", icon: "Linkedin", description: "10 public build posts", earned: true },
  { name: "Halfway Hero", icon: "Mountain", description: "Reach Day 30 of 60", earned: false },
  { name: "60 Day Legend", icon: "Trophy", description: "Complete the full challenge", earned: false },
];

export const resources = [
  { type: "Tutorial", title: "Responsive Web Design — freeCodeCamp", meta: "2h video walkthrough" },
  { type: "Docs", title: "MDN: Flexbox & Media Queries", meta: "Reference guide" },
  { type: "Inspiration", title: "Award-winning portfolios on Awwwards", meta: "Design gallery" },
  { type: "Tutorial", title: "Mobile-First CSS in 20 Minutes", meta: "Quick read" },
];

/** Deterministic pseudo-random intensity (0–4) for the landing contribution graph. */
export function seededIntensity(i: number): number {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  const r = x - Math.floor(x);
  if (r < 0.12) return 0;
  if (r < 0.35) return 1;
  if (r < 0.62) return 2;
  if (r < 0.86) return 3;
  return 4;
}