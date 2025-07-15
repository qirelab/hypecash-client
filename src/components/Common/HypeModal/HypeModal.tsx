'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { closeModal } from '@/store/slice/modal';
import { ArrowLeft, Close } from '@/icons';
import {
  StyledButtonContainer,
  StyledModal,
  StyledModalCloseButton,
  StyledModalCloseButtonMobile,
  StyledModalContainer,
  StyledModalWrapper,
} from './HypeModal.styles';


const HypeModal: React.FC = () => {
  const dispatch = useDispatch();
  const t = useTranslations();
  const modals = useSelector((state: RootState) => state.modalSliceMode.modals);

  const closeModalHandler = (id: string, onClose?: () => void) => {
    if (onClose) {
      onClose();
    }
    dispatch(closeModal(id));
  };


  return (
    <>
      {modals.map(({ id, content, onClose, fullScreenOnMobile = false }) => (
        <StyledModal
          key={id}
          open
          onClose={() => {
            closeModalHandler(id, onClose);
          }}
        >
          <StyledModalWrapper fullScreenOnMobile={fullScreenOnMobile}>
            <StyledModalContainer>
              <StyledButtonContainer fullScreenOnMobile={fullScreenOnMobile}>
                <StyledModalCloseButton
                  fullScreenOnMobile={fullScreenOnMobile}
                  onClick={() => {
                    closeModalHandler(id, onClose);
                  }}
                  variant="contained"
                  width="32px"
                  height="32px"
                  startIcon={<Close size="20px" fill="white" />}
                />
                <StyledModalCloseButtonMobile
                  fullScreenOnMobile={fullScreenOnMobile}
                  textcolor="#FFF"
                  fontWeight="500"
                  onClick={() => {
                    closeModalHandler(id, onClose);
                  }}
                  startIcon={<ArrowLeft size="28px" />}
                >
                  {t('back')}
                </StyledModalCloseButtonMobile>
              </StyledButtonContainer>
              {content}
            </StyledModalContainer>
          </StyledModalWrapper>
        </StyledModal>
      ))}
    </>
  );
};

export default HypeModal;
