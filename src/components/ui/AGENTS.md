# Component Creation Guide for Agents

This document describes how to create high-quality UI components in this project.

---

## 1. Design Patterns Used in This Project

### Composition Pattern

Components are built by composing smaller pieces. Instead of inheritance, we use variants and props.

```tsx
// ✅ Composition - extend functionality via props
<Button variant="primary" size="sm" disabled />

// ❌ Inheritance - don't create new components for variations
<PrimaryButton />
<SecondaryButton />
<SmallButton />
```

### Factory Pattern (via tailwind-variants)

The `tv()` function creates multiple variants from a single definition:

```tsx
const button = tv({
  base: "base styles",
  variants: {
    variant: { primary: "...", secondary: "..." },
    size: { sm: "...", lg: "..." },
  },
});
```

### Builder Pattern (via props composition)

Construct complex UIs by chaining props:

```tsx
<Button 
  variant="primary"
  size="lg"
  leftIcon={<Icon />}
  rightIcon={<Arrow />}
  loading
  disabled
/>
```

---

## 2. Component Creation Process

### Step 1: Analyze the Design (from Pencil)

Look at the design and identify:
- **Variants**: What changes between instances? (primary, secondary, link)
- **Sizes**: Are there different sizes? (sm, default, lg)
- **States**: What states exist? (default, hover, disabled, loading)
- **Props**: What data does the component need? (children, onClick, etc.)

Example from Pencil - Submit Button:
```
- Background: $accent-green (#10B981)
- Text: "roast_my_code" in black
- Padding: [10, 24] (py-2.5 px-6)
- Font: JetBrains Mono, 13px
```

### Step 2: Define the Component API

Decide what props the component will accept:

```tsx
interface ButtonProps {
  // Required
  children: React.ReactNode;
  
  // Optional - Variant
  variant?: "primary" | "secondary" | "link";
  
  // Optional - Size
  size?: "sm" | "default" | "lg";
  
  // Optional - Behavior
  disabled?: boolean;
  loading?: boolean;
  
  // Optional - HTML props
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  
  // Optional - Styling override
  className?: string;
}
```

### Step 3: Choose the Implementation Strategy

| Scenario | Tool |
|----------|------|
| Simple component with few variants | tailwind-variants (tv) |
| Complex with nested components | React composition |
| Global state needed | Context API |
| Data fetching | TanStack Query |

### Step 4: Implement the Component

Follow the pattern in `button.tsx`:

```tsx
// 1. Import dependencies
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

// 2. Define variants using tv()
const componentName = tv({
  base: "shared styles for all variants",
  variants: {
    variant: {
      primary: "primary specific styles",
      secondary: "secondary specific styles",
    },
    size: {
      sm: "small size styles",
      default: "default size styles",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "default",
  },
});

// 3. Define Props interface
export interface ComponentNameProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof componentName> {}

// 4. Create the component
export function ComponentName({ 
  className, 
  variant, 
  size, 
  ...props 
}: ComponentNameProps) {
  return (
    <element 
      className={cn(componentName({ variant, size }), className)}
      {...props}
    />
  );
}
```

### Step 5: Create Examples Page

Create a demo page at `/src/app/examples/page.tsx` to showcase:
- All variants
- All sizes
- All states (disabled, loading)
- Common use cases

### Step 6: Document the Component

Add JSDoc comments for important props:

```tsx
/**
 * The visual style of the button
 * @default "primary"
 */
variant?: "primary" | "secondary" | "link";
```

---

## 3. Styling Rules

### Use Design Tokens

Always use CSS variables defined in `globals.css`:

```tsx
// ✅ Use tokens
className="bg-accent-green text-text-primary"

// ❌ Hardcoded values
className="bg-[#10B981] text-[#E5E5E5]"
```

### Use tailwind-merge

Use `cn()` for combining classes:

```tsx
// ✅ Correct
className={cn(buttonVariants({ variant }), className)}

// ❌ Missing merge
className={`${buttonVariants({ variant })} ${className}`}
```

### Use Responsive Classes

```tsx
// ✅ Responsive
<Button className="text-sm md:text-base lg:text-lg" />

// ❌ Overly specific - avoid unless necessary
<Button className="text-base" />
```

---

## 4. File Structure

```
src/
├── components/
│   └── ui/              # Generic UI components
│       ├── button.tsx   # Component + variants
│       ├── input.tsx
│       └── index.ts     # Barrel export (optional)
├── lib/
│   └── utils.ts         # cn() function
└── app/
    └── examples/
        └── page.tsx     # Demo page
```

---

## 5. Common Mistakes to Avoid

### ❌ Creating Components for Each Variant

```tsx
// Bad
export function PrimaryButton() {}
export function SecondaryButton() {}
export function LinkButton() {}

// Good - single component with variants
export function Button({ variant = "primary" }) {}
```

### ❌ Hardcoding Colors

```tsx
// Bad
className="bg-green-500"

// Good - use design tokens
className="bg-accent-green"
```

### ❌ Using Label Instead of Children

```tsx
// Bad
interface ButtonProps { label: string }

// Good
interface ButtonProps { children: React.ReactNode }
```

### ❌ Forgetting to Merge Classes

```tsx
// Bad - user className gets overwritten
<button className={baseStyles} />

// Good
<button className={cn(baseStyles, className)} />
```

### ❌ Not Extending HTML Props

```tsx
// Bad - manually listing every prop
interface ButtonProps {
  onClick: () => void;
  disabled: boolean;
  // ... forever
}

// Good - extends native props
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}
```

---

## 6. Checklist Before Creating a New Component

- [ ] Analyzed design from Pencil
- [ ] Identified variants and sizes
- [ ] Created Props interface extending HTML attributes
- [ ] Used tailwind-variants for styling
- [ ] Used cn() for class merging
- [ ] Used design tokens (not hardcoded values)
- [ ] Created examples page
- [ ] Added JSDoc comments
- [ ] Follows existing file structure

---

## 7. Example: Button Component Full Process

### Design Analysis (from Pencil)
- **Primary**: Green background (#10B981), black text
- **Secondary**: Transparent, border, white text
- **Link**: Transparent, subtle border, gray text
- **Danger**: Red background (#EF4444), white text
- **Sizes**: sm (py-2 px-4), default (py-2.5 px-6), lg (py-3 px-8)

### Implementation

```tsx
// src/components/ui/button.tsx
import { tv, type VariantProps } from "tailwind-variants";
import { cn } from "@/lib/utils";

const button = tv({
  base: "inline-flex items-center justify-center font-mono text-sm transition-colors...",
  variants: {
    variant: {
      primary: "bg-accent-green text-black hover:bg-accent-green/90",
      secondary: "border border-border-primary bg-transparent text-text-primary hover:bg-bg-surface",
      link: "border border-border-primary bg-transparent text-text-secondary hover:text-text-primary",
    },
    size: {
      default: "py-2.5 px-6",
      sm: "py-2 px-4",
      lg: "py-3 px-8",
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
    <button 
      className={cn(button({ variant, size }), className)} 
      {...props} 
    />
  );
}
```

### Usage Examples

```tsx
// Primary (default)
<Button>roast_my_code</Button>

// Secondary
<Button variant="secondary">share_roast</Button>

// Link
<Button variant="link">view_all &gt;&gt;</Button>

// Danger (destructive actions)
<Button variant="danger">delete_account</Button>

// Sizes
<Button size="sm">Small</Button>
```

---

## 8. Toggle Component

### Design Analysis (from Pencil)
- **Track**: rounded pill shape, 40px wide, 22px height
- **Knob**: circular, 16px, slides 18px when on
- **Colors**: Green (#10B981) when on, Gray (#6B7280) when off
- **Label**: JetBrains Mono, 12px

### Implementation

```tsx
// src/components/ui/toggle.tsx
"use client";

import { tv } from "tailwind-variants";
import { cn } from "@/lib/utils";

export interface ToggleProps {
  label?: string;
  size?: "sm" | "default" | "lg";
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
}

export function Toggle({ label, size, checked, onChange, className }: ToggleProps) {
  // Implementation using custom toggle UI (not native checkbox)
}
```

### Usage Examples

```tsx
<Toggle label="roast mode" checked={false} />
<Toggle label="roast mode" checked={true} />
```

---

## 9. Badge Component

### Design Analysis (from Pencil)
- **Dot**: 8px circle, colored by variant
- **Text**: JetBrains Mono, 12-13px
- **Variants**: critical (red), warning (amber), good (green), verdict (red)

### Implementation

```tsx
// src/components/ui/badge.tsx
import { tv } from "tailwind-variants";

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
      sm: { dot: "w-2 h-2", text: "text-xs" },
      default: { dot: "w-2 h-2", text: "text-sm" },
    },
  },
});

export type BadgeProps = VariantProps<typeof badge> & { children: React.ReactNode };
```

### Usage Examples

```tsx
<Badge variant="critical">critical</Badge>
<Badge variant="warning">warning</Badge>
<Badge variant="good">good</Badge>
<Badge variant="verdict">needs_serious_help</Badge>
```

---

## 10. Card Component

### Design Analysis (from Pencil)
- **Structure**: Header (badge), Title, Description
- **Padding**: 20px (p-5)
- **Border**: 1px solid border-primary
- **Background**: bg-surface

### Implementation

```tsx
// src/components/ui/card.tsx
import { tv } from "tailwind-variants";

const card = tv({
  base: "w-full p-5 border border-border-primary bg-bg-surface rounded-lg",
  variants: {
    variant: {
      default: "border-border-primary",
      error: "border-red-accent/50",
      success: "border-accent-green/50",
    },
  },
});

export function Card(props) // Container
export function CardHeader(props) // Flex, gap-2
export function CardTitle(props) // font-mono text-base text-text-primary
export function CardDescription(props) // font-mono text-sm text-text-secondary leading-relaxed
export function CardContent(props) // space-y-3
```

### Usage Examples

```tsx
<Card>
  <CardHeader>
    <Badge variant="critical">critical</Badge>
  </CardHeader>
  <CardContent>
    <CardTitle>using var instead of const/let</CardTitle>
    <CardDescription>the var keyword is function-scoped...</CardDescription>
  </CardContent>
</Card>
```

---

## 11. CodeBlock Component (Server Component)

### Design Analysis (from Pencil)
- **Header**: 40px height, file dots (red/amber/green), filename
- **Code area**: bg-input, syntax highlighting via Shiki
- **Font**: JetBrains Mono, 13px

### Implementation

```tsx
// src/components/ui/code-block.tsx (Server Component)
import { codeToHtml } from "shiki";

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export async function CodeBlock({ code, language = "javascript", filename }: CodeBlockProps) {
  const html = await codeToHtml(code, { lang: language, theme: "github-dark" });
  // Render with header if filename provided
}
```

### Usage Examples

```tsx
<CodeBlock
  code={`function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
}`}
  language="javascript"
  filename="calculate.js"
/>
```

---

## 12. DiffLine Component

### Design Analysis (from Pencil)
- **Types**: removed (-), added (+), context ( )
- **Removed**: bg-[#1A0A0A], red prefix, gray code
- **Added**: bg-[#0A1A0F], green prefix, white code
- **Context**: no bg, gray prefix, gray code

### Implementation

```tsx
// src/components/ui/diff-line.tsx
export interface DiffLineProps {
  type: "removed" | "added" | "context";
  children: React.ReactNode;
}

export function DiffLine({ type, children }) {
  // Render with appropriate colors based on type
}

export function DiffGroup(props) // Flex column container
```

### Usage Examples

```tsx
<DiffGroup>
  <DiffLine type="removed">var total = 0;</DiffLine>
  <DiffLine type="added">const total = 0;</DiffLine>
  <DiffLine type="context">for (let i = 0; i &lt; items.length; i++) {"{"}</DiffLine>
</DiffGroup>
```

---

## 13. TableRow Component

### Design Analysis (from Pencil)
- **Structure**: RankCell | ScoreCell | CodePreviewCell | LanguageCell
- **Padding**: py-5 px-4
- **Border**: bottom 1px border-primary

### Implementation

```tsx
// src/components/ui/table-row.tsx
export function TableRow(props) // Flex container
export function RankCell(props) // w-10, text-text-tertiary
export function ScoreCell(props) // w-16, colored by variant
export function CodePreviewCell(props) // flex-1, text-text-secondary
export function LanguageCell(props) // w-24, text-text-tertiary
```

### Usage Examples

```tsx
<TableRow>
  <RankCell>#1</RankCell>
  <ScoreCell variant="critical">2.1</ScoreCell>
  <CodePreviewCell>function calculateTotal(items) {"{"}...</CodePreviewCell>
  <LanguageCell>javascript</LanguageCell>
</TableRow>
```

---

## 14. ScoreRing Component

### Design Analysis (from Pencil)
- **Size**: 180px diameter
- **Ring**: 4px stroke, gradient arc (green to amber)
- **Text**: Score in center (48px), /10 below (16px)
- **Color**: Green (>70%), Amber (40-70%), Red (<40%)

### Implementation

```tsx
// src/components/ui/score-ring.tsx
import { tv } from "tailwind-variants";

const scoreRing = tv({
  base: "relative inline-flex items-center justify-center",
  variants: {
    size: { sm: "w-24 h-24", default: "w-36 h-36", lg: "w-48 h-48" },
  },
});

export interface ScoreRingProps {
  score: number;
  maxScore?: number;
  size?: "sm" | "default" | "lg";
}
```

### Usage Examples

```tsx
<ScoreRing score={3.5} />
<ScoreRing score={8.5} size="lg" />
<ScoreRing score={5.0} variant="warning" />
```

---

## 15. Typography Components

### Design Analysis (from Pencil)
- **Hero**: JetBrains Mono, 36px, bold, text-primary
- **Section Title**: JetBrains Mono, 14-24px, bold, "// " prefix in green
- **Description**: IBM Plex Mono, 14px, text-secondary
- **Meta**: JetBrains Mono, 12px, text-tertiary
- **Code**: JetBrains Mono, 13px, syntax color (#FFC799)
- **Label**: JetBrains Mono, 12px, text-secondary

### Implementation

```tsx
// src/components/ui/typography.tsx
export function HeroText(props) // text-4xl font-bold
export function SectionTitle(props) // flex, gap-2, "//" prefix
export function DescriptionText(props) // text-base, text-secondary
export function MetaText(props) // text-xs, text-tertiary
export function CodeInline(props) // text-sm, syntax color
export function LabelText(props) // text-sm, text-secondary
```

### Usage Examples

```tsx
<HeroText>paste your code. get roasted.</HeroText>
<SectionTitle>detailed_analysis</SectionTitle>
<DescriptionText>description text sample</DescriptionText>
<MetaText>lang: javascript · 7 lines</MetaText>
<CodeInline>function calculateTotal()</CodeInline>
<LabelText>Field Label</LabelText>
```

---

## 16. Client vs Server Components

Use `"use client"` for components with:
- State (useState, useReducer)
- Event handlers (onClick, onChange)
- Refs
- Effects (useEffect)

Do NOT use `"use client"` for:
- Pure presentation components
- Server Components (like CodeBlock using Shiki)
- Components passing data to children only

---

This guide ensures consistency across all UI components in the project.