import { JSX } from 'react';

export interface Row {
  type: JSX.Element;
  reward: string;
  email: string;
  transactionId: string;
  date: string;
  status: JSX.Element;
}

export interface Cashout {
  id: string;
  method: string;
  amount: number;
  email: string;
  transactionId: string;
  completedAt: Date;
  status: string;
}