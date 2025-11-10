import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CashoutWithUser {
  id: string;
  amount: number;
  method: string;
  completedAt: string;
  name: string;
  avatarUrl: string;
}

export interface GiftCardResponse {
  country: string;
  currencyCode: string;
  usdExchangeRate: number;
  availability: AvailabilityMetod;
}

export interface AvailabilityMetod {
  Visa: boolean;
  'Google Play': boolean;
  Apple: boolean;
  Amazon: boolean;
}

interface CashoutsState {
  cashouts: CashoutWithUser[];
}

const initialState: CashoutsState = {
  cashouts: [],
};

const cashoutsSlice = createSlice({
  name: 'cashouts',
  initialState,
  reducers: {
    setCashouts: (state, action: PayloadAction<CashoutWithUser[]>) => {
      state.cashouts = action.payload;
    },
    addCashout: (state, action: PayloadAction<CashoutWithUser>) => {
      state.cashouts.unshift(action.payload);
      if (state.cashouts.length > 20) {
        state.cashouts.pop();
      }
    },
  },
});

export const { addCashout, setCashouts } = cashoutsSlice.actions;
export default cashoutsSlice.reducer;
