import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

const textareaVariants = cva(
  'flex min-h-[20px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-2 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none',
  {
    variants: {
      variant: {
        default: '',
        outline: 'border-input hover:bg-accent/5',
        filled: 'bg-accent/5 hover:bg-accent/10',
        flush: 'h-9 border-b border-b-border-input pl-0 pr-0',
      },
      size: {
        default: 'min-h-[20px] px-3 py-2',
        sm: 'min-h-[20px] px-2',
        lg: 'min-h-[20px] px-4 py-3',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement>, VariantProps<typeof textareaVariants> {
  asChild?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'textarea';
    return (
      <Comp
        className={clsx(textareaVariants({ variant, size, className }), className)}
        ref={ref}
        {...props}
      >
        {props.children}
      </Comp>
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea, textareaVariants };