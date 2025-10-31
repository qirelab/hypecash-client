import { createSlice } from '@reduxjs/toolkit';

export interface ChatState {
  open: boolean;
}

const initialState: ChatState = {
  open: false,
};

const ChatSlice = createSlice({
  name: 'Chat',
  initialState,
  reducers: {
    openChat(state) {
      state.open = true;
    },
    closeChat(state) {
      state.open = false;
    },
  },
});

export const { openChat, closeChat } = ChatSlice.actions;
export default ChatSlice.reducer;
