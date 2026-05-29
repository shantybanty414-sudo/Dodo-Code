import * as React from 'react';
import { Slider as RadixSlider } from '@radix-ui/react-slider';
import { SliderThumb } from '@radix-ui/react-slider';
import { SliderTrack } from '@radix-ui/react-slider';
import { SliderRange } from '@radix-ui/react-slider';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

const sliderTrack = cva('h-2 w-full rounded bg-muted/50', {
  variants: {
    variant: {
      default: '',
      filled: 'bg-primary bg-opacity-20',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const sliderThumb = cva('block h-4 w-4 rounded-full border-2 border-primary bg-primary ring-offset-2 ring-ring focus-visible:outline-none focus-visible:ring-2', {
  variants: {
    variant: {
      default: '',
      filled: 'bg-white',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const sliderRange = cva('h-2 rounded bg-primary', {
  variants: {
    variant: {
      default: '',
      filled: 'bg-primary',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

interface SliderProps extends React.ComponentPropsWithoutRef<typeof RadixSlider>, VariantProps<typeof sliderTrack> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(sliderTrack({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        <SliderRange className={sliderRange({ variant })} />
        <SliderThumb className={sliderThumb({ variant })} />
        {children}
      </Comp>
    );
  }
);
Slider.displayName = 'Slider';

export { Slider };