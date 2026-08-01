import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const card = tv({
  base: "w-full p-5 border border-border-primary bg-bg-surface rounded-lg",
  variants: {
    variant: {
      default: "border-border-primary",
      error: "border-red-accent/50",
      success: "border-accent-green/50",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof card> {}

export function Card({ className, variant, ...props }: CardProps) {
  return <div className={cn(card({ variant }), className)} {...props} />;
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div className={cn("flex items-center gap-2", className)} {...props} />
  );
}

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function CardTitle({ className, as: Component = "h3", ...props }: CardTitleProps) {
  return (
    <Component
      className={cn("font-mono text-base text-text-primary", className)}
      {...props}
    />
  );
}

export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <p
      className={cn("font-mono text-sm text-text-secondary leading-relaxed", className)}
      {...props}
    />
  );
}

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CardContent({ className, ...props }: CardContentProps) {
  return <div className={cn("space-y-3", className)} {...props} />;
}