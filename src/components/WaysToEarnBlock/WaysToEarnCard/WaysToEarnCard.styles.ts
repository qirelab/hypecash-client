import { Box, BoxProps, styled } from '@mui/material';

export const StyledBackgroundContainer = styled(Box)(() => ({
  flex: 1,
  padding: '2px',
  borderRadius: '16px',
  background: 'linear-gradient(180deg, #2e3462, #21254C)',
}));

export const StyledContentContainer = styled(Box)(() => ({
  borderRadius: '16px',
  background: '#21254C',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '10px',
  minHeight: '100px',
  minWidth: '100px',
  height: '100%',
  padding: '20px',
}));

export const StyledImageContainer = styled(Box)(() => ({
  background: 'url(/images/bg-icons-in-block.png)',
  backgroundSize: 'cover',
  width: '100%',
  height: '70px',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

export interface WaysToEarnCardProps extends BoxProps {
  title: string;
  description: string;
  imagesrc: string;
}