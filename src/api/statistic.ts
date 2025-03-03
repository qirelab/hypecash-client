import { basicFetch } from './base';

export const handleStatistic = () => {
  return basicFetch.get(`/earnings`);
};

export const handleReview = (params: string) => {
  return basicFetch.get(`/reviews?${params}`);
};

export const handleOffersBasicFetch = (params: string) => {
  return basicFetch.get(`/offers?${params}`);
};