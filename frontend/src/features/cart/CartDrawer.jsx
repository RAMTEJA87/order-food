import { Link } from 'react-router-dom';
import { Minus, Plus, Sparkles, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button, Card, CardBody, Drawer, EmptyState, ErrorState } from '../../components/ui';
import { formatPaiseToRupees, resolveLocalizedText } from '../../lib/formatters';
import { useCart } from './CartContext';

export default function CartDrawer() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const {
    items,
    quote,
    quoteLoading,
    quoteError,
    drawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    refreshQuote,
  } = useCart();

  return (
    <Drawer
      isOpen={drawerOpen}
      onClose={() => setDrawerOpen(false)}
      title={t('cart.title')}
      footer={
        items.length > 0 && (
          <div className="space-y-3">
            {quote && (
              <div className="flex items-center justify-between text-base font-bold text-deep-green">
                <span>{t('cart.total')}</span>
                <span data-testid="drawer-total">
                  {formatPaiseToRupees(quote.totalPaise) || '—'}
                </span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Link to="/cart" onClick={() => setDrawerOpen(false)}>
                <Button variant="secondary" fullWidth>
                  {t('cart.viewCart')}
                </Button>
              </Link>
              <Link to="/checkout" onClick={() => setDrawerOpen(false)}>
                <Button variant="primary" fullWidth>
                  {t('cart.proceedCheckout')}
                </Button>
              </Link>
            </div>
          </div>
        )
      }
    >
      {items.length === 0 ? (
        <EmptyState
          title={t('cart.emptyTitle')}
          description={t('cart.emptyDescription')}
          actionLabel={t('cart.browseMenu')}
          onAction={() => setDrawerOpen(false)}
        />
      ) : (
        <div className="space-y-4">
          {quoteError && <ErrorState message={quoteError} onRetry={refreshQuote} />}

          {quote?.suggestBread && (
            <div className="bg-soft-sage/70 border border-forest-green/25 rounded-xl p-3.5 space-y-2">
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-forest-green shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-deep-green">
                    {t('cart.breadSuggestionTitle')}
                  </p>
                  <p className="text-xs text-dark-brown/85 mt-0.5">
                    {t('cart.breadSuggestionBody')}
                  </p>
                </div>
              </div>
              <Link
                to="/menu/indian-breads"
                onClick={() => setDrawerOpen(false)}
                className="inline-block text-xs font-semibold text-forest-green underline"
              >
                {t('cart.browseBreads')}
              </Link>
            </div>
          )}

          {items.map((item, idx) => {
            const quotedLine = quote?.lines?.[idx];
            const itemName = resolveLocalizedText(lang, item.nameEn, item.nameTe);
            const variantName = resolveLocalizedText(
              lang,
              item.variantLabelEn,
              item.variantLabelTe
            );
            return (
              <Card key={item.lineKey}>
                <CardBody className="p-3.5 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-deep-green text-sm">{itemName}</p>
                      {variantName && (
                        <p className="text-xs text-earthy-brown">{variantName}</p>
                      )}
                      {item.spiceLevel && (
                        <p className="text-xs text-dark-brown/80">
                          {t(`menu.spice.${item.spiceLevel}`)}
                        </p>
                      )}
                      {item.specialInstructions && (
                        <p className="text-xs italic text-dark-brown/75">
                          “{item.specialInstructions}”
                        </p>
                      )}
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

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.lineKey, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="min-h-[44px] min-w-[44px] rounded-lg border border-earthy-brown/25 inline-flex items-center justify-center hover:bg-soft-sage/50 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="min-w-[1.5rem] text-center text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.lineKey, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="min-h-[44px] min-w-[44px] rounded-lg border border-earthy-brown/25 inline-flex items-center justify-center hover:bg-soft-sage/50 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-deep-green">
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
      )}
    </Drawer>
  );
}
