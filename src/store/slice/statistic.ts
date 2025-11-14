import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FeedBack } from '@/components/FeedbacksBlock/FeedbacksBlock.styles';

export interface Earning {
  averageTime: number | string;
  averageEarningYesterday: number;
  cashoutsYesterday: number;
  total: number;
}

export interface Offer {
  id: string;
  name: string;
  type?: 'game' | 'other';
  price: number;
  rating?: number;
  image: string;
  isAndroid?: boolean;
  isIos?: boolean;
  isDesktop?: boolean;
  withbutton?: boolean;
}

export interface Reviews {
  total: number;
  data: FeedBack[];
}

export interface User {
  uid: string;
  name: string;
  avatarUrl: string;
}

export interface LeaderboardUser {
  user: User;
  totalEarnings: number;
  prize: number;
}

export interface Leaderboard {
  meta: { total: number; offset: number; limit: number };
  data: LeaderboardUser[];
  userStats: {
    totalEarnings: number;
    position: number;
  };
}

export interface Offers {
  meta: { total: number; offset: number; limit: number };
  offers: Offer[];
}

export interface StatisticState {
  earning: Earning | null;
  reviews: Reviews | null;
  offers: Offers | null;
  leaderboard: Leaderboard | null;
}

const initialState: StatisticState = {
  earning: null,
  reviews: null,
  offers: null,
  leaderboard: null,
};

const StatisticSlice = createSlice({
  name: 'Statistic',
  initialState,
  reducers: {
    setStatisticState(state, action: PayloadAction<StatisticState>) {
      state.earning = action.payload.earning;
      state.reviews = action.payload.reviews;
      state.offers = action.payload.offers;
    },
    setEarning(state, action: PayloadAction<Earning | null>) {
      state.earning = action.payload;
    },
    setReviews(state, action: PayloadAction<Reviews | null>) {
      state.reviews = action.payload;
    },
    setOffers(state, action: PayloadAction<Offers | null>) {
      state.offers = action.payload;
    },
    setLeaderboard(state, action: PayloadAction<Leaderboard>) {
      state.leaderboard = action.payload;
    },
  },
});

export const {
  setStatisticState,
  setEarning,
  setReviews,
  setOffers,
  setLeaderboard,
} = StatisticSlice.actions;
export default StatisticSlice.reducer;
