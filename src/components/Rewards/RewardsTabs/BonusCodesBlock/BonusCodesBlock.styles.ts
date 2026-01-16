import { Box, BoxProps, styled } from '@mui/material';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledBlockContainer = styled(Box)<BoxProps>(() => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '20px',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
}));

export const StyledSocialsContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 20,
  marginTop: '20px',
}));

export const StyledInput = styled(HypeInput)(() => ({
  marginTop: '20px',
}));

export const StyledHypeButtonInput = styled(HypeButton)(() => ({
  fontWeight: 700,
  fontSize: '16px',
}));

export interface BonusCodeApply {
  success: boolean,
  bonusAmount: number
}
