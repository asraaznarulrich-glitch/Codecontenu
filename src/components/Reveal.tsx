import { useEffect, useRef, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Keeps the original section wrapper for layout compatibility.
 * Content is visible immediately: no scroll-triggered entrance animation.
 */
export function Reveal({ children, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.classList.add('is-visible');
  }, []);

  return (
    <div ref={ref} className={`reveal-block is-visible ${className}`}>
      {children}
    </div>
  );
}
