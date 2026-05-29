import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';

const card = cva(
  'rounded-sm border border-bg bg-background p-4',
  {
    variants: {
      variant: {
        default: '',
        outline: 'border-border',
        elevated: 'shadow-md',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const cardHeader = cva(
  'flex flex-col space-y-1.5 pb-6',
  {
    variants: {
      variant: {
        default: '',
        title: 'pb-4',
        content: 'pb-2',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const cardTitle = cva(
  'text-lg font-semibold leading-none tracking-tight',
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

const cardContent = cva(
  'flex flex-col space-y-1.5',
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

const cardDescription = cva(
  'text-sm',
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

const cardFooter = cva(
  'flex flex-col-reverse space-y-1.5 pt-6',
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

interface CardProps extends React.ComponentPropsWithoutRef<'div'>, VariantProps<typeof card> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(card({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
Card.displayName = 'Card';

interface CardHeaderProps extends React.ComponentPropsWithoutRef<'div'>, VariantProps<typeof cardHeader> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(cardHeader({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
CardHeader.displayName = 'CardHeader';

interface CardTitleProps extends React.ComponentPropsWithoutRef<'div'>, VariantProps<typeof cardTitle> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const CardTitle = React.forwardRef<HTMLDivElement, CardTitleProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(cardTitle({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
CardTitle.displayName = 'CardTitle';

interface CardContentProps extends React.ComponentPropsWithoutRef<'div'>, VariantProps<typeof cardContent> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(cardContent({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
CardContent.displayName = 'CardContent';

interface CardDescriptionProps extends React.ComponentPropsWithoutRef<'div'>, VariantProps<typeof cardDescription> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const CardDescription = React.forwardRef<HTMLDivElement, CardDescriptionProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(cardDescription({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
CardDescription.displayName = 'CardDescription';

interface CardFooterProps extends React.ComponentPropsWithoutRef<'div'>, VariantProps<typeof cardFooter> {
  children?: React.ReactNode;
  asChild?: boolean;
}

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, variant, children, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        className={clsx(cardFooter({ variant, className }), className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter };