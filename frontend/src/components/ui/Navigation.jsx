import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChefHat,
  Globe,
  Menu as MenuIcon,
  Receipt,
  Settings,
  ShoppingBag,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from './Badge';

export function LanguageSwitcher({ className = '', inverted = false }) {
  const { i18n, t } = useTranslation();
  const isTelugu = i18n.language === 'te';

  const toggleLanguage = (targetLang) => {
    if (i18n.language !== targetLang) {
      i18n.changeLanguage(targetLang);
    }
  };

  return (
    <div
      className={[
        'inline-flex items-center rounded-lg p-1 border',
        inverted
          ? 'bg-forest-green/70 border-soft-sage/25'
          : 'bg-warm-cream border-earthy-brown/25',
        className,
      ].join(' ')}
      role="group"
      aria-label={t('common.switchLanguage')}
    >
      <span className="px-2 inline-flex items-center" aria-hidden="true">
        <Globe
          className={`w-4 h-4 ${inverted ? 'text-muted-mustard' : 'text-forest-green'}`}
        />
      </span>
      <button
        type="button"
        onClick={() => toggleLanguage('en')}
        aria-pressed={!isTelugu}
        className={[
          'min-h-[38px] px-3 py-1 rounded-md text-xs sm:text-sm font-semibold leading-[1.5] transition-colors cursor-pointer',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-mustard',
          !isTelugu
            ? inverted
              ? 'bg-light-cream text-deep-green'
              : 'bg-forest-green text-light-cream'
            : inverted
              ? 'text-light-cream/90 hover:text-light-cream'
              : 'text-dark-brown hover:bg-soft-sage/50',
        ].join(' ')}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => toggleLanguage('te')}
        aria-pressed={isTelugu}
        className={[
          'min-h-[38px] px-3 py-1 rounded-md text-xs sm:text-sm font-semibold leading-[1.5] transition-colors cursor-pointer',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-mustard',
          isTelugu
            ? inverted
              ? 'bg-light-cream text-deep-green'
              : 'bg-forest-green text-light-cream'
            : inverted
              ? 'text-light-cream/90 hover:text-light-cream'
              : 'text-dark-brown hover:bg-soft-sage/50',
        ].join(' ')}
      >
        తెలుగు
      </button>
    </div>
  );
}

export function CustomerNav({
  restaurantName,
  cartCount = 0,
  onCartClick,
}) {
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: t('nav.menu'), to: '/menu' },
    { label: t('nav.specials'), to: '/specials' },
    { label: t('nav.catering'), to: '/catering' },
    { label: t('common.styleGuide'), to: '/style-guide' },
  ];

  return (
    <header className="bg-deep-green text-light-cream border-b border-earthy-brown/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/"
            className="w-11 h-11 rounded-lg bg-forest-green border border-muted-mustard/45 flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-mustard"
          >
            <UtensilsCrossed className="w-5 h-5 text-muted-mustard" aria-hidden="true" />
          </Link>
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-widest text-muted-mustard font-medium">
              {t('common.platformName')}
            </p>
            <p className="font-editorial text-lg sm:text-xl font-bold text-light-cream leading-snug break-words">
              {restaurantName || t('common.platformName')}
            </p>
          </div>
        </div>

        {/* Desktop Links */}
        <nav aria-label={t('nav.customerPortal')} className="hidden md:flex items-center gap-2">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="min-h-[44px] inline-flex items-center px-3.5 py-2 rounded-lg text-sm font-medium text-light-cream/90 hover:bg-forest-green hover:text-light-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-mustard"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 flex-wrap">
          <LanguageSwitcher inverted />

          {onCartClick && (
            <button
              type="button"
              onClick={onCartClick}
              className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-muted-mustard text-deep-green font-semibold text-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-cream cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t('nav.cart')}</span>
              {cartCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-deep-green text-light-cream text-xs leading-none">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={t('nav.openNavigation')}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-forest-green text-light-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-mustard cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label={t('nav.customerPortal')}
          className="md:hidden px-4 pb-4 pt-2 border-t border-forest-green flex flex-col gap-1.5 bg-deep-green"
        >
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center px-3.5 py-2 rounded-lg text-sm font-medium text-light-cream hover:bg-forest-green"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function StaffNav({
  role = 'ADMIN',
  restaurantName,
  activePath = '/admin/dashboard',
}) {
  const { t } = useTranslation();

  const staffLinks = [
    { label: t('nav.kitchen'), to: '/kitchen/orders', icon: ChefHat },
    { label: t('nav.cashier'), to: '/cashier/orders', icon: Receipt },
    { label: t('nav.admin'), to: '/admin/dashboard', icon: Settings },
  ];

  return (
    <aside
      aria-label={t('nav.staffPortal')}
      className="bg-deep-green text-light-cream rounded-xl border border-earthy-brown/30 p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
    >
      <div className="flex flex-wrap items-center gap-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-mustard font-semibold">
            {t('nav.staffPortal')}
          </p>
          <p className="font-editorial text-lg font-bold text-light-cream">
            {restaurantName || t('common.platformName')}
          </p>
        </div>
        <Badge variant="highlight">{role}</Badge>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {staffLinks.map((item) => {
          const Icon = item.icon;
          const isActive = activePath === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={[
                'min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-mustard',
                isActive
                  ? 'bg-forest-green text-light-cream border border-muted-mustard/60'
                  : 'text-light-cream/85 hover:bg-forest-green/60',
              ].join(' ')}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
        <LanguageSwitcher inverted />
      </div>
    </aside>
  );
}
