import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-forest-green text-light-cream border border-forest-green hover:bg-deep-green focus-visible:ring-forest-green',
  secondary:
    'bg-light-cream text-forest-green border border-forest-green hover:bg-soft-sage/55 focus-visible:ring-forest-green',
  destructive:
    'bg-restrained-red text-light-cream border border-restrained-red hover:bg-[#722222] focus-visible:ring-restrained-red',
  ghost:
    'bg-transparent text-deep-green border border-transparent hover:bg-soft-sage/50 focus-visible:ring-forest-green',
};

const SIZE_CLASSES = {
  sm: 'min-h-[44px] px-3.5 py-2 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-base',
  lg: 'min-h-[48px] px-6 py-3 text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon = null,
  rightIcon = null,
  className = '',
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium leading-[1.6] text-center transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-warm-cream',
        'disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        leftIcon && <span className="shrink-0 inline-flex">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!loading && rightIcon && <span className="shrink-0 inline-flex">{rightIcon}</span>}
    </button>
  );
}
