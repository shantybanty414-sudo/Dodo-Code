import * as React from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

const selectTrigger = cva(
  'align-items-center border-border rounded-md gap-2 h-10 w-full py-2 px-3 text-sm ring-offset-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-background text-foreground',
        outline: 'border border-input bg-background',
        dashed: 'border-dashed border-input bg-background',
      },
      size: {
        default: 'h-10 py-2 px-3',
        sm: 'h-9 px-2',
        lg: 'h-11 px-3',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const selectContent = cva(
  'z-50 min-h-[8dvh] w-fit max-h-56 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md scale-95 origin-top-right data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-100 data-[state=open]:slide-in-from-top-99 data-[state=closed]:slide-in-from-top-99 data-[state=open]:slide-in-from-bottom-99',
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

const selectViewport = cva('p-1', {
  variants: {
    variant: {
      default: '',
      outline: 'p-1',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const selectItem = cva(
  'flex cursor-default select-none items-center rounded-sm py-1.5 px-2 outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
  {
    variants: {
      variant: {
        default: '',
        outline: '',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const selectValue = cva('truncate', {
  variants: {
    variant: {
      default: '',
      outline: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const selectSeparator = cva('-my-1 h-px flex w-full', {
  variants: {
    variant: {
      default: '',
      outline: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const selectGroup = cva('mx-2 my-2', {
  variants: {
    variant: {
      default: '',
      outline: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const selectGroupHeading = cva('text-xs font-medium px-2', {
  variants: {
    variant: {
      default: '',
      outline: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

interface SelectProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Root>, VariantProps<typeof selectTrigger> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const Select = React.forwardRef<HTMLDivElement, SelectProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(selectTrigger({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        <SelectPrimitive.Root {...props}>
          <SelectPrimitive.Trigger className={selectTrigger({ variant })}>
            <SelectPrimitive.Viewport className={selectViewport({ variant })}>
              <SelectPrimitive.ScrollUpButton />
              <SelectPrimitive.ScrollDownButton />
              <SelectPrimitive.Content className={selectContent({ variant })}>
                {children}
              </SelectPrimitive.Content>
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Trigger>
        </SelectPrimitive.Root>
      </Comp>
    );
  }
);
Select.displayName = SelectPrimitive.Root.displayName;

interface SelectTriggerProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>, VariantProps<typeof selectTrigger> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const SelectTrigger = React.forwardRef<HTMLDivElement, SelectTriggerProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(selectTrigger({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

interface SelectContentProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>, VariantProps<typeof selectContent> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const SelectContent = React.forwardRef<HTMLDivElement, SelectContentProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(selectContent({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
SelectContent.displayName = SelectPrimitive.Content.displayName;

interface SelectItemProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>, VariantProps<typeof selectItem> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(selectItem({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
SelectItem.displayName = SelectPrimitive.Item.displayName;

interface SelectValueProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Value>, VariantProps<typeof selectValue> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const SelectValue = React.forwardRef<HTMLDivElement, SelectValueProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(selectValue({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
SelectValue.displayName = SelectPrimitive.Value.displayName;

interface SelectSeparatorProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>, VariantProps<typeof selectSeparator> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const SelectSeparator = React.forwardRef<HTMLDivElement, SelectSeparatorProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(selectSeparator({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

interface SelectGroupProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Group>, VariantProps<typeof selectGroup> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const SelectGroup = React.forwardRef<HTMLDivElement, SelectGroupProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(selectGroup({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
SelectGroup.displayName = SelectPrimitive.Group.displayName;

interface SelectGroupHeadingProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.GroupHeading>, VariantProps<typeof selectGroupHeading> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const SelectGroupHeading = React.forwardRef<HTMLDivElement, SelectGroupHeadingProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(selectGroupHeading({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
SelectGroupHeading.displayName = SelectPrimitive.GroupHeading.displayName;

export {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
  SelectSeparator,
  SelectGroup,
  SelectGroupHeading,
};