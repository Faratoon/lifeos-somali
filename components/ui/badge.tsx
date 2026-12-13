import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary/10 text-primary',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        outline: 'border-border text-muted-foreground',
        sand: 'border-transparent bg-accent text-accent-foreground',
        high: 'border-transparent bg-[hsl(0_72%_95%)] text-[hsl(0_62%_40%)]',
        medium: 'border-transparent bg-[hsl(33_90%_92%)] text-[hsl(28_70%_32%)]',
        low: 'border-transparent bg-[hsl(174_45%_93%)] text-[hsl(174_60%_24%)]',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
