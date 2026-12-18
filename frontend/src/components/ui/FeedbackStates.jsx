import { AlertCircle, CheckCircle2, UtensilsCrossed } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from './Button';

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon = null,
  className = '',
}) {
  const { t } = useTranslation();

  return (
    <div
      className={`bg-light-cream border border-earthy-brown/20 rounded-xl p-6 sm:p-8 text-center shadow-(--shadow-warm-sm) space-y-3 ${className}`}
    >
      <div className="w-12 h-12 rounded-full bg-soft-sage text-forest-green mx-auto flex items-center justify-center">
        {icon || <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />}
      </div>
      <h3 className="font-editorial text-lg font-semibold text-deep-green">
        {title || t('states.emptyTitle')}
      </h3>
      <p className="text-sm text-dark-brown/85 max-w-md mx-auto leading-relaxed">
        {description || t('states.emptyDescription')}
      </p>
      {onAction && (
        <div className="pt-2">
          <Button variant="secondary" size="sm" onClick={onAction}>
            {actionLabel || t('states.emptyAction')}
          </Button>
        </div>
      )}
    </div>
  );
}

export function ErrorState({
  title,
  message,
  onRetry,
  retryLabel,
  className = '',
}) {
  const { t } = useTranslation();

  return (
    <div
      role="alert"
      className={`bg-light-cream border border-terracotta/45 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-(--shadow-warm-sm) ${className}`}
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold text-deep-green">{title || t('states.errorTitle')}</p>
          <p className="text-sm text-dark-brown/90 leading-relaxed">
            {message || t('states.errorDescription')}
          </p>
        </div>
      </div>
      {onRetry && (
        <Button variant="primary" size="sm" onClick={onRetry} className="shrink-0">
          {retryLabel || t('common.retry')}
        </Button>
      )}
    </div>
  );
}

export function SuccessBanner({ title, message, onDismiss, className = '' }) {
  const { t } = useTranslation();

  return (
    <div
      role="status"
      className={`bg-soft-sage/75 border border-forest-green/30 rounded-xl p-4 flex items-start justify-between gap-3 ${className}`}
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-forest-green shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-0.5">
          <p className="font-semibold text-deep-green text-sm sm:text-base">
            {title || t('states.successTitle')}
          </p>
          {message && <p className="text-sm text-dark-brown/90 leading-relaxed">{message}</p>}
        </div>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t('common.close')}
          className="min-h-[44px] min-w-[44px] -m-2 inline-flex items-center justify-center rounded-lg text-deep-green hover:bg-forest-green/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green cursor-pointer text-sm font-medium"
        >
          ✕
        </button>
      )}
    </div>
  );
}
