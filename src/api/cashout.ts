import { AxiosResponse } from 'axios';
import { basicFetch } from './base';
import { CashoutWithUser } from '@/store/slice/cashout';

export const handleCashoutsFetch = (limit: number, offset: number = 0): Promise<AxiosResponse<CashoutWithUser[]>> => {
  return basicFetch.get(`/cashouts`, {
    params: { limit, offset },
  });
};