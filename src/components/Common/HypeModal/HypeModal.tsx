'use client';
import { Modal } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { closeModal } from '@/store/slice/modal';
import { Close } from '@/icons';
import { StyledModalCloseButton, StyledModalContainer, StyledModalWrapper } from './HypeModal.styles';

const HypeModal: React.FC = () => {
  const dispatch = useDispatch();
  const modals = useSelector((state: RootState) => state.modalSliceMode.modals);

  const closeModalHandler = (id: string) => {
    dispatch(closeModal(id));
  };

  return (
    <>
      {modals.map(({ id, content }) => (
        <Modal
          key={id}
          open
          onClose={() => closeModalHandler(id)}
        >
          <StyledModalWrapper>
            <StyledModalContainer>
              <StyledModalCloseButton
                onClick={() => closeModalHandler(id)}
                variant="contained"
                width="48px"
                height="48px"
                startIcon={<Close size="32px" fill="white" />}
              />
              {content}
            </StyledModalContainer>
          </StyledModalWrapper>
        </Modal>
      ))}
    </>
  );
};

export default HypeModal;
