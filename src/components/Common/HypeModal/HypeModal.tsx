'use client';
import { Box } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { closeModal } from '@/store/slice/modal';
import { Close } from '@/icons';
import { StyledModal, StyledModalCloseButton, StyledModalContainer, StyledModalWrapper } from './HypeModal.styles';

const HypeModal: React.FC = () => {
  const dispatch = useDispatch();
  const modals = useSelector((state: RootState) => state.modalSliceMode.modals);

  const closeModalHandler = (id: string, onClose?: () => void) => {
    if (onClose) {
      onClose();
    }
    dispatch(closeModal(id));
  };


  return (
    <>
      {modals.map(({ id, content, onClose }) => (
        <StyledModal
          key={id}
          open
          onClose={() => {
            closeModalHandler(id, onClose);
          }}
        >
          <StyledModalWrapper>
            <StyledModalContainer>
              <Box position="absolute" right="20px" height="100%">
                <StyledModalCloseButton
                  onClick={() => {
                    closeModalHandler(id, onClose);
                  }}
                  variant="contained"
                  width="32px"
                  height="32px"
                  startIcon={<Close size="20px" fill="white" />}
                />
              </Box>
              {content}
            </StyledModalContainer>
          </StyledModalWrapper>
        </StyledModal>
      ))}
    </>
  );
};

export default HypeModal;
