import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const diffLine = tv({
  base: "flex gap-2 px-4 py-2 font-mono text-sm",
  variants: {
    type: {
      removed: "bg-[#1A0A0A]",
      added: "bg-[#0A1A0F]",
      context: "",
    },
    prefix: {
      removed: "text-accent-red",
      added: "text-accent-green",
      context: "text-text-tertiary",
    },
    code: {
      removed: "text-text-secondary",
      added: "text-text-primary",
      context: "text-text-secondary",
    },
  },
  defaultVariants: {
    type: "context",
  },
});

export interface DiffLineProps extends React.HTMLAttributes<HTMLDivElement> {
  type: "removed" | "added" | "context";
}

export function DiffLine({ className, type, children, ...props }: DiffLineProps) {
  const prefix = type === "removed" ? "-" : type === "added" ? "+" : " ";

  return (
    <div
      className={cn(
        "flex gap-2 px-4 py-2 font-mono text-sm",
        type === "removed" && "bg-[#1A0A0A]",
        type === "added" && "bg-[#0A1A0F]",
        className
      )}
      {...props}
    >
      <span
        className={cn(
          "w-4",
          type === "removed" && "text-accent-red",
          type === "added" && "text-accent-green",
          type === "context" && "text-text-tertiary"
        )}
      >
        {prefix}
      </span>
      <span
        className={cn(
          "flex-1",
          type === "removed" && "text-text-secondary",
          type === "added" && "text-text-primary",
          type === "context" && "text-text-secondary"
        )}
      >
        {children}
      </span>
    </div>
  );
}

export interface DiffGroupProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DiffGroup({ className, ...props }: DiffGroupProps) {
  return (
    <div className={cn("flex flex-col w-full", className)} {...props} />
  );
}