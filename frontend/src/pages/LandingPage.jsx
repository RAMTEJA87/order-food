import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChefHat,
  Clock,
  MapPin,
  Phone,
  QrCode,
  RefreshCw,
  ShieldAlert,
  UtensilsCrossed,
} from 'lucide-react';
import { extractApiError } from '../lib/api';
import { fetchHealth, fetchPublicSettings } from '../lib/platformService';

export default function LandingPage() {
  const [health, setHealth] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadFoundationData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [healthData, settingsData] = await Promise.all([
        fetchHealth(),
        fetchPublicSettings(),
      ]);
      setHealth(healthData);
      setSettings(settingsData);
    } catch (err) {
      setError(extractApiError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFoundationData();
  }, [loadFoundationData]);

  const phoneDigits = settings?.phone ? settings.phone.replace(/\s+/g, '') : '';

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream text-dark-brown">
      {/* Top Header */}
      <header className="bg-deep-green text-light-cream border-b border-earthy-brown/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-forest-green border border-muted-mustard/50 flex items-center justify-center shrink-0">
              <UtensilsCrossed className="w-5 h-5 text-muted-mustard" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-mustard font-medium">
                Smart Dhaba Platform
              </p>
              <h1 className="font-editorial text-xl sm:text-2xl font-bold text-light-cream leading-tight">
                {settings?.restaurantName || 'Loading restaurant…'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {loading ? (
              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-forest-green text-light-cream text-xs sm:text-sm">
                <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                Checking API…
              </span>
            ) : error ? (
              <button
                type="button"
                onClick={loadFoundationData}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-terracotta text-light-cream text-sm font-medium hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-muted-mustard cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                Retry Connection
              </button>
            ) : (
              <span
                data-testid="health-badge"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-forest-green border border-soft-sage/30 text-light-cream text-xs sm:text-sm font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-muted-mustard shrink-0" aria-hidden="true" />
                <span>
                  API {health?.status} · DB {health?.database} · Flyway v{health?.flywayVersion}
                </span>
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {error && (
          <div
            role="alert"
            className="bg-light-cream border border-terracotta/50 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-deep-green">Backend Connection Issue</p>
                <p className="text-sm text-dark-brown/90 mt-0.5">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={loadFoundationData}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-forest-green text-light-cream text-sm font-medium hover:bg-deep-green focus:outline-none focus:ring-2 focus:ring-forest-green shrink-0 cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {/* Hero Section */}
        <section className="bg-light-cream border border-earthy-brown/20 rounded-2xl p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-soft-sage text-deep-green text-xs sm:text-sm font-medium">
                <QrCode className="w-4 h-4 text-forest-green" aria-hidden="true" />
                <span>QR Ordering · Dine-in &amp; Takeaway</span>
              </div>

              {loading ? (
                <div className="space-y-3 animate-pulse">
                  <div className="h-9 bg-soft-sage/70 rounded w-3/4" />
                  <div className="h-5 bg-soft-sage/50 rounded w-full" />
                  <div className="h-5 bg-soft-sage/50 rounded w-5/6" />
                </div>
              ) : (
                <>
                  <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-deep-green leading-tight">
                    {settings?.restaurantName || 'Restaurant Profile Unavailable'}
                  </h2>
                  {settings?.tagline && (
                    <p className="text-lg sm:text-xl text-earthy-brown font-medium">
                      {settings.tagline}
                    </p>
                  )}
                  <p className="text-base text-dark-brown/90 leading-relaxed">
                    {settings?.cuisineSummary ||
                      'Freshly prepared traditional dishes served hot for dine-in and takeaway.'}
                  </p>
                </>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  disabled
                  title="Customer menu launches in Phase 4"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-forest-green text-light-cream font-medium text-sm sm:text-base opacity-90 cursor-not-allowed"
                >
                  <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                  Browse Menu (Coming in Phase 4)
                </button>
                {phoneDigits && (
                  <a
                    href={`tel:${phoneDigits}`}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-light-cream border border-forest-green text-forest-green font-medium text-sm sm:text-base hover:bg-soft-sage/40 focus:outline-none focus:ring-2 focus:ring-forest-green"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Call {settings.phone}
                  </a>
                )}
              </div>
            </div>

            {/* Info Card */}
            <div className="lg:col-span-5 bg-warm-cream/70 border border-earthy-brown/20 rounded-xl p-5 sm:p-6 space-y-4">
              <h3 className="font-editorial text-xl font-semibold text-deep-green border-b border-earthy-brown/20 pb-3">
                Kitchen &amp; Venue Details
              </h3>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-forest-green shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-deep-green">Address</p>
                    <p className="text-dark-brown/90 leading-relaxed">
                      {settings?.address || 'Configured in restaurant_settings'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-forest-green shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-deep-green">Phone &amp; WhatsApp</p>
                    <p className="text-dark-brown/90">{settings?.phone || '—'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ChefHat className="w-5 h-5 text-forest-green shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-deep-green">Services</p>
                    <p className="text-dark-brown/90">{settings?.servicesSummary || '—'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Foundation Status Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-light-cream border border-earthy-brown/20 rounded-xl p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-earthy-brown">
                Backend API
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-forest-green" aria-hidden="true" />
            </div>
            <p className="font-editorial text-lg font-semibold text-deep-green">
              {health ? `Status: ${health.status}` : 'Awaiting health check'}
            </p>
            <p className="text-sm text-dark-brown/85">
              GET /api/v1/health verified via Axios with CORS configured for local dev.
            </p>
          </div>

          <div className="bg-light-cream border border-earthy-brown/20 rounded-xl p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-earthy-brown">
                Database &amp; Migrations
              </span>
              <Clock className="w-4 h-4 text-forest-green" aria-hidden="true" />
            </div>
            <p className="font-editorial text-lg font-semibold text-deep-green">
              {health ? `PostgreSQL ${health.database}` : 'Pending check'}
            </p>
            <p className="text-sm text-dark-brown/85">
              Flyway baseline migration version: {health?.flywayVersion ?? '—'}
            </p>
          </div>

          <div className="bg-soft-sage/60 border border-forest-green/20 rounded-xl p-5 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-forest-green">
                White-Label Config
              </span>
              <span className="px-2 py-0.5 rounded bg-muted-mustard/40 text-deep-green text-xs font-medium">
                Phase 1
              </span>
            </div>
            <p className="font-editorial text-lg font-semibold text-deep-green">
              Database-Driven Identity
            </p>
            <p className="text-sm text-dark-brown/85">
              Restaurant profile, address, contact, and house rules load from{' '}
              <code className="text-xs bg-light-cream px-1.5 py-0.5 rounded">restaurant_settings</code>.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-deep-green text-light-cream/90 border-t border-earthy-brown/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-mustard font-medium">
            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{settings?.houseRule || 'House rules loaded from settings'}</span>
          </div>
          <p className="text-light-cream/75 text-xs sm:text-sm">
            {settings?.restaurantName || 'Smart Dhaba'} · Powered by Smart Dhaba
          </p>
        </div>
      </footer>
    </div>
  );
}
