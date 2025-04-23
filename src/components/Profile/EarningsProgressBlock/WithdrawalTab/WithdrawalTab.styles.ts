import { JSX } from 'react';

export interface WithdrawalTabProps {
  data: DataItem[];
}

export interface Row {
  type: JSX.Element;
  reward: string;
  email: string;
  transactionId: string;
  date: string;
  status: JSX.Element;
}

export interface DataItem {
  id: string;
  method: string;
  amount: number;
  email: string;
  transactionId: string;
  date: string;
  status: string;
}