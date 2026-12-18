import { useEffect, useId } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer = null,
  size = 'md',
}) {
  const { t } = useTranslation();
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const sizeClass =
    size === 'lg' ? 'max-w-2xl' : size === 'sm' ? 'max-w-sm' : 'max-w-lg';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-green/55"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={`w-full ${sizeClass} max-h-[90vh] flex flex-col bg-light-cream border border-earthy-brown/25 rounded-2xl shadow-(--shadow-warm-md)`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-earthy-brown/20 flex items-center justify-between gap-3">
          {title && (
            <h2
              id={titleId}
              className="font-editorial text-lg sm:text-xl font-bold text-deep-green leading-snug"
            >
              {title}
            </h2>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="min-h-[44px] min-w-[44px] -mr-2 inline-flex items-center justify-center rounded-lg text-dark-brown hover:bg-soft-sage/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 text-sm sm:text-base text-dark-brown leading-relaxed">
          {children}
        </div>

        {footer && (
          <div className="px-5 py-4 border-t border-earthy-brown/20 bg-warm-cream/45 rounded-b-2xl flex flex-wrap items-center justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
