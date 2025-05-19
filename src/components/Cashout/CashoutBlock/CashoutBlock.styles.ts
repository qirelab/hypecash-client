'use client';
import { CashoutCardProps } from '@/components/Cashout/CashoutCard/CashoutCard.styles';
import { WithdrawCardWithAmount } from '@/components/CashoutPopup/CashoutPopup.styles';

export interface CashoutCardsWithDetailInfo extends Omit<CashoutCardProps, 'currentAmount'> {
  withdrawalFee : number;
  backgroundImageMethod: string;
  note: string;
  cards: WithdrawCardWithAmount[]; 
}

export interface CashoutBlockProps {
  title: string;
  cashouts: CashoutCardsWithDetailInfo[];
}
