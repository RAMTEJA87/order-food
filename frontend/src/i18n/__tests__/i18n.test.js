import { describe, expect, it, beforeEach } from 'vitest';
import i18n, { LANGUAGE_STORAGE_KEY } from '../index';
import en from '../en.json';
import te from '../te.json';
import { formatPaiseToRupees, resolveLocalizedText } from '../../lib/formatters';

function flattenKeys(obj, prefix = '') {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return flattenKeys(value, path);
    }
    return [[path, value]];
  });
}

describe('i18n and localization helpers', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await i18n.changeLanguage('en');
  });

  it('maintains full key parity and non-empty values between en.json and te.json', () => {
    const enEntries = flattenKeys(en);
    const teMap = new Map(flattenKeys(te));

    expect(enEntries.length).toBeGreaterThan(20);
    for (const [key, enVal] of enEntries) {
      expect(typeof enVal).toBe('string');
      expect(enVal.trim().length).toBeGreaterThan(0);
      expect(teMap.has(key), `Missing Telugu key: ${key}`).toBe(true);
      expect(String(teMap.get(key)).trim().length, `Empty Telugu key: ${key}`).toBeGreaterThan(0);
    }
  });

  it('persists language changes to localStorage and syncs document lang', async () => {
    await i18n.changeLanguage('te');
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('te');
    expect(document.documentElement.lang).toBe('te');

    await i18n.changeLanguage('en');
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en');
    expect(document.documentElement.lang).toBe('en');
  });

  it('falls back to English when Telugu text is missing', () => {
    expect(resolveLocalizedText('te', 'Chicken Fry', '')).toBe('Chicken Fry');
    expect(resolveLocalizedText('te', 'Chicken Fry', null)).toBe('Chicken Fry');
    expect(resolveLocalizedText('te', 'Chicken Fry', 'చికెన్ ఫ్రై')).toBe('చికెన్ ఫ్రై');
  });

  it('formats paise to rupees and never returns ₹0 for null or zero prices', () => {
    expect(formatPaiseToRupees(16000)).toBe('₹160');
    expect(formatPaiseToRupees(700)).toBe('₹7');
    expect(formatPaiseToRupees(15050)).toBe('₹150.50');
    expect(formatPaiseToRupees(null)).toBeNull();
    expect(formatPaiseToRupees(undefined)).toBeNull();
    expect(formatPaiseToRupees(0)).toBeNull();
  });
});
