/**
 * Format integer paise into Indian Rupee display string.
 * Returns null if pricePaise is null, undefined, or <= 0 so callers never render ₹0.
 */
export function formatPaiseToRupees(pricePaise) {
  if (pricePaise === null || pricePaise === undefined || Number.isNaN(Number(pricePaise))) {
    return null;
  }
  const numeric = Number(pricePaise);
  if (numeric <= 0) {
    return null;
  }
  const rupees = numeric / 100;
  const hasFraction = numeric % 100 !== 0;
  return `₹${rupees.toLocaleString('en-IN', {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: hasFraction ? 2 : 0,
  })}`;
}

/**
 * Resolve localized text with automatic fallback to English.
 * Never returns blank/garbled strings if Telugu translation is missing.
 */
export function resolveLocalizedText(lang, enText, teText) {
  if (lang === 'te' && typeof teText === 'string' && teText.trim().length > 0) {
    return teText;
  }
  return enText || '';
}
