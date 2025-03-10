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
      {modals.map(({ id, content, isClosable = true }) => (
        <Modal
          key={id}
          open
          onClose={() => {
            if (isClosable) {
              closeModalHandler(id);
            }
          }}
        >
          <StyledModalWrapper>
            <StyledModalContainer>
              <StyledModalCloseButton
                onClick={() => {
                  if (isClosable) {
                    closeModalHandler(id);
                  }
                }}
                variant="contained"
                width="32px"
                height="32px"
                startIcon={<Close size="20px" fill="white" />}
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
