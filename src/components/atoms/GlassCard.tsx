import React from 'react';
import { cn } from '../../lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
}

export function GlassCard({
  children,
  hover = false,
  className,
  ...props
}: GlassCardProps): React.ReactElement {
  return (
    <div
      className={cn(
        'rounded-xl border border-gray-800 bg-elevated/50 backdrop-blur-sm',
        hover &&
          'transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
