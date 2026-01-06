import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface GlassButtonProps extends React.ComponentProps<typeof Button> {
  children: React.ReactNode;
}

const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ children, className, variant = 'default', size = 'default', ...props }, ref) => {
    const glassVariants = {
      default: 'glass-button bg-primary/10 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground',
      secondary: 'glass-button bg-secondary/10 border-secondary/20 text-secondary-foreground hover:bg-secondary hover:text-secondary-foreground',
      outline: 'glass-button bg-transparent border-border hover:border-primary hover:text-primary',
      ghost: 'bg-transparent hover:bg-accent/10 text-foreground',
    };

    const glassSizes = {
      default: 'h-11 px-6',
      sm: 'h-9 px-4',
      lg: 'h-12 px-8',
      icon: 'h-10 w-10',
    };

    return (
      <Button
        ref={ref}
        variant="ghost"
        size="default"
        className={cn(
          'glass-button font-medium transition-all duration-200',
          glassVariants[variant as keyof typeof glassVariants] || glassVariants.default,
          glassSizes[size as keyof typeof glassSizes] || glassSizes.default,
          className
        )}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

GlassButton.displayName = 'GlassButton';

export { GlassButton };
