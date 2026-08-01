import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const button = tv({
  base: "inline-flex items-center justify-center font-mono text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  variants: {
    variant: {
      primary: "bg-accent-green text-black hover:bg-accent-green/90",
      secondary:
        "border border-border-primary bg-transparent text-text-primary hover:bg-bg-surface",
      link: "border border-border-primary bg-transparent text-text-secondary hover:text-text-primary",
      danger: "bg-red-accent text-white hover:bg-red-accent/90",
    },
    size: {
      default: "h-auto py-2.5 px-6",
      sm: "h-auto py-2 px-4",
      lg: "h-auto py-3 px-8",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "default",
  },
});

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button className={cn(button({ variant, size }), className)} {...props} />
  );
}