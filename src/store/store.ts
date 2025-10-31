import { configureStore } from '@reduxjs/toolkit';
import notificationSliceReducer from './slice/notification';
import modalSliceReducer from './slice/modal';
import leftNavBarSliceReducer from './slice/leftNavBar';
import backgroundSliceReducer from './slice/background';
import cashoutSliceReducer from './slice/cashout';
import statisticSliceReducer from './slice/statistic';
import leftTabletMenuSliceReducer from './slice/LeftTabletMenu';
import settingsSliceReducer from './slice/settings';
import chatSliceReducer from './slice/chat';

const store = configureStore({
  reducer: {
    leftNavBarSliceMode: leftNavBarSliceReducer,
    notificationSliceMode: notificationSliceReducer,
    modalSliceMode: modalSliceReducer,
    backgroundSliceMode: backgroundSliceReducer,
    cashouts: cashoutSliceReducer,
    statisticSliceMode: statisticSliceReducer,
    leftTabletMenuSliceMode: leftTabletMenuSliceReducer,
    settings: settingsSliceReducer,
    chat: chatSliceReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: false,
  }),
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export default store;
