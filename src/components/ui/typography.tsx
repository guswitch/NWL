import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const typography = tv({
  variants: {
    variant: {
      hero: "text-4xl font-mono font-bold text-text-primary",
      sectionTitle: "flex items-center gap-2 text-lg font-mono font-bold text-text-primary",
      description: "text-base font-mono text-text-secondary",
      meta: "text-xs font-mono text-text-tertiary",
      code: "text-sm font-mono text-[#FFC799]",
      label: "text-sm font-mono text-text-secondary",
    },
  },
  defaultVariants: {
    variant: "description",
  },
});

export interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof typography> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "code";
}

export function Typography({ className, variant, as: Component = "p", ...props }: TypographyProps) {
  return <Component className={cn(typography({ variant }), className)} {...props} />;
}

export interface HeroTextProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function HeroText({ className, ...props }: HeroTextProps) {
  return (
    <h1
      className={cn("text-4xl font-mono font-bold text-text-primary", className)}
      {...props}
    />
  );
}

export interface SectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  slash?: boolean;
}

export function SectionTitle({ className, slash = true, children, ...props }: SectionTitleProps) {
  return (
    <div className={cn("flex items-center gap-2 font-mono font-bold text-text-primary", className)} {...props}>
      {slash && <span className="text-accent-green">//</span>}
      <span>{children}</span>
    </div>
  );
}

export interface DescriptionTextProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function DescriptionText({ className, ...props }: DescriptionTextProps) {
  return (
    <p className={cn("text-base font-mono text-text-secondary", className)} {...props} />
  );
}

export interface MetaTextProps extends React.HTMLAttributes<HTMLSpanElement> {}

export function MetaText({ className, ...props }: MetaTextProps) {
  return (
    <span className={cn("text-xs font-mono text-text-tertiary", className)} {...props} />
  );
}

export interface CodeInlineProps extends React.HTMLAttributes<HTMLSpanElement> {}

export function CodeInline({ className, ...props }: CodeInlineProps) {
  return (
    <code className={cn("text-sm font-mono text-[#FFC799]", className)} {...props} />
  );
}

export interface LabelTextProps extends React.HTMLAttributes<HTMLLabelElement> {}

export function LabelText({ className, ...props }: LabelTextProps) {
  return (
    <label className={cn("text-sm font-mono text-text-secondary", className)} {...props} />
  );
}