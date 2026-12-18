import { useEffect, useState } from 'react';
import { Flame, Plus, UtensilsCrossed } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatPaiseToRupees, resolveLocalizedText } from '../../lib/formatters';
import { Badge } from './Badge';
import { Button } from './Button';
import { DietDot } from './DietDot';

export function FoodCard({ item, onAdd }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const variants = Array.isArray(item?.variants) ? item.variants : [];
  const hasVariants = variants.length > 0;

  const defaultVariant =
    variants.find((v) => v.isDefault) || variants[0] || null;
  const [selectedVariantId, setSelectedVariantId] = useState(
    defaultVariant?.id || null
  );

  useEffect(() => {
    setSelectedVariantId(defaultVariant?.id || null);
  }, [defaultVariant?.id]);

  const activeVariant = hasVariants
    ? variants.find((v) => v.id === selectedVariantId) || defaultVariant
    : null;

  const activePricePaise = hasVariants
    ? activeVariant?.pricePaise
    : item?.basePricePaise;
  const formattedPrice = formatPaiseToRupees(activePricePaise);
  const canOrder = Boolean(item?.isAvailable && formattedPrice);

  const name = resolveLocalizedText(lang, item?.nameEn, item?.nameTe);
  const description = resolveLocalizedText(
    lang,
    item?.descriptionEn,
    item?.descriptionTe
  );

  return (
    <article
      className={[
        'bg-light-cream border border-earthy-brown/20 rounded-xl shadow-(--shadow-warm-sm) overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-(--shadow-warm-md)',
        !canOrder ? 'opacity-80' : '',
      ].join(' ')}
    >
      <div>
        {/* Image or subtle warm culinary placeholder */}
        <div className="relative h-40 bg-soft-sage/55 border-b border-earthy-brown/15 overflow-hidden">
          {item?.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={name}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-forest-green/70 px-4 text-center">
              <UtensilsCrossed className="w-7 h-7" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wide text-earthy-brown/80">
                {name}
              </span>
            </div>
          )}

          {/* Top badges */}
          <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-center gap-1.5">
            {item?.isPopular && <Badge variant="highlight">{t('food.popular')}</Badge>}
            {item?.isCombo && <Badge variant="dark">{t('food.combo')}</Badge>}
            {item?.isDailySpecial && <Badge variant="accent">{t('food.special')}</Badge>}
          </div>
        </div>

        {/* Item Info */}
        <div className="p-4 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2 min-w-0">
              <DietDot dietType={item?.dietType} className="mt-1 shrink-0" />
              <h3 className="font-editorial text-base sm:text-lg font-semibold text-deep-green leading-snug break-words">
                {name}
              </h3>
            </div>
            {item?.supportsSpiceLevel && (
              <Flame
                className="w-4 h-4 text-terracotta shrink-0 mt-1"
                aria-label={t('food.spiceLevel')}
                title={t('food.spiceLevel')}
              />
            )}
          </div>

          {description && (
            <p className="text-xs sm:text-sm text-dark-brown/85 leading-[1.6] line-clamp-2">
              {description}
            </p>
          )}

          {item?.needsOwnerReview && (
            <div>
              <Badge variant="accent">{t('food.ownerReviewPending')}</Badge>
            </div>
          )}

          {/* Variant Selector (Half / Full etc.) */}
          {hasVariants && (
            <div className="pt-1 flex flex-wrap gap-2" role="group" aria-label={name}>
              {variants.map((variant) => {
                const variantLabel = resolveLocalizedText(
                  lang,
                  variant.labelEn,
                  variant.labelTe
                );
                const variantPrice = formatPaiseToRupees(variant.pricePaise);
                const isSelected = variant.id === activeVariant?.id;

                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-pressed={isSelected}
                    className={[
                      'min-h-[44px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium leading-[1.5] border transition-colors cursor-pointer',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green',
                      isSelected
                        ? 'bg-forest-green text-light-cream border-forest-green'
                        : 'bg-warm-cream/60 text-deep-green border-earthy-brown/25 hover:bg-soft-sage/60',
                    ].join(' ')}
                  >
                    <span>{variantLabel}</span>
                    {variantPrice && (
                      <span className="ml-1.5 font-semibold">{variantPrice}</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Price & Add Action */}
      <div className="px-4 pb-4 pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-earthy-brown/10">
        <div>
          {formattedPrice ? (
            <span
              data-testid="food-card-price"
              className="text-base sm:text-lg font-bold text-deep-green"
            >
              {formattedPrice}
            </span>
          ) : (
            <span className="text-xs sm:text-sm font-medium text-terracotta">
              {t('food.priceUnavailable')}
            </span>
          )}
          {!item?.isAvailable && (
            <p className="text-xs font-medium text-restrained-red mt-0.5 leading-[1.5]">
              {t('food.unavailable')}
            </p>
          )}
        </div>

        <Button
          variant={canOrder ? 'primary' : 'secondary'}
          size="sm"
          disabled={!canOrder}
          leftIcon={canOrder ? <Plus className="w-4 h-4" aria-hidden="true" /> : null}
          onClick={() => onAdd && canOrder && onAdd(item, activeVariant)}
        >
          {canOrder ? t('food.add') : t('food.unavailable')}
        </Button>
      </div>
    </article>
  );
}
