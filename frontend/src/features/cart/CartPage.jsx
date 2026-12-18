import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Button,
  Card,
  CardBody,
  CustomerNav,
  DietDot,
  EmptyState,
  ErrorState,
  Input,
  Select,
} from '../../components/ui';
import { formatPaiseToRupees, resolveLocalizedText } from '../../lib/formatters';
import { fetchPublicSettings } from '../../lib/platformService';
import { useCart } from './CartContext';

const SPICE_OPTIONS = ['NO_SPICE', 'MILD', 'MEDIUM', 'SPICY', 'EXTRA_SPICY'];

export default function CartPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [settings, setSettings] = useState(null);
  const {
    items,
    totalCount,
    quote,
    quoteLoading,
    quoteError,
    updateQuantity,
    updateLineCustomisation,
    removeItem,
    clearCart,
    refreshQuote,
  } = useCart();

  useEffect(() => {
    fetchPublicSettings().then(setSettings).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-warm-cream text-dark-brown flex flex-col">
      <CustomerNav restaurantName={settings?.restaurantName} cartCount={totalCount} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-green hover:underline min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t('cart.browseMenu')}</span>
            </Link>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-deep-green">
              {t('cart.title')}
            </h1>
          </div>

          {items.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearCart}>
              {t('cart.clearCart')}
            </Button>
          )}
        </div>

        {quoteError && <ErrorState message={quoteError} onRetry={refreshQuote} />}

        {items.length === 0 ? (
          <EmptyState
            title={t('cart.emptyTitle')}
            description={t('cart.emptyDescription')}
            actionLabel={t('cart.browseMenu')}
            onAction={() => {
              window.location.href = '/menu';
            }}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              {quote?.suggestBread && (
                <div className="bg-soft-sage/75 border border-forest-green/25 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="w-5 h-5 text-forest-green shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-deep-green text-sm">
                        {t('cart.breadSuggestionTitle')}
                      </p>
                      <p className="text-xs sm:text-sm text-dark-brown/85 mt-0.5">
                        {t('cart.breadSuggestionBody')}
                      </p>
                    </div>
                  </div>
                  <Link to="/menu/indian-breads" className="shrink-0">
                    <Button variant="secondary" size="sm">
                      {t('cart.browseBreads')}
                    </Button>
                  </Link>
                </div>
              )}

              {items.map((item, idx) => {
                const quotedLine = quote?.lines?.[idx];
                const itemName = resolveLocalizedText(lang, item.nameEn, item.nameTe);
                const variantLabel = resolveLocalizedText(
                  lang,
                  item.variantLabelEn,
                  item.variantLabelTe
                );

                return (
                  <Card key={item.lineKey}>
                    <CardBody className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2">
                          <DietDot dietType={item.dietType} className="mt-1" />
                          <div>
                            <h2 className="font-editorial text-lg font-semibold text-deep-green">
                              {itemName}
                            </h2>
                            {variantLabel && (
                              <p className="text-xs font-medium text-earthy-brown">
                                {variantLabel}
                              </p>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.lineKey)}
                          aria-label={t('cart.removeItem')}
                          className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 inline-flex items-center justify-center rounded-lg text-restrained-red hover:bg-restrained-red/10 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {item.supportsSpiceLevel && (
                          <Select
                            label={t('food.spiceLevel')}
                            value={item.spiceLevel || 'MEDIUM'}
                            onChange={(e) =>
                              updateLineCustomisation(item.lineKey, { spiceLevel: e.target.value })
                            }
                          >
                            {SPICE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {t(`menu.spice.${opt}`)}
                              </option>
                            ))}
                          </Select>
                        )}
                        <Input
                          label={t('menu.instructionsLabel')}
                          value={item.specialInstructions || ''}
                          maxLength={200}
                          placeholder={t('menu.instructionsPlaceholder')}
                          onChange={(e) =>
                            updateLineCustomisation(item.lineKey, {
                              specialInstructions: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t paper-divider">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.lineKey, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="min-h-[44px] min-w-[44px] rounded-lg border border-earthy-brown/30 inline-flex items-center justify-center hover:bg-soft-sage/50 cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="min-w-[2rem] text-center font-bold text-deep-green">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.lineKey, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="min-h-[44px] min-w-[44px] rounded-lg border border-earthy-brown/30 inline-flex items-center justify-center hover:bg-soft-sage/50 cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <span
                          data-testid={`cart-line-total-${idx}`}
                          className="text-base font-bold text-deep-green"
                        >
                          {quoteLoading
                            ? '…'
                            : formatPaiseToRupees(quotedLine?.lineTotalPaise) || '—'}
                        </span>
                      </div>
                    </CardBody>
                  </Card>
                );
              })}
            </div>

            <div className="lg:col-span-5">
              <Card className="sticky top-4">
                <CardBody className="space-y-4">
                  <h2 className="font-editorial text-xl font-bold text-deep-green border-b paper-divider pb-3">
                    {t('cart.title')}
                  </h2>

                  {quoteLoading && (
                    <p className="text-xs text-earthy-brown">{t('cart.recalculating')}</p>
                  )}

                  {quote && (
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>{t('cart.subtotal')}</span>
                        <span data-testid="cart-subtotal" className="font-semibold">
                          {formatPaiseToRupees(quote.subtotalPaise)}
                        </span>
                      </div>
                      {quote.gstPaise > 0 && (
                        <div className="flex justify-between">
                          <span>{t('cart.gst')}</span>
                          <span>{formatPaiseToRupees(quote.gstPaise)}</span>
                        </div>
                      )}
                      {quote.serviceChargePaise > 0 && (
                        <div className="flex justify-between">
                          <span>{t('cart.serviceCharge')}</span>
                          <span>{formatPaiseToRupees(quote.serviceChargePaise)}</span>
                        </div>
                      )}
                      <div className="flex justify-between pt-2 border-t paper-divider text-base font-bold text-deep-green">
                        <span>{t('cart.total')}</span>
                        <span data-testid="cart-total">
                          {formatPaiseToRupees(quote.totalPaise)}
                        </span>
                      </div>
                    </div>
                  )}

                  <p className="text-xs text-earthy-brown leading-relaxed">
                    {t('cart.paymentNote')}
                  </p>

                  <Link to="/checkout" className="block">
                    <Button variant="primary" fullWidth disabled={quoteLoading || !quote}>
                      {t('cart.proceedCheckout')}
                    </Button>
                  </Link>
                </CardBody>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
