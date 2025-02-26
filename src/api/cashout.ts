import { AxiosResponse } from 'axios';
import { CashoutWithUser } from '@/store/slice/cashout';
import { basicFetch } from './base';

export const handleCashoutsFetch = (limit: number, offset: number = 0): Promise<AxiosResponse<CashoutWithUser[]>> => {
  return basicFetch.get(`/cashouts`, {
    params: { limit, offset },
  });
};