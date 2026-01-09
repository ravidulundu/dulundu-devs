import React from 'react';
import { cn } from '../../lib/utils';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  children: React.ReactNode;
  gradient?: boolean;
}

const headingStyles: Record<HeadingLevel, string> = {
  h1: 'text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight',
  h2: 'text-3xl sm:text-4xl font-bold tracking-tight',
  h3: 'text-2xl sm:text-3xl font-semibold',
  h4: 'text-xl sm:text-2xl font-semibold',
  h5: 'text-lg sm:text-xl font-medium',
  h6: 'text-base sm:text-lg font-medium',
};

export function Heading({
  as: Tag = 'h2',
  children,
  gradient = false,
  className,
  ...props
}: HeadingProps): React.ReactElement {
  return (
    <Tag
      className={cn(
        headingStyles[Tag],
        gradient &&
          'bg-gradient-to-r from-white via-primary to-primary/60 bg-clip-text text-transparent',
        !gradient && 'text-white',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
