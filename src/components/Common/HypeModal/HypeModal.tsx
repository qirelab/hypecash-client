'use client';
import { Modal } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Close } from '@/icons';
import { closeModalState } from '@/store/slice/modal';
import { RootState } from '@/store/store';
import { HypeModalProps, StyledModalCloseButton, StyledModalContainer, StyledModalWrapper } from './HypeModal.styles';

const HypeModal: React.FC<HypeModalProps> = ({ onClose, ...props }) => {
  const modalControl = useSelector((state: RootState) => state.modalSliceMode.showModal);
  const content = useSelector((state: RootState) => state.modalSliceMode.content);
  const dispatch = useDispatch();

  const closeModal = () => {
    dispatch(closeModalState());
    onClose?.();
  };

  return (
    <Modal {...props} onClose={closeModal} open={modalControl}>
      <StyledModalWrapper>
        <StyledModalContainer>
          <StyledModalCloseButton
            onClick={closeModal}
            variant="contained"
            width="32px"
            height="32px"
            startIcon={<Close size="24px" fill="white" />}
          />
          {content}
        </StyledModalContainer>
      </StyledModalWrapper>
    </Modal>
  );
};

export default HypeModal;
