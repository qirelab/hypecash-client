import { AxiosResponse } from 'axios';
import { GiftCardResponse } from '@/store/slice/cashout';
import { basicFetch} from './base';

export const handleAvailableGiftCards = async (): Promise<AxiosResponse<GiftCardResponse>> => {
  return await basicFetch.get(`/gift-card/availability`);
};