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

  const closeModalHandler = (id: string, onClose?: () => void, disableClose?: boolean) => {
    if (disableClose) return;
    if (onClose) {
      onClose();
    }
    dispatch(closeModal(id));
  };


  return (
    <>
      {modals.map(({
        id, content, onClose, fullScreenOnMobile = false,
        withoutBackButton = false, disableClose = false,
        position = 'center', paddingOnMobile,
      }) => (
        <StyledModal
          key={id}
          open
          position={position}
          paddingOnMobile={paddingOnMobile}
          onClose={() => {
            closeModalHandler(id, onClose, disableClose);
          }}
        >
          <StyledModalWrapper fullScreenOnMobile={fullScreenOnMobile} paddingOnMobile={paddingOnMobile}>
            {!disableClose &&
              <StyledButtonContainer fullScreenOnMobile={fullScreenOnMobile} withoutBackButton={withoutBackButton}>
                <StyledModalCloseButtonMobile
                  withoutBackButton={withoutBackButton}
                  fullScreenOnMobile={fullScreenOnMobile}
                  textcolor="#FFF"
                  fontWeight="500"
                  onClick={() => {
                    closeModalHandler(id, onClose, disableClose);
                  }}
                  startIcon={<ArrowLeft size="28px" />}
                >
                  {t('back')}
                </StyledModalCloseButtonMobile>
              </StyledButtonContainer>
            }
            <StyledModalContainer>
              {!disableClose &&
                <StyledButtonContainer fullScreenOnMobile={fullScreenOnMobile} withoutBackButton={withoutBackButton}>
                  <StyledModalCloseButton
                    withoutBackButton={withoutBackButton}
                    fullScreenOnMobile={fullScreenOnMobile}
                    onClick={() => {
                      closeModalHandler(id, onClose, disableClose);
                    }}
                    variant="contained"
                    width="32px"
                    height="32px"
                    startIcon={<Close size="20px" fill="white" />}
                  />
                </StyledButtonContainer>
              }
              {content}
            </StyledModalContainer>
          </StyledModalWrapper>
        </StyledModal>
      ))}
    </>
  );
};

export default HypeModal;
