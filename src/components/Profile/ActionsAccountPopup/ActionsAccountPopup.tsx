import { useTranslations } from 'next-intl';
import React, { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AxiosError } from 'axios';
import { Box, Typography } from '@mui/material';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import { useSession } from '@/hooks/use-session';
import { handleUserDelete } from '@/api/user';
import { useAuthStore } from '@/hooks/use-auth-store';
import { closeAllModals, closeModal } from '@/store/slice/modal';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { ActionsAccountProps, StyledButton, StyledContainer } from './ActionsAccountPopup.styles';

const codeWorld = 'DELETE';

const ActionsAccountPopup: React.FC<ActionsAccountProps> = ({ type }) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { user, clear } = useAuthStore();
  const { uid } = user!;
  const { signOut } = useSession();
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = useCallback(({ target: { value } }: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(value);
  }, [inputValue]);
  const isButtonEnabled = inputValue.trim().toUpperCase() === codeWorld;
  const handleLogout = async () => {
    dispatch(closeAllModals());
    await signOut();
  };
  const handleDelete = async () => {
    try {
      setLoading(true);
      await handleUserDelete(uid);
      setLoading(false);
      clear();
      dispatch(closeAllModals());
      showSnackbar(t('acount_actions.account_deleted'), 'success');
    } catch (error) {
      if (error instanceof AxiosError) {
        showSnackbar(error.response?.data?.message || error.message, 'error');
      }
    }
  };

  return (
    <StyledContainer>
      <Box display="flex" flexDirection="column" gap="10px">
        <Typography variant="h5" fontWeight={700} textAlign="center">
          {type === 'delete' ? t('acount_actions.delete_your_account') : t('logout')}
        </Typography>
        <Typography fontWeight={700} color="primary.light" textAlign="center">
          {type === 'delete' ? (
            <>
              {t('acount_actions.to_delete_account')}{' '}
              <Typography component="span" variant="inherit" color="#FF8D8D">
                &apos;{codeWorld}&apos;
              </Typography>{' '}
              {t('acount_actions.below_please_note')}
            </>
          ) : (
            <>
              {t('acount_actions.you_are_about')}
            </>
          )}
        </Typography>
      </Box>
      {type === 'delete' && (
        <HypeInput backgroundcolor="#1C2147" placeholder="Delete" onChange={handleInputChange} />
      )}
      <Box display="flex" gap="20px">
        <StyledButton
          variant="contained"
          color="error"
          hovercolor="#E46F6F"
          onClick={() => dispatch(closeModal(type === 'delete' ? 'delete_popup' : 'logout_popup'))}
        >
          {t('cancel')}
        </StyledButton>
        <StyledButton
          variant="contained"
          backgroundcolor="#4D54924D"
          hovercolor="#4E548A"
          disabled={!isButtonEnabled && type === 'delete'}
          onClick={type === 'delete' ? handleDelete : handleLogout}
          isLoading={loading}
        >
          {type === 'delete' ? t('acount_actions.delete_account') : t('logout')}
        </StyledButton>
      </Box>
    </StyledContainer>
  );
};

export default ActionsAccountPopup;
