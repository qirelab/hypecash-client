import { DataItem } from '../EarningsProgressBlock.styles';

export interface EarningsInProgressTabProps {
  data: DataItem[];
  isCardView: boolean;
  setCardView: (value: boolean) => void;
}