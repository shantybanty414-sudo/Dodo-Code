import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

const tabsList = cva(
  'flex h-10 w-max items-center justify-center gap-1 rounded-md border border-input bg-background px-2',
  {
    variants: {
      variant: {
        default: '',
        outline: 'border-border',
        elevated: 'shadow-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const tabsTrigger = cva(
  'inline-flex h-10 w-max items-center justify-center rounded-sm text-sm font-medium gap-1 px-3 h-10 w-max items-center justify-center text-sm font-medium gap-1 px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm',
  {
    variants: {
      variant: {
        default: '',
        outline: 'border border-transparent',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const tabsContent = cva('mt-2', {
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

interface TabsProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>, VariantProps<typeof tabsList> {
  children?: React.RepeatNode;
  asChild?: boolean;
}

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(tabsList({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        <TabsPrimitive.Root {...props}>
          <TabsPrimitive.List className={tabsList({ variant })}>
            {children}
          </TabsPrimitive.List>
          <TabsPrimitive.Content className={tabsContent({ variant })}>{children}</TabsPrimitive.Content>
        </TabsPrimitive.Root>
      </Comp>
    );
  }
);
Tabs.displayName = TabsPrimitive.Root.displayName;

interface TabsListProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>, VariantProps<typeof tabsList> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const TabsList = React.forwardRef<HTMLUListElement, TabsListProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'ul';
    return (
      <Comp
        className={clsx(tabsList({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
TabsList.displayName = TabsPrimitive.List.displayName;

interface TabsTriggerProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Tab>, VariantProps<typeof tabsTrigger> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={clsx(tabsTrigger({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
TabsTrigger.displayName = TabsPrimitive.Tab.displayName;

interface TabsContentProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>, VariantProps<typeof tabsContent> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(tabsContent({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };