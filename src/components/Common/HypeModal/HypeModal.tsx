'use client';
import { Modal } from '@mui/material';
import React from 'react';
import { Close } from '@/icons';
import { HypeModalProps, StyledModalCloseButton, StyledModalContainer, StyledModalWrapper } from './HypeModal.styles';

const HypeModal: React.FC<HypeModalProps> = ({ children, onClose, ...props }) => {
  return (
    <Modal {...props} onClose={onClose}>
      <StyledModalWrapper>
        <StyledModalContainer>
          <StyledModalCloseButton
            onClick={onClose}
            variant="contained"
            width="32px"
            height="32px"
            startIcon={<Close size="24px" fill="white" />}
          />
          {children}
        </StyledModalContainer>
      </StyledModalWrapper>
    </Modal>
  );
};

export default HypeModal;