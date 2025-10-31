import { Box, Typography } from '@mui/material';
import { styled } from '@mui/system';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { SealCheck, Warning } from '@/icons';

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '20px',
  flexDirection: 'column',
  width: '958px',
  marginTop: '70px',
  padding: '20px',
  maxWidth: '100%',
  '@media (width < 1024px)': {
    width: '536px',
    padding: '20px 16px',
  },
}));

export const StyledSettingsContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '20px',
  '@media (width < 1024px)': {
    flexDirection: 'column',
  },
}));

export const StyledIconContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
}));

export const StyledSealCheck = styled(SealCheck)(() => ({
  minWidth: '20px',
  height: '20px',
  width: '20px',
}));

export const StyledWarning = styled(Warning)(() => ({
  minWidth: '20px',
  height: '20px',
  width: '20px',
}));

export const StyledFlagContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['countryCode'].includes(prop),
})<{ countryCode: string }>(({
  countryCode,
}) => ({
  position: 'relative',
  width: '20px',
  height: '20px',
  backgroundImage: `url(/images/flags/${countryCode}.svg)`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  borderRadius: '50%',
  boxShadow: '0px 2px 2px 0px #00000017',
}));

export const StyledInfoContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '20px',
  padding: '20px',
  backgroundColor: '#313668',
  borderRadius: '16px',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

export const StyledBackgroundContainer = styled(Box)(() => ({
  padding: '2px',
  borderRadius: '16px',
  background: 'linear-gradient(180deg, #373c6f, #313668)',
}));

export const StyledButton = styled(HypeButton)(() => ({
  fontWeight: 700,
  fontSize: '20px',
  height: '35px',
  width: '30%',
  minWidth: '200px',
  flexShrink: 0,
}));

export const StyledTypography = styled(Typography)(() => ({
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: '400px',
  '@media (width < 1024px)': {
    maxWidth: '200px',
  },
}));

export const StyledIdTypography = styled(Typography)(() => ({
  '@media (width < 550px)': {
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: '100px',
  },
}));
