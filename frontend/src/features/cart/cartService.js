import { apiClient } from '../lib/api';

export async function fetchCartQuote(items) {
  const payload = {
    items: items.map((line) => ({
      menuItemId: line.menuItemId,
      variantId: line.variantId || null,
      addonIds: line.addonIds || [],
      quantity: line.quantity,
      spiceLevel: line.spiceLevel || null,
      specialInstructions: line.specialInstructions || null,
    })),
  };
  const response = await apiClient.post('/cart/quote', payload);
  return response.data;
}
