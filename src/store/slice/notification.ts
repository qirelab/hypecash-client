import { createSlice } from '@reduxjs/toolkit';

type NotificationType = 'offer' | 'review';

type State = {
  notifications: {
    type: NotificationType,
    data: unknown,
    read: boolean,
  }[]
}

const initialState: State = {
  notifications: [
    { type: 'offer', data: 'hello', read: false },
    { type: 'review', data: 'hello', read: false },
    { type: 'review', data: 'hello', read: false },
  ],
};

const NotificationSlice = createSlice(
  {
    name: 'Notification',
    initialState,
    reducers: {
      markAllRead(state) {
        state.notifications = state.notifications.map(n => ({ ...n, read: true }));
      },
    },
  }
);

export const { markAllRead } = NotificationSlice.actions;
export default NotificationSlice.reducer;
