import type { CSSProperties, ElementType, ReactNode } from 'react';
import { isPlaceholder } from 'content/site';

/** CSS-only fade-in. `delay` is in milliseconds. */
export function Fade({
  children,
  delay = 0,
  as: Tag = 'div',
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  return (
    <Tag
      className={`fade-in ${className}`}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/**
 * Renders text, visibly marking anything that starts with "[Placeholder"
 * so unfinished content cannot be mistaken for the real thing.
 */
export function Text({
  children,
  as: Tag = 'p',
  className = '',
}: {
  children: string;
  as?: ElementType;
  className?: string;
}) {
  if (isPlaceholder(children)) {
    return (
      <Tag
        className={`border-l-2 border-dashed border-accent pl-4 italic text-muted ${className}`}
      >
        {children}
      </Tag>
    );
  }
  return <Tag className={className}>{children}</Tag>;
}

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="title text-4xl font-semibold tracking-tight sm:text-5xl">
      {children}
    </h1>
  );
}
