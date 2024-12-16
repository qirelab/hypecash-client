import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  section: 'offers',
  sectionElement: 'game',
};

const leftNavBarSlice = createSlice({
  name: 'leftNavBar',
  initialState,
  reducers: {
    setSelectedNavBarItem: (state, action) => {
      const [section, sectionElement] = action.payload;
      state.section = section;
      state.sectionElement = sectionElement;
    },
  },
});

export const { setSelectedNavBarItem } = leftNavBarSlice.actions;
export default leftNavBarSlice.reducer;
