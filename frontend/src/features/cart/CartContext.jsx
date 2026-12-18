import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { extractApiError } from '../../lib/api';
import { fetchCartQuote } from './cartService';

const CART_STORAGE_KEY = 'smart_dhaba_cart_v1';

function generateIdempotencyKey() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `cart-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function readStoredCart() {
  if (typeof window === 'undefined') {
    return { items: [], idempotencyKey: generateIdempotencyKey() };
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.items)) {
        return {
          items: parsed.items,
          idempotencyKey: parsed.idempotencyKey || generateIdempotencyKey(),
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return { items: [], idempotencyKey: generateIdempotencyKey() };
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const initial = useMemo(() => readStoredCart(), []);
  const [items, setItems] = useState(initial.items);
  const [idempotencyKey, setIdempotencyKey] = useState(initial.idempotencyKey);
  const [quote, setQuote] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteError, setQuoteError] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify({ items, idempotencyKey })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [items, idempotencyKey]);

  const refreshQuote = useCallback(async (currentItems) => {
    if (!currentItems || currentItems.length === 0) {
      setQuote(null);
      setQuoteError('');
      setQuoteLoading(false);
      return;
    }

    setQuoteLoading(true);
    setQuoteError('');
    try {
      const data = await fetchCartQuote(currentItems);
      setQuote(data);
    } catch (err) {
      setQuoteError(extractApiError(err));
    } finally {
      setQuoteLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshQuote(items);
  }, [items, refreshQuote]);

  const addItem = useCallback((entry) => {
    const normalizedAddons = [...(entry.addonIds || [])].sort();
    const lineKey = [
      entry.menuItemId,
      entry.variantId || 'base',
      entry.spiceLevel || 'none',
      normalizedAddons.join(','),
      (entry.specialInstructions || '').trim(),
    ].join('|');

    setItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.lineKey === lineKey);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: Math.min(50, updated[existingIdx].quantity + (entry.quantity || 1)),
        };
        return updated;
      }
      return [
        ...prev,
        {
          lineKey,
          menuItemId: entry.menuItemId,
          nameEn: entry.nameEn,
          nameTe: entry.nameTe,
          dietType: entry.dietType,
          supportsSpiceLevel: Boolean(entry.supportsSpiceLevel),
          variantId: entry.variantId || null,
          variantLabelEn: entry.variantLabelEn || null,
          variantLabelTe: entry.variantLabelTe || null,
          addonIds: normalizedAddons,
          quantity: entry.quantity || 1,
          spiceLevel: entry.spiceLevel || null,
          specialInstructions: (entry.specialInstructions || '').trim().slice(0, 200),
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((lineKey, quantity) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.lineKey !== lineKey));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.lineKey === lineKey
          ? { ...item, quantity: Math.min(50, Math.max(1, quantity)) }
          : item
      )
    );
  }, []);

  const updateLineCustomisation = useCallback((lineKey, patch) => {
    setItems((prev) =>
      prev.map((item) =>
        item.lineKey === lineKey
          ? {
              ...item,
              spiceLevel: patch.spiceLevel !== undefined ? patch.spiceLevel : item.spiceLevel,
              specialInstructions:
                patch.specialInstructions !== undefined
                  ? String(patch.specialInstructions).slice(0, 200)
                  : item.specialInstructions,
            }
          : item
      )
    );
  }, []);

  const removeItem = useCallback((lineKey) => {
    setItems((prev) => prev.filter((item) => item.lineKey !== lineKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setQuote(null);
    setQuoteError('');
    setIdempotencyKey(generateIdempotencyKey());
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value = {
    items,
    totalCount,
    idempotencyKey,
    quote,
    quoteLoading,
    quoteError,
    drawerOpen,
    setDrawerOpen,
    addItem,
    updateQuantity,
    updateLineCustomisation,
    removeItem,
    clearCart,
    refreshQuote: () => refreshQuote(items),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
