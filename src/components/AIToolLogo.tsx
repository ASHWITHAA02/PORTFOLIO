import type { AIToolCard } from '../data/portfolioData';

export function AIToolLogo({ brandKey }: { brandKey: AIToolCard['brandKey'] }) {
  switch (brandKey) {
    case 'chatgpt':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" className="fill-[#10A37F]/15 stroke-[#10A37F]/60" strokeWidth="1.2" />
          <path
            d="M16 8.5c1.8 0 3.3 1 4 2.5a4.2 4.2 0 0 1 3.4 4.1c0 1.4-.6 2.6-1.7 3.4.3 1.8-.6 3.7-2.3 4.5-1.4.7-3 .6-4.3-.2a4.3 4.3 0 0 1-5-1.5c-.9-1.2-1-2.8-.4-4.1A4.2 4.2 0 0 1 11 11.4c1-1.7 3-2.9 5-2.9Z"
            stroke="#34D399"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="2.2" fill="#34D399" />
        </svg>
      );
    case 'claude':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" className="fill-[#D97757]/15 stroke-[#D97757]/60" strokeWidth="1.2" />
          <path
            d="M16 7.5V24.5M7.5 16H24.5M10 10L22 22M22 10L10 22"
            stroke="#F4A27E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" className="fill-[#35D5FF]/15 stroke-[#35D5FF]/55" strokeWidth="1.2" />
          <path
            d="M16 7C16.9 12.2 19.8 15.1 25 16C19.8 16.9 16.9 19.8 16 25C15.1 19.8 12.2 16.9 7 16C12.2 15.1 15.1 12.2 16 7Z"
            fill="url(#gemini-grad)"
          />
          <defs>
            <linearGradient id="gemini-grad" x1="7" y1="7" x2="25" y2="25" gradientUnits="userSpaceOnUse">
              <stop stopColor="#35D5FF" />
              <stop offset="1" stopColor="#9B6CFF" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'antigravity':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" className="fill-[#9B6CFF]/20 stroke-[#9B6CFF]/65" strokeWidth="1.2" />
          <path
            d="M16 8L23 22.5H19.4L17.9 19H14.1L12.6 22.5H9L16 8Z"
            stroke="#C8B2FF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="22.5" cy="9.5" r="2" fill="#35D5FF" />
        </svg>
      );
    case 'productivity':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" className="fill-[#C8B2FF]/15 stroke-[#C8B2FF]/50" strokeWidth="1.2" />
          <rect x="9.5" y="9.5" width="5.5" height="5.5" rx="1.5" stroke="#35D5FF" strokeWidth="1.4" />
          <rect x="17" y="9.5" width="5.5" height="5.5" rx="1.5" stroke="#9B6CFF" strokeWidth="1.4" />
          <rect x="9.5" y="17" width="5.5" height="5.5" rx="1.5" stroke="#9B6CFF" strokeWidth="1.4" />
          <path d="M19.75 17V22.5M17 19.75H22.5" stroke="#35D5FF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}
