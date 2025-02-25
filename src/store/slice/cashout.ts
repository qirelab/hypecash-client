import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CashoutWithUser {
  id: string;
  amount: number;
  method: string;
  completedAt: string;
  name: string;
  avatarUrl: string;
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
    addCashout: (state, action: PayloadAction<CashoutWithUser>) => {
      state.cashouts.unshift(action.payload);
    },
  },
});

export const { addCashout } = cashoutsSlice.actions;
export default cashoutsSlice.reducer;
