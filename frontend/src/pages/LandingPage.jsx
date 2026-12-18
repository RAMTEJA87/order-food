import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChefHat,
  Clock,
  MapPin,
  Palette,
  Phone,
  QrCode,
  ShieldAlert,
  UtensilsCrossed,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Badge,
  Button,
  Card,
  CardBody,
  CustomerNav,
  ErrorState,
  SkeletonCard,
} from '../components/ui';
import { extractApiError } from '../lib/api';
import { fetchHealth, fetchPublicSettings } from '../lib/platformService';

export default function LandingPage() {
  const { t } = useTranslation();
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
      <CustomerNav restaurantName={settings?.restaurantName} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {error && (
          <ErrorState
            title={t('landing.backendIssueTitle')}
            message={error}
            onRetry={loadFoundationData}
            retryLabel={t('landing.retryConnection')}
          />
        )}

        {/* Hero Section */}
        <Card className="p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="success">
                  <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('landing.qrBadge')}</span>
                </Badge>
                {health && (
                  <Badge variant="highlight" data-testid="health-badge">
                    API {health.status} · DB {health.database} · Flyway v{health.flywayVersion}
                  </Badge>
                )}
              </div>

              {loading ? (
                <SkeletonCard lines={3} />
              ) : (
                <>
                  <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-deep-green leading-tight">
                    {settings?.restaurantName || t('common.platformName')}
                  </h1>
                  {settings?.tagline && (
                    <p className="text-lg sm:text-xl text-earthy-brown font-medium">
                      {settings.tagline}
                    </p>
                  )}
                  <p className="text-base text-dark-brown/90 leading-relaxed">
                    {settings?.cuisineSummary || t('landing.defaultCuisine')}
                  </p>
                </>
              )}

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
                <Link to="/menu" className="inline-flex">
                  <Button
                    variant="primary"
                    leftIcon={<UtensilsCrossed className="w-4 h-4" aria-hidden="true" />}
                  >
                    {t('common.openMenu')}
                  </Button>
                </Link>
                <Link to="/style-guide" className="inline-flex">
                  <Button
                    variant="secondary"
                    leftIcon={<Palette className="w-4 h-4" aria-hidden="true" />}
                  >
                    {t('common.styleGuide')}
                  </Button>
                </Link>
                {phoneDigits && (
                  <a href={`tel:${phoneDigits}`} className="inline-flex">
                    <Button
                      variant="secondary"
                      leftIcon={<Phone className="w-4 h-4" aria-hidden="true" />}
                    >
                      {t('landing.callPhone', { phone: settings.phone })}
                    </Button>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 bg-warm-cream/70 border border-earthy-brown/20 rounded-xl p-5 sm:p-6 space-y-4">
              <h2 className="font-editorial text-xl font-semibold text-deep-green border-b paper-divider pb-3">
                {t('landing.venueHeading')}
              </h2>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-forest-green shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-deep-green">{t('landing.addressLabel')}</p>
                    <p className="text-dark-brown/90 leading-relaxed">
                      {settings?.address || '—'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-forest-green shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-deep-green">{t('landing.phoneLabel')}</p>
                    <p className="text-dark-brown/90">{settings?.phone || '—'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ChefHat className="w-5 h-5 text-forest-green shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-deep-green">{t('landing.servicesLabel')}</p>
                    <p className="text-dark-brown/90">{settings?.servicesSummary || '—'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Foundation Status Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <Card>
            <CardBody className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-earthy-brown">
                  {t('landing.backendCardLabel')}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-forest-green" aria-hidden="true" />
              </div>
              <p className="font-editorial text-lg font-semibold text-deep-green">
                {health
                  ? t('landing.backendCardTitle', { status: health.status })
                  : t('landing.backendCardPending')}
              </p>
              <p className="text-sm text-dark-brown/85 leading-relaxed">
                {t('landing.backendCardDesc')}
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardBody className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-earthy-brown">
                  {t('landing.dbCardLabel')}
                </span>
                <Clock className="w-4 h-4 text-forest-green" aria-hidden="true" />
              </div>
              <p className="font-editorial text-lg font-semibold text-deep-green">
                {health
                  ? t('landing.dbCardTitle', { status: health.database })
                  : t('landing.dbCardPending')}
              </p>
              <p className="text-sm text-dark-brown/85 leading-relaxed">
                {t('landing.dbCardDesc', { version: health?.flywayVersion ?? '—' })}
              </p>
            </CardBody>
          </Card>

          <Card className="bg-soft-sage/55 border-forest-green/20">
            <CardBody className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-forest-green">
                  {t('landing.whiteLabelLabel')}
                </span>
                <Badge variant="highlight">{t('landing.whiteLabelBadge')}</Badge>
              </div>
              <p className="font-editorial text-lg font-semibold text-deep-green">
                {t('landing.whiteLabelTitle')}
              </p>
              <p className="text-sm text-dark-brown/85 leading-relaxed">
                {t('landing.whiteLabelDesc')}
              </p>
            </CardBody>
          </Card>
        </section>
      </main>

      <footer className="bg-deep-green text-light-cream/90 border-t border-earthy-brown/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-mustard font-medium">
            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{settings?.houseRule || '—'}</span>
          </div>
          <p className="text-light-cream/75 text-xs sm:text-sm">
            {settings?.restaurantName || t('common.platformName')} · {t('common.poweredBy')}
          </p>
        </div>
      </footer>
    </div>
  );
}
