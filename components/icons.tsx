import { Sun, Moon, ArrowRight, Settings, Shield, ChevronDown } from 'lucide-react'

// Custom SVG Icons
export const Signature = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M3 17c3-3 5-9 7-9s2 8 5 8c2 0 3-3 6-3" />
    <path d="M3 20h18" />
  </svg>
)

export const Auction = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 18h12" />
    <path d="M6 14l8-8" />
    <path d="M10 2l6 6" />
    <path d="M14 6l4-4" />
    <path d="M18 10l-4-4" />
  </svg>
)

export const Bundle = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="3" y="4" width="18" height="6" rx="1.5" />
    <rect x="3" y="14" width="18" height="6" rx="1.5" />
    <path d="M8 7h.01M8 17h.01" />
  </svg>
)

export const Cashback = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12l3 3 5-6" />
  </svg>
)

export const Arrow = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 16 16"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

// Brand Mark - stylized concentric arc suggesting "return"
export const BrandMark = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <circle
      cx="12"
      cy="12"
      r="10.5"
      stroke="currentColor"
      strokeOpacity="0.35"
      strokeWidth="1"
    />
    <path
      d="M12 3a9 9 0 1 0 9 9"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="12" cy="12" r="3" fill="var(--primary)" />
  </svg>
)

// Export Lucide icons
export { Sun, Moon, ArrowRight, Settings, Shield, ChevronDown }
