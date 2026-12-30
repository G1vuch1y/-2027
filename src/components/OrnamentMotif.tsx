import type { OrnamentType } from '../data/greetingContent';

interface OrnamentMotifProps {
  type: OrnamentType;
  className?: string;
}

export function OrnamentMotif({ type, className = 'w-10 h-10 text-[#E5C17B]' }: OrnamentMotifProps) {
  switch (type) {
    case 'snowflake':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" className={className} aria-hidden="true">
          <path d="M24 6v36M6 24h36M11.3 11.3l25.4 25.4M36.7 11.3L11.3 36.7" />
          <path d="M24 12l-3.5-3.5M24 12l3.5-3.5M24 36l-3.5 3.5M24 36l3.5 3.5" />
          <path d="M12 24l-3.5-3.5M12 24l-3.5 3.5M36 24l3.5-3.5M36 24l3.5 3.5" />
          <circle cx="24" cy="24" r="3" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M24 5l3.6 15.4L43 24l-15.4 3.6L24 43l-3.6-15.4L5 24l15.4-3.6L24 5z" />
          <path d="M24 14l1.5 8.5L34 24l-8.5 1.5L24 34l-1.5-8.5L14 24l8.5-1.5L24 14z" opacity="0.6" />
        </svg>
      );
    case 'sprig':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" className={className} aria-hidden="true">
          <path d="M10 38C18 30 28 19 38 9" />
          <path d="M17 31l-1-9M17 31l9 1M23 25l-1-8M23 25l8 1M29 19l-1-7M29 19l7 1M34 14l-1-5M34 14l5 1" />
          <circle cx="14" cy="20" r="1.4" fill="currentColor" />
          <circle cx="30" cy="30" r="1.4" fill="currentColor" />
        </svg>
      );
    case 'bell':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M24 7v4" />
          <circle cx="24" cy="12" r="2.2" />
          <path d="M13 33c0-8 3-17 11-17s11 9 11 17l3 4H10l3-4z" />
          <path d="M20.5 37a3.5 3.5 0 0 0 7 0" />
        </svg>
      );
    case 'crescent':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M31.5 34.5A14 14 0 1 1 20 9.5a11 11 0 0 0 11.5 25z" />
          <path d="M32 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="16" />
          <circle cx="24" cy="24" r="12" opacity="0.45" />
          <path d="M29.5 18.5L26 26l-7.5 3.5L22 22l7.5-3.5z" />
          <path d="M24 5v3M24 40v3M5 24h3M40 24h3" />
        </svg>
      );
  }
}
