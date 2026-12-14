'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { isLocaleSwitching } from '@/lib/locale-switch';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
}

export default function RevealOnScroll({ children, className = '' }: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // După schimbarea limbii, secțiunea era deja pe ecran: apare direct, fără animație.
          if (isLocaleSwitching()) el.classList.add('is-instant');
          el.classList.add('in');
          io.disconnect();
        }
      },
      { rootMargin: '-10% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
