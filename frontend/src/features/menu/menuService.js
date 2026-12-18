import { apiClient } from '../lib/api';

export async function fetchMenuCatalog({ lang = 'en', diet, q, category } = {}) {
  const params = { lang };
  if (diet) params.diet = diet;
  if (q && q.trim()) params.q = q.trim();
  if (category) params.category = category;
  const response = await apiClient.get('/menu', { params });
  return response.data;
}

export async function fetchMenuItemById(id, lang = 'en') {
  const response = await apiClient.get(`/menu/${id}`, { params: { lang } });
  return response.data;
}

export async function fetchDailySpecials(lang = 'en') {
  const response = await apiClient.get('/specials', { params: { lang } });
  return response.data;
}
