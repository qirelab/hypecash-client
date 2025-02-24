import { configureStore } from '@reduxjs/toolkit';
import notificationSliceReducer from './slice/notification';
import modalSliceReducer from './slice/modal';
import leftNavBarSliceReducer from './slice/leftNavBar';
import cashoutSliceReducer from './slice/cashout';

const store = configureStore({
  reducer: {
    leftNavBarSliceMode: leftNavBarSliceReducer,
    notificationSliceMode: notificationSliceReducer,
    modalSliceMode: modalSliceReducer,
    cashouts: cashoutSliceReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: false,
  }),
});

export type RootState = ReturnType<typeof store.getState>;
export default store;