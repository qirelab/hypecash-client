import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [
    { message: 'hello', read: false },
  ],
};

const NotificationSlice = createSlice(
    {
        name: 'Notification',
        initialState,
        reducers:{
            setNotificationState(state,action){
              if (action.payload)
                state.notifications = action.payload;
            },
        },
    }
);

export const {setNotificationState} = NotificationSlice.actions;
export default NotificationSlice.reducer;