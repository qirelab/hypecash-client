import { AxiosResponse } from 'axios';
import { CashoutWithUser } from '@/store/slice/cashout';
import { basicFetch, protectedFetch } from './base';

export const handleCashoutsFetch = (limit: number, offset: number = 0): Promise<AxiosResponse<CashoutWithUser[]>> => {
  return basicFetch.get(`/cashouts`, {
    params: { limit, offset },
  });
};

type HandleWithdwawPayload = Record<string, unknown> & {
  amount: number,
  amountInCurrency?: number,
  brandName?:
  string, exchangeRate?: number,
  currency?: string
};
export const handleWithdraw = (method: string,
  payload: HandleWithdwawPayload): Promise<AxiosResponse<{ success: true }>> => {
  return protectedFetch.post(`/cashouts/${method}`,
    { ...payload, amount: payload.amount * 1000, brandName: payload.brandName, exchangeRate: payload.exchangeRate });
};
