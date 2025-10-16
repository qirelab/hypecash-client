import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ReactNode } from 'react';

export interface Modal {
  id: string;
  content: ReactNode;
  onClose?: () => void;
  fullScreenOnMobile?: boolean;
  withoutBackButton?: boolean;
  position?: 'center' | 'end';
  paddingOnMobile?: string;
  disableClose?: boolean;
}

export interface ModalState {
  modals: Modal[];
}

const initialState: ModalState = {
  modals: [],
};

const ModalSlice = createSlice({
  name: 'Modal',
  initialState,
  reducers: {
    openModal(state, action: PayloadAction<Modal>) {
      state.modals.push(action.payload);
    },
    closeModal(state, action: PayloadAction<string>) {
      state.modals = state.modals.filter((modal) => modal.id !== action.payload);
    },
    closeAllModals(state) {
      state.modals = [];
    },
  },
});

export const { openModal, closeModal, closeAllModals } = ModalSlice.actions;
export default ModalSlice.reducer;
