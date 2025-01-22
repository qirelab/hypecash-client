import { useTranslations } from 'next-intl';
import React, { useCallback, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { useSession } from '@/hooks/use-session';
import { useRouter } from '@/i18n/routing';
import { handleUserDelete } from '@/api/user';
import { useAuthStore } from '@/hooks/use-auth-store';
import { closeModal } from '@/store/slice/modal';
import { ActionsAccountProps, StyledContainer } from './ActionsAccountPopup.styles';

const ActionsAccountPopup: React.FC<ActionsAccountProps> = ({ type }) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const router = useRouter();
  const { user, clear } = useAuthStore();
  const { uid } = user!;
  const { signOut } = useSession();
  const [inputValue, setInputValue] = useState('');
  const codeWorld = 'DELETE';
  const handleInputChange = useCallback(({ target: { value } }: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(value);
  }, [inputValue]);
  const isButtonEnabled = useMemo(() => {
    return inputValue.trim().toUpperCase() === codeWorld;
  }, [inputValue]);
  const handleLogout = async () => {
    await signOut();
    router.push('/');
  };
  const handleDelete = async () => {
    await handleUserDelete(uid);
    clear();
    router.push('/');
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
        <HypeButton
          width="50%"
          height="68px"
          variant="contained"
          color="error"
          textcolor="white"
          hovercolor="#E46F6F"
          onClick={() => dispatch(closeModal(type === 'delete' ? 'delete_popup' : 'logout_popup'))}
        >
          {t('cancel')}
        </HypeButton>
        <HypeButton
          width="50%"
          height="68px"
          variant="contained"
          backgroundcolor="#4D54924D"
          hovercolor="#4E548A"
          disabled={!isButtonEnabled && type === 'delete'}
          onClick={type === 'delete' ? handleDelete : handleLogout}
        >
          {type === 'delete' ? t('acount_actions.delete_account') : t('logout')}
        </HypeButton>
      </Box>
    </StyledContainer>
  );
};

export default ActionsAccountPopup;
