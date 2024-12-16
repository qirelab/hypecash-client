import { configureStore } from '@reduxjs/toolkit';
import notificationSliceReducer from './slice/notification';
import modalSliceReducer from './slice/modal';

const store = configureStore({
    reducer: {
      notificationSliceMode: notificationSliceReducer,
      modalSliceMode: modalSliceReducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export default store;