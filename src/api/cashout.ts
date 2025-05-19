import { AxiosResponse } from 'axios';
import { CashoutWithUser } from '@/store/slice/cashout';
import { basicFetch, protectedFetch } from './base';

export const handleCashoutsFetch = (limit: number, offset: number = 0): Promise<AxiosResponse<CashoutWithUser[]>> => {
  return basicFetch.get(`/cashouts`, {
    params: { limit, offset },
  });
};

export const handleWithdrawPayPal = (email: string, amount: number): Promise<AxiosResponse<{ success: true }>> => {
  return protectedFetch.post('/cashouts/paypal', {
    email,
    amount,
  });
};