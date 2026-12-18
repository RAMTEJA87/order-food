import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Badge,
  Button,
  Card,
  CardBody,
  CustomerNav,
  DietDot,
  ErrorState,
  SkeletonCard,
} from '../../components/ui';
import { formatPaiseToRupees, resolveLocalizedText } from '../../lib/formatters';
import { fetchPublicSettings } from '../../lib/platformService';
import CartDrawer from '../cart/CartDrawer';
import { useCart } from '../cart/CartContext';
import ItemCustomiseModal from './ItemCustomiseModal';
import { fetchMenuCatalog, fetchMenuItemById } from './menuService';

export default function FoodDetailPage() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { totalCount, setDrawerOpen, addItem } = useCart();

  const [item, setItem] = useState(null);
  const [addons, setAddons] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [customiseOpen, setCustomiseOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError('');
    Promise.all([
      fetchMenuItemById(id, lang),
      fetchMenuCatalog({ lang }),
      fetchPublicSettings(),
    ])
      .then(([itemData, catalogData, settingsData]) => {
        setItem(itemData);
        setAddons(catalogData.addons || []);
        setSettings(settingsData);
      })
      .catch((err) => {
        setError(err.response?.data?.message || err.message || t('states.errorDescription'));
      })
      .finally(() => setLoading(false));
  }, [id, lang, t]);

  return (
    <div className="min-h-screen bg-warm-cream text-dark-brown flex flex-col">
      <CustomerNav
        restaurantName={settings?.restaurantName}
        cartCount={totalCount}
        onCartClick={() => setDrawerOpen(true)}
      />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        <Link
          to="/menu"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-green hover:underline min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('cart.browseMenu')}</span>
        </Link>

        {loading ? (
          <SkeletonCard lines={5} />
        ) : error ? (
          <ErrorState message={error} />
        ) : (
          item && (
            <Card>
              <CardBody className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <DietDot dietType={item.dietType} showLabel />
                  <Badge variant="neutral">
                    {resolveLocalizedText(lang, item.categoryNameEn, item.categoryNameTe)}
                  </Badge>
                  {item.isCombo && <Badge variant="dark">{t('food.combo')}</Badge>}
                </div>

                <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-deep-green">
                  {resolveLocalizedText(lang, item.nameEn, item.nameTe)}
                </h1>

                {(item.descriptionEn || item.descriptionTe) && (
                  <p className="text-base text-dark-brown/90 leading-relaxed">
                    {resolveLocalizedText(lang, item.descriptionEn, item.descriptionTe)}
                  </p>
                )}

                {item.variants?.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {item.variants.map((v) => (
                      <Badge key={v.id} variant="highlight">
                        {resolveLocalizedText(lang, v.labelEn, v.labelTe)}:{' '}
                        {formatPaiseToRupees(v.pricePaise)}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-xl font-bold text-deep-green">
                    {formatPaiseToRupees(item.basePricePaise) || t('food.priceUnavailable')}
                  </p>
                )}

                <Button
                  variant="primary"
                  disabled={!item.isAvailable}
                  onClick={() => setCustomiseOpen(true)}
                >
                  {item.isAvailable ? t('food.addToCart') : t('food.unavailable')}
                </Button>
              </CardBody>
            </Card>
          )
        )}
      </main>

      <ItemCustomiseModal
        isOpen={customiseOpen}
        onClose={() => setCustomiseOpen(false)}
        item={item}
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
