import * as React from 'react';
import * as ColorPickerPrimitive from '@radix-ui/react-color-picker';
import { Slider } from '@radix-ui/react-slider';
import { Swatch } from '@radix-ui/react-color-picker';
import { SliderThumb } from '@radix-ui/react-slider';
import { SliderTrack } from '@radix-ui/react-slider';
import { SliderRange } from '@radix-ui/react-slider';
import { Viewport } from '@radix-ui/react-color-picker';
import { Pointer } from '@radix-ui/react-color-picker';
import { Area } from '@radix-ui/react-color-picker';
import { HueSlider } from '@radix-ui/react-color-picker';
import { AlphaSlider } from '@radix-ui/react-color-picker';
import { SwatchPreview } from '@radix-ui/react-color-picker';
import { Slider as RadixSlider } from '@radix-ui/react-slider';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

const colorPickerContent = cva(
  'z-50 min-h-[8dvh] w-fit max-h-56 min-w-[24rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md scale-95 origin-top-right data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-100 data-[state=open]:slide-in-from-top-99 data-[state=closed]:slide-in-from-top-99 data-[state=open]:slide-in-from-bottom-99',
  {
    variants: {
      variant: {
        default: '',
        outline: 'border border-input',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const colorPickerViewport = cva('p-4 h-[18rem] w-[20rem] max-h-[18rem]', {
  variants: {
    variant: {
      default: '',
      outline: 'p-4',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const colorPickerArea = cva('grid grid-cols-[50%_50%] gap-2 h-[10rem]', {
  variants: {
    variant: {
      default: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const colorPickerHueSlider = cva('relative h-[10rem] w-[2rem]', {
  variants: {
    variant: {
      default: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const colorPickerAlphaSlider = cva('relative h-[10rem] w-[2rem]', {
  variants: {
    variant: {
      default: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const colorPickerSwatch = cva('inline-flex h-8 w-8 items-center justify-center rounded-sm border border-input bg-popover', {
  variants: {
    variant: {
      default: '',
      outline: 'border border-input',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

interface ColorPickerProps extends React.ComponentPropsWithoutRef<typeof ColorPickerPrimitive.Root>, VariantProps<typeof colorPickerContent> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const ColorPicker = React.forwardRef<HTMLDivElement, ColorPickerProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(colorPickerContent({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        <ColorPickerPrimitive.Root {...props}>
          <ColorPickerPrimitive.Viewport className={colorPickerViewport({ variant })}>
            <ColorPickerPrimitive.Pointer />
            <ColorPickerPrimitive.Area className={colorPickerArea({ variant })}>
              <ColorPickerPrimitive.HueSlider
                className={colorPickerHueSlider({ variant })}
              >
                <ColorPickerPrimitive.Thumb />
              </ColorPickerPrimitive.HueSlider>
              <ColorPickerPrimitive.AlphaSlider
                className={colorPickerAlphaSlider({ variant })}
              >
                <ColorPickerPrimitive.Thumb />
              </ColorPickerPrimitive.AlphaSlider>
            </ColorPickerPrimitive.Area>
            <ColorPickerPrimitive.SwatchPreview className="h-8 w-8 items-center justify-center rounded-sm border border-input bg-popover" />
            <ColorPickerPrimitive.Swatches className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-2">
              {Array.from({ length: 12 }, (_, i) => (
                <ColorPickerPrimitive.Swatch
                  key={i}
                  value={['#ffffff', '#000000', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#800000', '#008000', '#000080', '#808080'][i]}
                  className={colorPickerSwatch({ variant })}
                />
              ))}
            </ColorPickerPrimitive.Swatches>
          </ColorPickerPrimitive.Viewport>
        </ColorPickerPrimitive.Root>
      </Comp>
    );
  }
);
ColorPicker.displayName = ColorPickerPrimitive.Root.displayName;

export { ColorPicker };