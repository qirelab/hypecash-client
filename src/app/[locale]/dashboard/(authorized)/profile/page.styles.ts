import { Box, BoxProps, styled, Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { HypeButtonProps } from '@/components/Common/HypeButton/HypeButton.styles';

export const StyledProfileContainer = styled(Box)<BoxProps>(() => ({
  backgroundColor: '#4D54924D',
  flex: '1',
  height: '100%',
  borderRadius: '20px 20px 0 0',
  padding: '40px 0',
  '@media (width <= 1024px)': {
    padding: '20px 0',
    borderRadius: '0',
  },
}));

export const StyledTypography = styled(Typography)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '@media (width <= 1024px)': {
    fontSize: '20px',
    lineHeight: '27px',
  },
}));

export const StyledWrapper = styled(Box)(() => ({
  maxWidth: '1104px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
}));

export const HeaderSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  width: '100%',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '0 40px',
  '@media (width <= 1024px)': {
    padding: '0 20px',
  },
}));

export const StyledHeaderContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
}));

export const ProfileInfoSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  width: '100%',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: '20px',
  padding: '0 40px',
  '@media (width <= 1024px)': {
    padding: '0 20px',
  },
}));

export const ProfileTabSection = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  width: '100%',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: '40px',
  padding: '0 40px',
  '@media (width <= 1024px)': {
    padding: '0 0 0 20px',
  },
}));

export const StyledSettingsButton = styled(HypeButton)<HypeButtonProps>(() => ({
  width: 'auto',
  height: '44px',
  fontWeight: '700',
  paddingLeft: '5px',
  paddingRight: '5px',
}));