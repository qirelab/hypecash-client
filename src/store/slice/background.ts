import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState = {
  background: '#0E112D',
};

const BackgroundSlice = createSlice(
  {
    name: 'Background',
    initialState,
    reducers: {
      setBackgroundState(state, action: PayloadAction<string>) {
        if (action.payload)
          state.background = action.payload;
      },
    },
  }
);

export const { setBackgroundState } = BackgroundSlice.actions;
export default BackgroundSlice.reducer;