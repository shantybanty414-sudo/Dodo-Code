import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

const accordion = cva('space-y-1', {
  variants: {
    variant: {
      default: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const accordionItem = cva('rounded-border border', {
  variants: {
    variant: {
      default: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

const accordionTrigger = cva(
  'flex w-full items-center justify-between p-4 text-left text-sm font-default transition-all focus-underline focus-underline-offset-2 data-[state=open]:accent-background data-[state=open]:accent-foreground',
  {
    variants: {
      variant: {
        default: '',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const accordionContent = cva(
  'h-[0px] overflow-hidden text-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:duration-300 data-[state=closed]:duration-200 data-[state=open]:ease-out data-[state=closed]:ease-in data-[state=open]:h-auto data-[state=closed]:h-[0px] p-4',
  {
    variants: {
      variant: {
        default: '',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

interface AccordionProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root>, VariantProps<typeof accordion> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(accordion({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        <AccordionPrimitive.Root {...props} type="multiple" value={[]} onValueChange={() => {}} >
          {children}
        </AccordionPrimitive.Root>
      </Comp>
    );
  }
);
Accordion.displayName = AccordionPrimitive.Root.displayName;

interface AccordionItemProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>, VariantProps<typeof accordionItem> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(accordionItem({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
AccordionItem.displayName = AccordionPrimitive.Item.displayName;

interface AccordionTriggerProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>, VariantProps<typeof accordionTrigger> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={clsx(accordionTrigger({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

interface AccordionContentProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>, VariantProps<typeof accordionContent> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const AccordionContent = React.forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(accordionContent({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };