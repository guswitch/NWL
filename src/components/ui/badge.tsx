import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const badge = tv({
  base: "inline-flex items-center gap-2 font-mono",
  variants: {
    variant: {
      critical: "text-accent-red",
      warning: "text-accent-amber",
      good: "text-accent-green",
      verdict: "text-accent-red",
    },
    size: {
      sm: "text-xs",
      default: "text-sm",
    },
  },
  defaultVariants: {
    variant: "good",
    size: "default",
  },
});

const dotSizes: Record<string, string> = {
  sm: "w-1.5 h-1.5",
  default: "w-2 h-2",
};

const dotColors: Record<string, string> = {
  critical: "bg-accent-red",
  warning: "bg-accent-amber",
  good: "bg-accent-green",
  verdict: "bg-accent-red",
};

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badge> {
  variant?: "critical" | "warning" | "good" | "verdict";
  size?: "sm" | "default";
}

export function Badge({ className, variant, size, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badge({ variant, size }), className)} {...props}>
      <span
        className={cn(
          "rounded-full",
          dotSizes[size || "default"],
          dotColors[variant || "good"]
        )}
      />
      <span>{children}</span>
    </div>
  );
}