import { styled } from '@mui/material';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledInput = styled(HypeInput)(() => ({
  flex: 1,
  marginRight: '10px',
}));


export const StyledSubmitButton = styled(HypeButton)(() => ({
  padding: '10px 12px',
}));
