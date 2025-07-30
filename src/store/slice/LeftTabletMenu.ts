import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isOpenMenu: false,
};

const leftTabletMenuSlice = createSlice({
  name: 'leftNavBar',
  initialState,
  reducers: {
    setOpenTabletMenu: (state, action) => {
      state.isOpenMenu = action.payload;
    },
  },
});

export const { setOpenTabletMenu } = leftTabletMenuSlice.actions;
export default leftTabletMenuSlice.reducer;
