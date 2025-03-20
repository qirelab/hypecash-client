import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState = {
  color: '#161A3F',
  image: 'none',
};

const BackgroundSlice = createSlice(
  {
    name: 'Background',
    initialState,
    reducers: {
      setBackgroundState(state, action: PayloadAction<{ color: string | null, image: string | null }>) {
        state.color = action.payload?.color || '#161A3F';
        state.image = action.payload?.image || 'none';
      },
    },
  }
);

export const { setBackgroundState } = BackgroundSlice.actions;
export default BackgroundSlice.reducer;