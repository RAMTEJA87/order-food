import { apiClient } from './api';

export async function fetchHealth() {
  const response = await apiClient.get('/health');
  return response.data;
}

export async function fetchPublicSettings() {
  const response = await apiClient.get('/settings/public');
  return response.data;
}
