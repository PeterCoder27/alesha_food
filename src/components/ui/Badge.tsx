import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'popular' | 'new' | 'amazon' | 'especial';
  className?: string;
}

const variants: Record<string, string> = {
  default: 'bg-gray-100 text-gray-700',
  popular:  'bg-[#f4951f] text-white',
  new:      'bg-[#006837] text-white',
  amazon:   'bg-[#1d150b] text-[#f4951f]',
  especial: 'bg-[#f4951f]/15 text-[#d97f10] border border-[#f4951f]/30',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
