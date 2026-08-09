import { cn } from "@/lib/utils";

const gradients = [
  "from-violet-500 to-fuchsia-600",
  "from-purple-500 to-indigo-600",
  "from-fuchsia-500 to-purple-700",
  "from-indigo-500 to-violet-600",
  "from-violet-400 to-purple-600",
];

interface InitialAvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/** Gradient initials avatar — reliable, no external images. */
export function InitialAvatar({ name, size = "md", className }: InitialAvatarProps) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const idx = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % gradients.length;
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-11 w-11 text-sm",
    lg: "h-14 w-14 text-base",
  };
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-gradient-to-br font-display font-bold text-white ring-2 ring-violet-accent/30",
        gradients[idx],
        sizes[size],
        className,
      )}
    >
      {initials}
    </div>
  );
}