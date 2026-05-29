import * as React from 'react';
import { Switch as RadixSwitch } from '@radix-ui/react-switch';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

const switchThumb = cva('block h-4 w-4 rounded-full border-2 border-input bg-background ring-offset-2 ring-ring focus-visible:outline-none focus-visible:ring-2 data-[state=checked]:border-none data-[state=checked]:bg-primary', {
  variants: {
    variant: {
      default: '',
      colored: 'data-[state=checked]:border-none data-[state=checked]:bg-primary',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const switchTrack = cva('inline-flex h-2 w-6 items-center justify-between rounded-full border border-input bg-background transition-colors data-[state=checked]:border-primary data-[state=checked]:bg-primary', {
  variants: {
    variant: {
      default: '',
      colored: 'data-[state=checked]:border-primary data-[state=checked]:bg-primary',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

interface SwitchProps extends React.ComponentPropsWithoutRef<typeof RadixSwitch>, VariantProps<typeof switchTrack> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const Switch = React.forwardRef<HTMLSpanElement, SwitchProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'span';
    return (
      <Comp
        className={clsx(switchTrack({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
        <RadixSwitch
          className={switchThumb({ variant })}
          {...props}
        />
      </Comp>
    );
  }
);
Switch.displayName = 'Switch';

export { Switch };