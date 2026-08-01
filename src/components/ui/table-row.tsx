import { tv, type VariantProps } from "tailwind-variants";
import { cn, interpolateColor } from "@/lib/utils";

const tableRow = tv({
  base: "flex items-center py-5 px-4 border-b border-border-primary",
  variants: {
    variant: {
      default: "",
      hover: "hover:bg-bg-surface/50",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface TableRowProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof tableRow> {}

export function TableRow({ className, variant, ...props }: TableRowProps) {
  return <div className={cn(tableRow({ variant }), className)} {...props} />;
}

export interface TableCellProps extends React.HTMLAttributes<HTMLDivElement> {}

export function TableCell({ className, ...props }: TableCellProps) {
  return <div className={cn("", className)} {...props} />
}

export interface RankCellProps extends TableCellProps {
  children?: React.ReactNode;
}

export function RankCell({ className, children, ...props }: RankCellProps) {
  return (
    <TableCell className={cn("w-10", className)} {...props}>
      <span className="text-text-tertiary font-mono text-sm">{children}</span>
    </TableCell>
  );
}

export interface ScoreCellProps extends TableCellProps {
  score: number;
  maxScore?: number;
}

export function ScoreCell({ className, score, maxScore = 10, ...props }: ScoreCellProps) {
  const color = interpolateColor(score, maxScore);

  return (
    <TableCell className={cn("w-16", className)} {...props}>
      <span className="font-mono text-sm font-bold" style={{ color }}>
        {score.toFixed(1)}
      </span>
    </TableCell>
  );
}

export interface CodePreviewCellProps extends TableCellProps {
  children?: React.ReactNode;
}

export function CodePreviewCell({ className, children, ...props }: CodePreviewCellProps) {
  return (
    <TableCell className={cn("flex-1", className)} {...props}>
      <span className="text-text-secondary font-mono text-xs truncate block">
        {children}
      </span>
    </TableCell>
  );
}

export interface LanguageCellProps extends TableCellProps {
  children?: React.ReactNode;
}

export function LanguageCell({ className, children, ...props }: LanguageCellProps) {
  return (
    <TableCell className={cn("w-24", className)} {...props}>
      <span className="text-text-tertiary font-mono text-xs">{children}</span>
    </TableCell>
  );
}