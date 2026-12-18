import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, ShoppingBag, Sparkles, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CustomerNav,
  DietDot,
  Drawer,
  EmptyState,
  ErrorState,
  FoodCard,
  FoodCardSkeleton,
  Input,
  LanguageSwitcher,
  Modal,
  Select,
  SkeletonCard,
  StaffNav,
  SuccessBanner,
  Textarea,
} from '../components/ui';

const BRAND_SWATCHES = [
  { name: 'Forest Green', hex: '#244C38', bg: 'bg-forest-green', text: 'text-light-cream' },
  { name: 'Deep Green', hex: '#183728', bg: 'bg-deep-green', text: 'text-light-cream' },
  { name: 'Earthy Brown', hex: '#79543A', bg: 'bg-earthy-brown', text: 'text-light-cream' },
  { name: 'Dark Brown', hex: '#3D3328', bg: 'bg-dark-brown', text: 'text-light-cream' },
  { name: 'Warm Cream', hex: '#F4EBDD', bg: 'bg-warm-cream', text: 'text-dark-brown' },
  { name: 'Light Cream', hex: '#FFFDF7', bg: 'bg-light-cream', text: 'text-dark-brown' },
  { name: 'Muted Mustard', hex: '#D8A85B', bg: 'bg-muted-mustard', text: 'text-deep-green' },
  { name: 'Soft Sage', hex: '#DCE5D9', bg: 'bg-soft-sage', text: 'text-deep-green' },
  { name: 'Terracotta', hex: '#B66C4B', bg: 'bg-terracotta', text: 'text-light-cream' },
];

const SAMPLE_FOOD_ITEMS = [
  {
    id: 'sample-chicken-dum-biryani',
    nameEn: 'Chicken Dum Biryani',
    nameTe: 'చికెన్ దమ్ బిర్యానీ',
    descriptionEn: 'Slow-cooked Hyderabadi dum biryani layered with aromatic basmati rice and spiced chicken.',
    descriptionTe: 'సుగంధ బాస్మతి అన్నం మరియు మసాలా చికెన్‌తో నెమ్మదిగా వండిన హైదరాబాదీ దమ్ బిర్యానీ.',
    dietType: 'NON_VEG',
    supportsSpiceLevel: true,
    isAvailable: true,
    isPopular: true,
    isCombo: false,
    variants: [
      { id: 'v-half', labelEn: 'Half', labelTe: 'హాఫ్', pricePaise: 16000, isDefault: true },
      { id: 'v-full', labelEn: 'Full', labelTe: 'ఫుల్', pricePaise: 22000, isDefault: false },
    ],
  },
  {
    id: 'sample-paneer-butter-masala',
    nameEn: 'Paneer Butter Masala',
    nameTe: 'పనీర్ బటర్ మసాలా',
    descriptionEn: 'Soft cottage cheese simmered in rich tomato, butter, and cashew gravy.',
    descriptionTe: 'టమోటా, వెన్న మరియు జీడిపప్పు గ్రేవీలో మృదువైన పనీర్ ముక్కలు.',
    dietType: 'VEG',
    basePricePaise: 22000,
    supportsSpiceLevel: true,
    isAvailable: true,
    isPopular: false,
    isCombo: false,
    variants: [],
  },
  {
    id: 'sample-family-pack',
    nameEn: 'Family Pack Dum Biryani',
    nameTe: 'ఫ్యామిలీ ప్యాక్ దమ్ బిర్యానీ',
    descriptionEn: 'Chicken Dum 6 pc, Eggs 2, Chicken 65 10 pc, 2 soft drinks of 250 ml.',
    descriptionTe: 'చికెన్ దమ్ 6 ముక్కలు, గుడ్లు 2, చికెన్ 65 10 ముక్కలు, 250 మి.లీ సాఫ్ట్ డ్రింక్స్ 2.',
    dietType: 'NON_VEG',
    basePricePaise: 65000,
    supportsSpiceLevel: true,
    isAvailable: true,
    isPopular: true,
    isCombo: true,
    variants: [],
  },
  {
    id: 'sample-chilli-mutton',
    nameEn: 'Chilli Mutton',
    nameTe: 'చిల్లీ మటన్',
    descriptionEn: 'Cut off on printed menu card — awaiting owner price confirmation.',
    descriptionTe: 'ధర నిర్ధారణ పెండింగ్‌లో ఉంది — ప్రస్తుతం ఆర్డర్ చేయలేరు.',
    dietType: 'NON_VEG',
    basePricePaise: null,
    supportsSpiceLevel: true,
    isAvailable: false,
    needsOwnerReview: true,
    variants: [],
  },
];

export default function StyleGuidePage() {
  const { t } = useTranslation();
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(true);
  const [addedMessage, setAddedMessage] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [orderMode, setOrderMode] = useState('DINE_IN');

  const handleSampleAdd = (item, variant) => {
    const label = variant ? `${item.nameEn} (${variant.labelEn})` : item.nameEn;
    setAddedMessage(label);
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-warm-cream text-dark-brown">
      <CustomerNav
        restaurantName={t('styleGuide.title')}
        cartCount={addedMessage ? 1 : 0}
        onCartClick={() => setDrawerOpen(true)}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b paper-divider pb-6">
          <div className="space-y-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-green hover:underline min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t('common.backToHome')}</span>
            </Link>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-deep-green">
              {t('styleGuide.title')}
            </h1>
            <p className="text-sm sm:text-base text-dark-brown/85 max-w-2xl leading-relaxed">
              {t('styleGuide.subtitle')}
            </p>
          </div>
          <LanguageSwitcher />
        </div>

        {/* 1. Brand Colour Palette */}
        <section className="space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-deep-green">
            {t('styleGuide.paletteHeading')}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {BRAND_SWATCHES.map((swatch) => (
              <div
                key={swatch.hex}
                className="bg-light-cream border border-earthy-brown/20 rounded-xl overflow-hidden shadow-(--shadow-warm-sm)"
              >
                <div className={`h-16 ${swatch.bg} ${swatch.text} flex items-end p-2.5 text-xs font-mono font-semibold border-b border-earthy-brown/15`}>
                  {swatch.hex}
                </div>
                <div className="p-3">
                  <p className="text-sm font-semibold text-deep-green">{swatch.name}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Typography */}
        <section className="space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-deep-green">
            {t('styleGuide.typographyHeading')}
          </h2>
          <Card>
            <CardBody className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-earthy-brown font-semibold">
                  Playfair Display (Editorial Heading)
                </p>
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-deep-green mt-1">
                  Authentic Andhra &amp; Hyderabadi Kitchen
                </p>
              </div>
              <div className="border-t paper-divider pt-4">
                <p className="text-xs uppercase tracking-wider text-earthy-brown font-semibold">
                  Inter (Interface Text)
                </p>
                <p className="text-base text-dark-brown mt-1 leading-relaxed">
                  Scan once, browse categories cleanly, customise spice levels, and track your table order live.
                </p>
              </div>
              <div className="border-t paper-divider pt-4">
                <p className="text-xs uppercase tracking-wider text-earthy-brown font-semibold">
                  Noto Sans Telugu (Extra Line Height)
                </p>
                <p className="font-telugu text-base sm:text-lg text-deep-green mt-1 leading-[1.75]">
                  కోడి వేపుడు · చికెన్ దమ్ బిర్యానీ · ఆంధ్రా చికెన్ కర్రీ · పనీర్ బటర్ మసాలా · మద్యపానం మరియు ధూమపానం నిషేధం
                </p>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* 3. Buttons */}
        <section className="space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-deep-green">
            {t('styleGuide.buttonsHeading')}
          </h2>
          <Card>
            <CardBody className="flex flex-wrap items-center gap-3">
              <Button variant="primary" leftIcon={<ShoppingBag className="w-4 h-4" />}>
                {t('food.addToCart')}
              </Button>
              <Button variant="secondary">{t('common.viewAll')}</Button>
              <Button variant="destructive" leftIcon={<Trash2 className="w-4 h-4" />}>
                {t('common.cancel')}
              </Button>
              <Button variant="ghost">{t('common.close')}</Button>
              <Button variant="primary" loading>
                {t('common.loading')}
              </Button>
              <Button variant="primary" disabled>
                {t('food.unavailable')}
              </Button>
            </CardBody>
          </Card>
        </section>

        {/* 4. Inputs & Validation */}
        <section className="space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-deep-green">
            {t('styleGuide.inputsHeading')}
          </h2>
          <Card>
            <CardBody className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label={t('common.search')}
                placeholder={t('common.searchPlaceholder')}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                leftIcon={<Search className="w-4 h-4" aria-hidden="true" />}
              />
              <Select
                label={t('styleGuide.sampleSelectLabel')}
                value={orderMode}
                onChange={(e) => setOrderMode(e.target.value)}
              >
                <option value="DINE_IN">{t('styleGuide.dineInOption')}</option>
                <option value="TAKEAWAY">{t('styleGuide.takeawayOption')}</option>
              </Select>
              <Input
                label={t('styleGuide.sampleErrorLabel')}
                defaultValue=""
                placeholder="T-04"
                required
                error={t('styleGuide.sampleErrorMessage')}
              />
              <Textarea
                label={t('styleGuide.sampleNoteLabel')}
                placeholder={t('styleGuide.sampleNotePlaceholder')}
                hint={t('styleGuide.sampleNoteHint')}
                maxLength={200}
              />
            </CardBody>
            <CardFooter className="flex justify-end gap-3">
              <Button variant="secondary" size="sm">
                {t('common.clear')}
              </Button>
              <Button variant="primary" size="sm">
                {t('common.save')}
              </Button>
            </CardFooter>
          </Card>
        </section>

        {/* 5. Badges & Diet Markers */}
        <section className="space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-deep-green">
            {t('styleGuide.badgesDietHeading')}
          </h2>
          <Card>
            <CardBody className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <DietDot dietType="VEG" showLabel />
                <DietDot dietType="NON_VEG" showLabel />
                <DietDot dietType="EGG" showLabel />
              </div>
              <div className="flex flex-wrap items-center gap-2.5 border-t paper-divider pt-4">
                <Badge variant="neutral">{t('common.all')}</Badge>
                <Badge variant="success">{t('diet.VEG')}</Badge>
                <Badge variant="highlight">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {t('food.popular')}
                </Badge>
                <Badge variant="accent">{t('food.special')}</Badge>
                <Badge variant="danger">{t('food.unavailable')}</Badge>
                <Badge variant="dark">{t('food.combo')}</Badge>
              </div>
            </CardBody>
          </Card>
        </section>

        {/* 6. Food Cards */}
        <section className="space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-deep-green">
            {t('styleGuide.foodCardsHeading')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {SAMPLE_FOOD_ITEMS.map((item) => (
              <FoodCard key={item.id} item={item} onAdd={handleSampleAdd} />
            ))}
          </div>
        </section>

        {/* 7. Modal & Drawer */}
        <section className="space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-deep-green">
            {t('styleGuide.overlaysHeading')}
          </h2>
          <Card>
            <CardBody className="flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => setModalOpen(true)}>
                {t('styleGuide.openModal')}
              </Button>
              <Button variant="secondary" onClick={() => setDrawerOpen(true)}>
                {t('styleGuide.openDrawer')}
              </Button>
            </CardBody>
          </Card>
        </section>

        {/* 8. Staff Navigation Pattern */}
        <section className="space-y-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-deep-green">
            {t('styleGuide.navigationHeading')}
          </h2>
          <StaffNav role="ADMIN" restaurantName="Hotel Green Zone" activePath="/admin/dashboard" />
        </section>

        {/* 9. Skeletons, Empty, Error & Success States */}
        <section className="space-y-4 pb-6">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-deep-green">
            {t('styleGuide.statesHeading')}
          </h2>

          {showSuccess && (
            <SuccessBanner
              message={addedMessage ? `${addedMessage}` : t('states.successDescription')}
              onDismiss={() => setShowSuccess(false)}
            />
          )}

          <ErrorState onRetry={() => setShowSuccess(true)} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FoodCardSkeleton />
            <SkeletonCard lines={4} />
            <EmptyState onAction={() => setSearchValue('')} />
          </div>
        </section>
      </main>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={t('styleGuide.modalTitle')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button variant="primary" onClick={() => setModalOpen(false)}>
              {t('common.confirm')}
            </Button>
          </>
        }
      >
        <p>{t('styleGuide.modalBody')}</p>
      </Modal>

      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={t('styleGuide.drawerTitle')}
        footer={
          <Button variant="primary" fullWidth onClick={() => setDrawerOpen(false)}>
            {t('common.confirm')}
          </Button>
        }
      >
        <p>{t('styleGuide.drawerBody')}</p>
        {addedMessage && (
          <Card>
            <CardBody>
              <p className="font-semibold text-deep-green">{addedMessage}</p>
            </CardBody>
          </Card>
        )}
      </Drawer>
    </div>
  );
}
