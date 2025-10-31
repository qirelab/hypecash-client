import { Box, BoxProps, styled, Typography, TypographyProps } from '@mui/material';

export const StyledFirstSpotsContainer = styled(Box)<BoxProps>(() => ({
  maxWidth: '160px',
  flex: '1',
  height: '192px',
  overflow: 'hidden',
  backgroundImage: `url(/images/spots/affiliates-1-st.svg)`,
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  backgroundSize: '100% 100%',
  display: 'flex',
  flexDirection: 'column',
  paddingTop: '40px',
  alignItems: 'center',
  gap: '7px',
}));

export const StyledSecondSpotsContainer = styled(Box)<BoxProps>(() => ({
  maxWidth: '140px',
  flexBasis: '30%',
  height: '168px',
  overflow: 'hidden',
  backgroundImage: `url(/images/spots/affiliates-2-st.svg)`,
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  backgroundSize: '100% 100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  paddingTop: '30px',
  gap: '7px',
}));

export const StyledThirdSpotsContainer = styled(Box)<BoxProps>(() => ({
  maxWidth: '140px',
  flexBasis: '30%',
  height: '168px',
  overflow: 'hidden',
  backgroundImage: `url(/images/spots/affiliates-3-st.svg)`,
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  backgroundSize: '100% 100%',
  display: 'flex',
  flexDirection: 'column',
  paddingTop: '30px',
  alignItems: 'center',
  gap: '7px',
}));

export const StyledSpotsBox = styled(Box, {
  shouldForwardProp: (prop: string) => !['textColor'].includes(prop),
})<{ textColor: string, background: string }>(({
  textColor, background,
}) => ({
  width: '32px',
  height: '32px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: background,
  border: `1px solid ${textColor}`,
  borderRadius: '8px',
  color: textColor,
  fontSize: '16px',
  fontWeight: '700',
  textAlign: 'center',
}));

export const StyledName = styled(Typography)<TypographyProps>(() => ({
  fontWeight: '500',
  fontSize: '16px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  width: '90%',
  textAlign: 'center',
  cursor: 'pointer',
}));

export const StyledMoney = styled(Typography)<TypographyProps>(() => ({
  fontWeight: '700',
  fontSize: '16px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  width: '100%',
  textAlign: 'center',
}));

export interface LeaderboardUser {
  uid: string;
  name: string;
  avatarUrl: string;
  totalEarned: number;
  position: number;
}

export interface LeaderboardSpotsBlockProps extends BoxProps {
  topUsers: LeaderboardUser[];
}
