const S = ({ children, size = 22, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
)

export const SearchIcon = (p) => <S {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></S>
export const HeartIcon = ({ filled, ...p }) => (
  <S {...p} fill={filled ? 'currentColor' : 'none'}><path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3 4.5 6.6 4.5c2 0 3.3 1.1 4.1 2.3h.6c.8-1.2 2.1-2.3 4.1-2.3 3.6 0 5.4 3.7 3.8 6.9C19 15.6 12 20 12 20Z" /></S>
)
export const BagIcon = (p) => <S {...p}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></S>
export const MenuIcon = (p) => <S {...p}><path d="M4 7h16M4 12h16M4 17h10" /></S>
export const CloseIcon = (p) => <S {...p}><path d="M6 6l12 12M18 6 6 18" /></S>
export const ChevronIcon = (p) => <S {...p}><path d="m6 9 6 6 6-6" /></S>
export const StarIcon = (p) => <S {...p} fill="currentColor" stroke="none"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" /></S>
export const InstagramIcon = (p) => <S {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></S>
export const WhatsappIcon = (p) => (
  <S {...p}><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2L9 9.5Z" /></S>
)
export const BottleIcon = (p) => <S {...p}><rect x="6" y="9" width="12" height="12" rx="3" /><path d="M10 9V6h4v3M9 3h6v3H9z" /></S>
export const SparkIcon = (p) => <S {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></S>
export const GiftIcon = (p) => <S {...p}><rect x="3" y="9" width="18" height="12" rx="1" /><path d="M3 13h18M12 9v12M12 9S10.5 4 8 4.5 7 9 12 9Zm0 0s1.5-5 4-4.5S17 9 12 9Z" /></S>
export const DiamondIcon = (p) => <S {...p}><path d="M6 3h12l3 6-9 12L3 9l3-6Z" /><path d="M3 9h18M9 3l3 18 3-18" /></S>
export const TruckIcon = (p) => <S {...p}><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7" /><circle cx="6" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></S>
export const GlobeIcon = (p) => <S {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></S>
export const ShareIcon = (p) => <S {...p}><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6" /></S>

export const Butterfly = ({ size = 40, ...p }) => (
  <svg width={size} height={size * 0.62} viewBox="0 0 64 40" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="gGold" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#f6dc9b" /><stop offset=".5" stopColor="#c9a24b" /><stop offset="1" stopColor="#8a6421" />
      </linearGradient>
    </defs>
    <path fill="url(#gGold)" d="M32 36C26 24 14 18 2 20c6-8 20-14 30 4 10-18 24-12 30-4-12-2-24 4-30 16Z" />
    <path fill="url(#gGold)" d="M32 22C28 12 22 4 14 2c8 0 15 6 18 14 3-8 10-14 18-14-8 2-14 10-18 20Z" opacity=".8" />
  </svg>
)
