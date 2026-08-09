import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";

interface MomentumRingProps {
  score: number;
  tier: string;
  size?: number;
}

/** Signature Momentum Score — animated circular gauge. */
export function MomentumRing({ score, tier, size = 168 }: MomentumRingProps) {
  const reduce = useReducedMotion();
  const gradientId = useId();
  const stroke = 11;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <div className="absolute inset-4 rounded-full bg-violet-accent/15 blur-2xl" aria-hidden="true" />
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D28D9" />
            <stop offset="55%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#E879F9" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--heat-0)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: reduce ? offset : offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute text-center">
        <motion.p
          className="font-display text-5xl font-bold text-foreground"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {score}
        </motion.p>
        <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-accent">
          {tier}
        </p>
      </div>
    </div>
  );
}