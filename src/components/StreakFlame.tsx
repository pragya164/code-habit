import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

interface StreakFlameProps {
  size?: number;
  className?: string;
}

/** Animated flame with rising embers — the streak icon. */
export function StreakFlame({ size = 44, className }: StreakFlameProps) {
  return (
    <div className={cn("relative grid place-items-center", className)} aria-hidden="true">
      {/* glow bed */}
      <div className="absolute inset-0 rounded-full bg-warning/25 blur-xl" />
      {/* embers */}
      <span className="animate-ember absolute bottom-1/2 left-[38%] h-1.5 w-1.5 rounded-full bg-warning" />
      <span
        className="animate-ember absolute bottom-1/2 left-[58%] h-1 w-1 rounded-full bg-orange-300"
        style={{ animationDelay: "0.7s" }}
      />
      <span
        className="animate-ember absolute bottom-1/2 left-[48%] h-0.5 w-0.5 rounded-full bg-yellow-200"
        style={{ animationDelay: "1.3s" }}
      />
      <Flame
        className="animate-flame relative text-warning drop-shadow-[0_0_12px_rgba(245,158,11,0.65)]"
        style={{ width: size, height: size }}
        fill="currentColor"
        strokeWidth={1.2}
      />
    </div>
  );
}