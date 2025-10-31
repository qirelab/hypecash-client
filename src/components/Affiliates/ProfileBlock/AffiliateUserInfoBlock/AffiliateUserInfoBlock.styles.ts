import { Box, BoxProps, styled, Typography } from '@mui/material';
import { SealPercent } from '@/icons';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledUserInfoContainer = styled(Box)<BoxProps>(() => ({
  flex: '1',
  display: 'flex',
  backgroundColor: '#3E4479',
  borderRadius: '16px',
  padding: '20px',
  overflow: 'hidden',
  gap: '20px',
}));

export const StyledAvatarContainer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexBasis: '30%',
  '@media (width <= 1200px)': {
    display: 'none',
  },
}));

export const StyledAvatarContainerTablet = styled(Box)(() => ({
  display: 'none',
  '@media (width <= 1200px)': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
}));

export const StyledAvatar = styled(HypeAvatar)(() => ({
  width: '100%',
  height: 'auto',
  '& svg': {
    height: '100%',
    width: '100%',
  },
  '@media (width <= 1200px)': {
    width: '60px',
    height: '60px',
  },
}));

export const StyledSealIcon = styled(SealPercent)(() => ({
  width: '24px',
  height: '24px',
  minHeight: '24px',
  minWidth: '24px',
}));

export const StyledBackgroundTier = styled(Box)(() => ({
  width: '60px',
  height: '60px',
  borderRadius: '8px',
  background: 'rgba(255, 255, 255, 0.05)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  '@media (width <= 1200px)': {
    width: '48px',
    height: '48px',
  },
}));

export const StyledTypographyTier = styled(Typography)(() => ({
  fontWeight: '700',
  fontSize: '16px',
  color: '#FFF',
  '@media (width <= 1200px)': {
    display: 'none',
  },
}));

export const StyledTierImg = styled('img')(() => ({
  width: '28px',
  height: '28px',
  objectFit: 'cover',
}));

export const StyledBackgroundCommission = styled(Box)(() => ({
  width: '183px',
  height: '60px',
  padding: '0 10px',
  display: 'flex',
  borderRadius: '8px',
  background: 'rgba(255, 255, 255, 0.05)',
  alignItems: 'center',
  gap: '10px',
  overflow: 'hidden',
  '@media (width <= 1200px)': {
    width: '173px',
    height: '48px',
  },
}));

export const StyledBackgroundIcon = styled(Box)(() => ({
  width: '60px',
  height: '60px',
  borderRadius: '8px',
  background: 'rgba(145, 255, 77, 0.2)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  '@media (width <= 1200px)': {
    width: '48px',
    height: '48px',
  },
}));

export const StyledTypographyAvailable = styled(Typography)(() => ({
  fontWeight: '500',
  fontSize: '16px',
  color: '#A7B1F4',
  '@media (width <= 1200px)': {
    fontSize: '14px',
  },
}));

export const StyledButtonClaim = styled(HypeButton)(() => ({
  width: '184px',
  height: '60px',
  borderradius: '8px',
  '@media (width <= 1200px)': {
    height: '48px',
    width: '148px',
  },
}));

export const StyledName = styled(Typography)(() => ({
  color: '#FFF',
  fontSize: '20px',
  fontWeight: '700',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  overflow: 'hidden',
}));

export const StyledTypographyCommission = styled(Typography)(() => ({
  fontWeight: '700',
  fontSize: '16px',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  overflow: 'hidden',
}));

export const StyledFlagContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['countryCode'].includes(prop),
})<{ countryCode: string }>(({
  countryCode,
}) => ({
  position: 'relative',
  width: '24px',
  height: '24px',
  minWidth: '24px',
  minHeight: '24px',
  backgroundImage: `url(/images/flags/${countryCode}.svg)`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  borderRadius: '50%',
  boxShadow: '0px 2px 2px 0px #00000017',
}));

export const StyledTierContainer = styled(Box)(() => ({
  display: 'flex',
  width: '100%',
  justifyContent: 'space-between',
  '@media (width <= 1024px)': {
    gap: '10px',
    justifyContent: 'unset',
  },
}));

export interface AffiliateUserInfoBlockProps {
  commission: number;
  setRefresh: React.Dispatch<React.SetStateAction<boolean>>;
}
