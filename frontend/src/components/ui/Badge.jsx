const BADGE_VARIANTS = {
  neutral: 'bg-warm-cream text-dark-brown border border-earthy-brown/25',
  success: 'bg-soft-sage text-deep-green border border-forest-green/20',
  highlight: 'bg-muted-mustard/35 text-deep-green border border-muted-mustard/70',
  accent: 'bg-terracotta/15 text-terracotta border border-terracotta/30',
  danger: 'bg-restrained-red/10 text-restrained-red border border-restrained-red/25',
  dark: 'bg-deep-green text-light-cream border border-deep-green',
};

export function Badge({ children, variant = 'neutral', className = '' }) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold leading-[1.6]',
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  );
}
