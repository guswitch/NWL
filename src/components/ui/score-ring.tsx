import { useId } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { cn, interpolateColor } from "@/lib/utils";

const scoreRing = tv({
  base: "relative inline-flex items-center justify-center",
  variants: {
    size: {
      sm: "w-24 h-24",
      default: "w-36 h-36",
      lg: "w-48 h-48",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export interface ScoreRingProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof scoreRing> {
  score: number;
  maxScore?: number;
}

function calculateStrokeDasharray(radius: number, percentage: number): string {

  const circumference = 2 * Math.PI * radius;
  const filled = circumference * percentage;
  const gap = circumference - filled;
  return `${filled} ${gap}`;
}

export function ScoreRing({ className, size, score, maxScore = 10, ...props }: ScoreRingProps) {
  const svgId = useId();
  const percentage = Math.min(score / maxScore, 1);
  const radius = size === "sm" ? 40 : size === "lg" ? 80 : 56;
  const strokeWidth = 8;
  const viewBoxSize = (radius + strokeWidth) * 2;
  const color = interpolateColor(score, maxScore);

  return (
    <div className={cn(scoreRing({ size }), className)} {...props}>
      {/* Background ring */}
      <svg
        width={viewBoxSize}
        height={viewBoxSize}
        className="absolute inset-0 -rotate-90"
      >
        <circle
          cx={viewBoxSize / 2}
          cy={viewBoxSize / 2}
          r={radius}
          fill="none"
          stroke="#2A2A2A"
          strokeWidth={strokeWidth}
        />
      </svg>

      {/* Progress ring */}
      <svg
        width={viewBoxSize}
        height={viewBoxSize}
        className="absolute inset-0 -rotate-90"
      >
        <defs>
          <linearGradient id={`scoreGradient-${svgId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <circle
          cx={viewBoxSize / 2}
          cy={viewBoxSize / 2}
          r={radius}
          fill="none"
          stroke={`url(#scoreGradient-${svgId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={calculateStrokeDasharray(radius, percentage)}
          className="transition-all duration-500"
        />
      </svg>

      {/* Score text */}
      <div className="flex flex-col items-center justify-center z-10">
        <span className="text-text-primary font-mono font-bold leading-none">
          {score.toFixed(1)}
        </span>
        <span className="text-text-tertiary font-mono text-xs">
          /{maxScore}
        </span>
      </div>
    </div>
  );
}