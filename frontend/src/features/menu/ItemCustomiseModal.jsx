import { useEffect, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge, Button, DietDot, Modal, Textarea } from '../../components/ui';
import { formatPaiseToRupees, resolveLocalizedText } from '../../lib/formatters';

const SPICE_OPTIONS = ['NO_SPICE', 'MILD', 'MEDIUM', 'SPICY', 'EXTRA_SPICY'];

export default function ItemCustomiseModal({
  isOpen,
  onClose,
  item,
  initialVariant = null,
  addons = [],
  onConfirm,
}) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const variants = Array.isArray(item?.variants) ? item.variants : [];
  const hasVariants = variants.length > 0;

  const [selectedVariantId, setSelectedVariantId] = useState(null);
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);
  const [spiceLevel, setSpiceLevel] = useState('MEDIUM');
  const [instructions, setInstructions] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!item || !isOpen) return;
    const defaultVar =
      initialVariant || variants.find((v) => v.isDefault) || variants[0] || null;
    setSelectedVariantId(defaultVar?.id || null);
    setSelectedAddonIds([]);
    setSpiceLevel(item.supportsSpiceLevel ? 'MEDIUM' : '');
    setInstructions('');
    setQuantity(1);
  }, [item, initialVariant, isOpen]);

  if (!item) return null;

  const activeVariant = hasVariants
    ? variants.find((v) => v.id === selectedVariantId) || variants[0]
    : null;
  const unitPaise = hasVariants ? activeVariant?.pricePaise : item.basePricePaise;
  const formattedUnitPrice = formatPaiseToRupees(unitPaise);
  const canOrder = Boolean(item.isAvailable && formattedUnitPrice);

  const toggleAddon = (addonId) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const handleSubmit = () => {
    if (!canOrder) return;
    onConfirm({
      menuItemId: item.id,
      nameEn: item.nameEn,
      nameTe: item.nameTe,
      dietType: item.dietType,
      supportsSpiceLevel: item.supportsSpiceLevel,
      variantId: activeVariant?.id || null,
      variantLabelEn: activeVariant?.labelEn || null,
      variantLabelTe: activeVariant?.labelTe || null,
      addonIds: selectedAddonIds,
      quantity,
      spiceLevel: item.supportsSpiceLevel ? spiceLevel : null,
      specialInstructions: instructions.trim().slice(0, 200),
    });
    onClose();
  };

  const itemName = resolveLocalizedText(lang, item.nameEn, item.nameTe);
  const itemDesc = resolveLocalizedText(lang, item.descriptionEn, item.descriptionTe);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={itemName}
      footer={
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="min-h-[44px] min-w-[44px] rounded-lg border border-earthy-brown/30 bg-light-cream inline-flex items-center justify-center hover:bg-soft-sage/60 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="min-w-[2rem] text-center font-bold text-deep-green">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(50, q + 1))}
              aria-label="Increase quantity"
              className="min-h-[44px] min-w-[44px] rounded-lg border border-earthy-brown/30 bg-light-cream inline-flex items-center justify-center hover:bg-soft-sage/60 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <Button
            variant="primary"
            disabled={!canOrder}
            onClick={handleSubmit}
          >
            {canOrder
              ? `${t('food.addToCart')} · ${formattedUnitPrice}`
              : t('food.unavailable')}
          </Button>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="flex items-center gap-2">
          <DietDot dietType={item.dietType} showLabel />
          {item.isCombo && <Badge variant="dark">{t('food.combo')}</Badge>}
        </div>

        {itemDesc && <p className="text-sm text-dark-brown/85">{itemDesc}</p>}

        {Array.isArray(item.comboComponents) && item.comboComponents.length > 0 && (
          <div className="bg-warm-cream/65 border border-earthy-brown/20 rounded-lg p-3 space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-earthy-brown">
              {t('food.serves')}
            </p>
            <ul className="text-sm text-deep-green list-disc list-inside space-y-0.5">
              {item.comboComponents.map((comp) => (
                <li key={comp.id}>
                  {comp.componentLabel} × {comp.quantity}
                </li>
              ))}
            </ul>
          </div>
        )}

        {hasVariants && (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-deep-green">{t('food.customise')}</p>
            <div className="flex flex-wrap gap-2">
              {variants.map((variant) => {
                const label = resolveLocalizedText(lang, variant.labelEn, variant.labelTe);
                const price = formatPaiseToRupees(variant.pricePaise);
                const active = variant.id === activeVariant?.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-pressed={active}
                    className={`min-h-[44px] px-4 py-2 rounded-lg border text-sm font-medium cursor-pointer transition-colors ${
                      active
                        ? 'bg-forest-green text-light-cream border-forest-green'
                        : 'bg-warm-cream/60 text-deep-green border-earthy-brown/30 hover:bg-soft-sage/60'
                    }`}
                  >
                    {label} {price ? `· ${price}` : ''}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {item.supportsSpiceLevel && (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-deep-green">{t('food.spiceLevel')}</p>
            <div className="flex flex-wrap gap-2">
              {SPICE_OPTIONS.map((opt) => {
                const active = spiceLevel === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSpiceLevel(opt)}
                    aria-pressed={active}
                    className={`min-h-[44px] px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                      active
                        ? 'bg-deep-green text-light-cream border-deep-green'
                        : 'bg-light-cream text-dark-brown border-earthy-brown/25 hover:bg-soft-sage/50'
                    }`}
                  >
                    {t(`menu.spice.${opt}`)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {addons.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-deep-green">{t('menu.addonsHeading')}</p>
            {addons.every((a) => !a.isAvailable || !a.pricePaise) ? (
              <p className="text-xs text-earthy-brown bg-warm-cream/60 rounded-lg p-3 border border-earthy-brown/15">
                {t('menu.addonsPending')}
              </p>
            ) : (
              <div className="space-y-2">
                {addons.map((addon) => {
                  const addonPrice = formatPaiseToRupees(addon.pricePaise);
                  const usable = addon.isAvailable && Boolean(addonPrice);
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`min-h-[44px] flex items-center justify-between gap-3 px-3 py-2 rounded-lg border ${
                        usable
                          ? 'bg-light-cream border-earthy-brown/25 cursor-pointer'
                          : 'bg-warm-cream/40 border-earthy-brown/15 opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm">
                        <input
                          type="checkbox"
                          disabled={!usable}
                          checked={checked}
                          onChange={() => usable && toggleAddon(addon.id)}
                          className="w-4 h-4 accent-forest-green"
                        />
                        <span>{resolveLocalizedText(lang, addon.nameEn, addon.nameTe)}</span>
                      </span>
                      <span className="text-sm font-semibold text-deep-green">
                        {addonPrice || t('food.priceUnavailable')}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <Textarea
          label={t('menu.instructionsLabel')}
          placeholder={t('menu.instructionsPlaceholder')}
          value={instructions}
          onChange={(e) => setInstructions(e.target.value.slice(0, 200))}
          maxLength={200}
          rows={2}
        />
      </div>
    </Modal>
  );
}
