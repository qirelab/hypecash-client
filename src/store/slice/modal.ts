import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ReactNode } from 'react';

export interface ModalState {
  content: ReactNode;
  showModal: boolean;
}

const initialState: ModalState = {
  content: null,
  showModal: false,
};

const ModalSlice = createSlice({
  name: 'Modal',
  initialState,
  reducers: {
    setModalState(state, action: PayloadAction<ModalState>) {
      const { content, showModal } = action.payload;
      state.content = content;
      state.showModal = showModal;
    },
    closeModalState(state) {
      state.showModal = false;
    },
  },
});

export const { setModalState, closeModalState } = ModalSlice.actions;
export default ModalSlice.reducer;
