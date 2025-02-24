import { basicFetch } from './base';

export const handleCashoutsFetch = (params?: string) => {
  return basicFetch.get(`/cashouts?${params}`);
};