import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  MessageCircle,
  Phone,
  Search,
  Sparkles,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Badge,
  Button,
  Card,
  CardBody,
  CustomerNav,
  EmptyState,
  ErrorState,
  FoodCard,
  FoodCardSkeleton,
  Input,
} from '../../components/ui';
import { formatPaiseToRupees, resolveLocalizedText } from '../../lib/formatters';
import { fetchPublicSettings } from '../../lib/platformService';
import CartDrawer from '../cart/CartDrawer';
import { useCart } from '../cart/CartContext';
import ItemCustomiseModal from './ItemCustomiseModal';
import { fetchMenuCatalog } from './menuService';

const FILTER_CHIPS = [
  { key: 'ALL', type: 'reset' },
  { key: 'VEG', type: 'diet', value: 'VEG' },
  { key: 'NON_VEG', type: 'diet', value: 'NON_VEG' },
  { key: 'EGG', type: 'diet', value: 'EGG' },
  { key: 'STARTERS', type: 'section', value: 'STARTERS' },
  { key: 'BIRYANI', type: 'station', value: 'BIRYANI' },
  { key: 'CURRIES', type: 'section', value: 'CURRIES' },
  { key: 'BREADS', type: 'section', value: 'BREADS' },
];

export default function MenuPage() {
  const { category: routeCategorySlug } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { totalCount, setDrawerOpen, addItem } = useCart();

  const [catalog, setCatalog] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeChip, setActiveChip] = useState('ALL');
  const [collapsedCategories, setCollapsedCategories] = useState({});
  const [customising, setCustomising] = useState({ item: null, variant: null });

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [menuData, settingsData] = await Promise.all([
        fetchMenuCatalog({ lang }),
        fetchPublicSettings(),
      ]);
      setCatalog(menuData);
      setSettings(settingsData);
    } catch (err) {
      setError(err.response?.data?.message || err.message || t('states.errorDescription'));
    } finally {
      setLoading(false);
    }
  }, [lang, t]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const categories = catalog?.categories || [];
  const allItems = catalog?.items || [];
  const addons = catalog?.addons || [];

  const filteredItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const chip = FILTER_CHIPS.find((c) => c.key === activeChip);

    return allItems.filter((item) => {
      if (routeCategorySlug && item.categorySlug !== routeCategorySlug) {
        return false;
      }
      if (chip?.type === 'diet' && item.dietType !== chip.value) {
        return false;
      }
      if (chip?.type === 'section') {
        const cat = categories.find((c) => c.id === item.categoryId);
        if (!cat || cat.sectionGroup !== chip.value) return false;
      }
      if (chip?.type === 'station' && item.categoryStation !== chip.value) {
        return false;
      }
      if (q) {
        const haystack = [
          item.nameEn,
          item.nameTe,
          item.descriptionEn,
          item.descriptionTe,
          item.categoryNameEn,
          item.categoryNameTe,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [allItems, categories, activeChip, searchTerm, routeCategorySlug]);

  const familyPacks = useMemo(
    () => filteredItems.filter((item) => item.isCombo),
    [filteredItems]
  );

  const groupedByCategory = useMemo(() => {
    const visibleCategories = routeCategorySlug
      ? categories.filter((c) => c.slug === routeCategorySlug)
      : categories;

    return visibleCategories.map((cat) => ({
      category: cat,
      items: filteredItems.filter((item) => item.categoryId === cat.id),
    }));
  }, [categories, filteredItems, routeCategorySlug]);

  const toggleCategory = (slug) => {
    setCollapsedCategories((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const phoneRaw = settings?.phone || '';
  const phoneDigits = phoneRaw.replace(/\D/g, '');
  const whatsappDigits = (settings?.whatsappNumber || phoneRaw).replace(/\D/g, '');
  const whatsappUrl = whatsappDigits
    ? `https://wa.me/${whatsappDigits.length === 10 ? `91${whatsappDigits}` : whatsappDigits}`
    : null;

  const formattedLastUpdate = catalog?.lastPriceUpdate
    ? new Date(catalog.lastPriceUpdate).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  return (
    <div className="min-h-screen bg-warm-cream text-dark-brown flex flex-col">
      <CustomerNav
        restaurantName={settings?.restaurantName}
        cartCount={totalCount}
        onCartClick={() => setDrawerOpen(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Party & Outdoor Catering Banner */}
        {settings && (
          <div className="bg-deep-green text-light-cream rounded-xl p-4 sm:p-5 border border-muted-mustard/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-(--shadow-warm-sm)">
            <div className="space-y-1">
              <p className="text-sm sm:text-base font-semibold text-muted-mustard">
                {t('menu.cateringBanner', { phone: settings.phone })}
              </p>
              <p className="text-xs sm:text-sm text-light-cream/85">
                {settings.servicesSummary}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              {phoneDigits && (
                <a
                  href={`tel:${phoneDigits}`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-light-cream text-deep-green text-sm font-semibold hover:bg-soft-sage"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{t('common.callNow')}</span>
                </a>
              )}
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-forest-green border border-muted-mustard/50 text-light-cream text-sm font-semibold hover:bg-forest-green/80"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t('common.whatsapp')}</span>
                </a>
              )}
            </div>
          </div>
        )}

        {/* Title & Search / Filter Controls */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-deep-green">
                {t('menu.title')}
              </h1>
              {formattedLastUpdate && (
                <p className="text-xs text-earthy-brown mt-1">
                  {t('menu.lastUpdated', { date: formattedLastUpdate })}
                </p>
              )}
            </div>
            {routeCategorySlug && (
              <Link to="/menu">
                <Button variant="secondary" size="sm">
                  {t('common.viewAll')}
                </Button>
              </Link>
            )}
          </div>

          <Input
            label={t('common.search')}
            placeholder={t('common.searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            leftIcon={<Search className="w-4 h-4" aria-hidden="true" />}
          />

          <div className="flex flex-wrap gap-2" role="group" aria-label="Menu filters">
            {FILTER_CHIPS.map((chip) => {
              const active = activeChip === chip.key;
              const labelKey =
                chip.key === 'ALL'
                  ? 'all'
                  : chip.key === 'VEG'
                    ? 'veg'
                    : chip.key === 'NON_VEG'
                      ? 'nonVeg'
                      : chip.key === 'EGG'
                        ? 'egg'
                        : chip.key.toLowerCase();
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => setActiveChip(chip.key)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-forest-green text-light-cream border-forest-green'
                      : 'bg-light-cream text-deep-green border-earthy-brown/25 hover:bg-soft-sage/55'
                  }`}
                >
                  {t(`menu.filters.${labelKey}`)}
                </button>
              );
            })}
          </div>
        </div>

        {error && <ErrorState message={error} onRetry={loadData} />}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <FoodCardSkeleton />
            <FoodCardSkeleton />
            <FoodCardSkeleton />
          </div>
        ) : (
          <>
            {/* Prominent Family & Jumbo Packs Section */}
            {!routeCategorySlug && familyPacks.length > 0 && (
              <section className="bg-soft-sage/55 border border-forest-green/25 rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-forest-green" aria-hidden="true" />
                      <h2 className="font-editorial text-xl sm:text-2xl font-bold text-deep-green">
                        {t('menu.familyPacksTitle')}
                      </h2>
                    </div>
                    <p className="text-sm text-dark-brown/85 mt-0.5">
                      {t('menu.familyPacksSubtitle')}
                    </p>
                  </div>
                  <Badge variant="dark">{t('food.combo')}</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {familyPacks.map((pack) => (
                    <Card key={`pack-${pack.id}`} interactive>
                      <CardBody className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-editorial text-lg font-bold text-deep-green">
                              {resolveLocalizedText(lang, pack.nameEn, pack.nameTe)}
                            </h3>
                            <p className="text-xs sm:text-sm text-dark-brown/85 mt-1">
                              {resolveLocalizedText(lang, pack.descriptionEn, pack.descriptionTe)}
                            </p>
                          </div>
                          <span className="text-lg font-bold text-deep-green shrink-0">
                            {formatPaiseToRupees(pack.basePricePaise)}
                          </span>
                        </div>
                        {pack.comboComponents?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {pack.comboComponents.map((c) => (
                              <Badge key={c.id} variant="neutral">
                                {c.componentLabel} × {c.quantity}
                              </Badge>
                            ))}
                          </div>
                        )}
                        <div className="pt-1">
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => setCustomising({ item: pack, variant: null })}
                          >
                            {t('food.addToCart')}
                          </Button>
                        </div>
                      </CardBody>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {/* Empty Search Results */}
            {filteredItems.length === 0 && (searchTerm.trim() || activeChip !== 'ALL') ? (
              <EmptyState
                onAction={() => {
                  setSearchTerm('');
                  setActiveChip('ALL');
                }}
              />
            ) : (
              /* Collapsible Categories with Sticky Mobile Header */
              <div className="space-y-5">
                {groupedByCategory.map(({ category, items: catItems }) => {
                  const isDrinks = category.slug === 'drinks';
                  if (catItems.length === 0 && !isDrinks && (searchTerm.trim() || activeChip !== 'ALL')) {
                    return null;
                  }
                  const collapsed = Boolean(collapsedCategories[category.slug]);
                  const catTitle = resolveLocalizedText(lang, category.nameEn, category.nameTe);

                  return (
                    <section key={category.id} className="space-y-3">
                      <button
                        type="button"
                        onClick={() => toggleCategory(category.slug)}
                        aria-expanded={!collapsed}
                        className="sticky top-0 z-10 w-full min-h-[48px] px-4 py-3 rounded-xl bg-light-cream border border-earthy-brown/25 shadow-(--shadow-warm-sm) flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          {collapsed ? (
                            <ChevronRight className="w-5 h-5 text-forest-green shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-forest-green shrink-0" />
                          )}
                          <h2 className="font-editorial text-lg sm:text-xl font-bold text-deep-green">
                            {catTitle}
                          </h2>
                        </div>
                        <Badge variant="neutral">
                          {t('menu.itemCount', { count: catItems.length })}
                        </Badge>
                      </button>

                      {!collapsed && (
                        catItems.length === 0 && isDrinks ? (
                          <Card>
                            <CardBody>
                              <p className="text-sm text-earthy-brown">{t('menu.emptyDrinksNote')}</p>
                            </CardBody>
                          </Card>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {catItems.map((item) => (
                              <FoodCard
                                key={item.id}
                                item={item}
                                onAdd={(selectedItem, selectedVariant) =>
                                  setCustomising({ item: selectedItem, variant: selectedVariant })
                                }
                              />
                            ))}
                          </div>
                        )
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </>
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
