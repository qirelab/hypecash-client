import { protectedFetch } from './base';

export const handleOffersFetch = (params: string) => {
  return protectedFetch.get(`/offers?${params}`);
};

export const handleOfferFetch = (id: string) => {
  return protectedFetch.get(`/offers/${id}`);
};