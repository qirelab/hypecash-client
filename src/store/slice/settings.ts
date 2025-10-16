import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SettingsState {
  nameEdit: string;
  openNameEdit: boolean;
}

const initialState: SettingsState = {
  nameEdit: '',
  openNameEdit: false,
};

const SettingsSlice = createSlice({
  name: 'Settings',
  initialState,
  reducers: {
    setNameEdit(state, action: PayloadAction<string>) {
      state.nameEdit = action.payload;
    },
    setOpenNameEdit(state, action: PayloadAction<boolean>) {
      state.openNameEdit = action.payload;
    },
  },
});

export const { setNameEdit, setOpenNameEdit } = SettingsSlice.actions;
export default SettingsSlice.reducer;



