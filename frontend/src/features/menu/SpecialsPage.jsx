import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  CustomerNav,
  EmptyState,
  ErrorState,
  FoodCard,
  FoodCardSkeleton,
} from '../../components/ui';
import { fetchPublicSettings } from '../../lib/platformService';
import CartDrawer from '../cart/CartDrawer';
import { useCart } from '../cart/CartContext';
import ItemCustomiseModal from './ItemCustomiseModal';
import { fetchDailySpecials, fetchMenuCatalog } from './menuService';

export default function SpecialsPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { totalCount, setDrawerOpen, addItem } = useCart();

  const [specials, setSpecials] = useState([]);
  const [addons, setAddons] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [customising, setCustomising] = useState({ item: null, variant: null });

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetchDailySpecials(lang),
      fetchMenuCatalog({ lang }),
      fetchPublicSettings(),
    ])
      .then(([specialsData, catalogData, settingsData]) => {
        setSpecials(specialsData || []);
        setAddons(catalogData.addons || []);
        setSettings(settingsData);
      })
      .catch((err) => setError(err.message || t('states.errorDescription')))
      .finally(() => setLoading(false));
  }, [lang, t]);

  return (
    <div className="min-h-screen bg-warm-cream text-dark-brown flex flex-col">
      <CustomerNav
        restaurantName={settings?.restaurantName}
        cartCount={totalCount}
        onCartClick={() => setDrawerOpen(true)}
      />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        <Link
          to="/menu"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-green hover:underline min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('cart.browseMenu')}</span>
        </Link>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-deep-green">
          {t('nav.specials')}
        </h1>

        {error && <ErrorState message={error} />}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <FoodCardSkeleton />
            <FoodCardSkeleton />
          </div>
        ) : specials.length === 0 ? (
          <EmptyState
            title={t('food.special')}
            description={t('states.emptyDescription')}
            actionLabel={t('cart.browseMenu')}
            onAction={() => {
              window.location.href = '/menu';
            }}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {specials.map((s) => (
              <FoodCard
                key={s.id}
                item={s.menuItem}
                onAdd={(item, variant) => setCustomising({ item, variant })}
              />
            ))}
          </div>
        )}
      </main>
      <ItemCustomiseModal
        isOpen={Boolean(customising.item)}
        onClose={() => setCustomising({ item: null, variant: null })}
        item={customising.item}
        initialVariant={customising.variant}
        addons={addons}
        onConfirm={(line) => {
          addItem(line);
          setDrawerOpen(true);
        }}
      />
      <CartDrawer />
    </div>
  );
}
