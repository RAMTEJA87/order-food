import { useId } from 'react';

const BASE_FIELD_CLASS =
  'w-full min-h-[44px] rounded-lg bg-light-cream px-3.5 py-2.5 text-sm sm:text-base text-dark-brown leading-[1.6] placeholder:text-earthy-brown/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-1';

export function Input({
  label,
  hint,
  error,
  id,
  leftIcon = null,
  className = '',
  required = false,
  ...props
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-deep-green leading-[1.55]"
        >
          {label}
          {required && <span className="text-restrained-red ml-1" aria-hidden="true">*</span>}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-earthy-brown pointer-events-none">
            {leftIcon}
          </span>
        )}
        <input
          id={fieldId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          required={required}
          className={[
            BASE_FIELD_CLASS,
            leftIcon ? 'pl-10' : '',
            error
              ? 'border border-restrained-red focus-visible:ring-restrained-red'
              : 'border border-earthy-brown/30 hover:border-forest-green/60',
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />
      </div>
      {hint && !error && (
        <p id={hintId} className="text-xs text-earthy-brown leading-[1.5]">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-restrained-red leading-[1.5]">
          {error}
        </p>
      )}
    </div>
  );
}

export function Textarea({
  label,
  hint,
  error,
  id,
  rows = 3,
  className = '',
  required = false,
  ...props
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-deep-green leading-[1.55]"
        >
          {label}
          {required && <span className="text-restrained-red ml-1" aria-hidden="true">*</span>}
        </label>
      )}
      <textarea
        id={fieldId}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        required={required}
        className={[
          BASE_FIELD_CLASS,
          error
            ? 'border border-restrained-red focus-visible:ring-restrained-red'
            : 'border border-earthy-brown/30 hover:border-forest-green/60',
        ].join(' ')}
        {...props}
      />
      {hint && !error && (
        <p id={hintId} className="text-xs text-earthy-brown leading-[1.5]">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-restrained-red leading-[1.5]">
          {error}
        </p>
      )}
    </div>
  );
}

export function Select({
  label,
  hint,
  error,
  id,
  children,
  className = '',
  required = false,
  ...props
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-deep-green leading-[1.55]"
        >
          {label}
          {required && <span className="text-restrained-red ml-1" aria-hidden="true">*</span>}
        </label>
      )}
      <select
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        required={required}
        className={[
          BASE_FIELD_CLASS,
          error
            ? 'border border-restrained-red focus-visible:ring-restrained-red'
            : 'border border-earthy-brown/30 hover:border-forest-green/60',
        ].join(' ')}
        {...props}
      >
        {children}
      </select>
      {hint && !error && (
        <p id={hintId} className="text-xs text-earthy-brown leading-[1.5]">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-restrained-red leading-[1.5]">
          {error}
        </p>
      )}
    </div>
  );
}
