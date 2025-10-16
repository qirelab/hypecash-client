import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { RootState } from '@/store/store';
import { setNameEdit as setNameEditAction } from '@/store/slice/settings';
import { useSettingsLogic } from '../SettingsPopup/useSettingsLogic';
import { StyledContainer } from './EditNamePopup.styles';

const EditNamePopup: React.FC = () => {
  const { handleUpdate, loading } = useSettingsLogic();
  const dispatch = useDispatch();
  const nameEdit = useSelector((state: RootState) => state.settings.nameEdit);
  const setNameEdit = (value: string) => {
    dispatch(setNameEditAction(value));
  };
  const t = useTranslations();
  return (
    <StyledContainer>
      <Box display="flex" flexDirection="column" gap="10px">
        <Typography fontWeight={700} fontSize="16px">
          {t('change_name')}
        </Typography>
        <HypeInput
          backgroundcolor="#1C2147"
          value={nameEdit}
          onChange={(e) => {
            if (e.target.value.length <= 30) setNameEdit(e.target.value);
          }}
        />
      </Box>
      <HypeButton
        width="100%"
        height="48px"
        variant="contained"
        color="success"
        texttransform="uppercase"
        isLoading={loading}
        onClick={handleUpdate}
      >
        {t('save')}
      </HypeButton>
    </StyledContainer>
  );
};

export default EditNamePopup;