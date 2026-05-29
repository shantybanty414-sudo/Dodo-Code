import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

const inputVariants = cva(
  'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-2 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: '',
        outline: 'border-input hover:bg-accent/5',
        filled: 'bg-accent/5 hover:bg-accent/10',
        flush: 'h-9 border-b border-b-border-input pl-0 pr-0',
      },
      size: {
        default: 'h-10 px-3 py-2',
        sm: 'h-9 px-2',
        lg: 'h-11 px-4 py-3',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>, VariantProps<typeof inputVariants> {
  asChild?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'input';
    return (
      <Comp
        className={clsx(inputVariants({ variant, size, className }), className)}
        ref={ref}
        {...props}
      >
        {props.children}
      </Comp>
    );
  }
);
Input.displayName = 'Input';

export { Input, inputVariants };