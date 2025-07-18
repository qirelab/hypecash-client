import { Box, styled } from '@mui/material';
import { motion } from 'framer-motion';

export interface MotionSectionProps {
  images: string[];
}

export const StyledImageBgContainer = styled(Box)(() => ({
  backgroundImage: 'url(/images/background-logo.png)',
  minWidth: '100px',
  minHeight: '100px',
  backgroundSize: 'cover',
  borderRadius: '50%',
  padding: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '& img': {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
  },
  '@media (width <= 1024px)': {
    minWidth: '60px',
    minHeight: '60px',
    padding: '6px',
  },
}));

export const StyledContainer = styled(Box)(() => ({
  position: 'relative',
  overflow: 'hidden',
  width: '100%',
  maxWidth: '1105px',
  display: 'flex',
  justifyContent: 'center',
  '&::before, &::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    width: '40%',
    height: '100%',
    zIndex: 1,
  },

  '&::before': {
    left: 0,
    background:
      'linear-gradient(90deg, #272c5a 0%, rgba(39, 44, 90, 0.4) 10%, rgba(39, 44, 90, 0.1) 70%, rgba(39, 44, 90, 0) 100%)',
  },

  '&::after': {
    right: 0,
    background:
      'linear-gradient(270deg, #262B58 0%, rgba(39, 44, 90, 0.8) 30%, rgba(39, 44, 90, 0.6) 70%, rgba(39, 44, 90, 0) 100%)',
  },
}));

export const StyledMotionContainer = styled(motion.div)(() => ({
  display: 'flex',
  gap: '45px',
  width: '100%',
  '@media (width <= 1024px)': {
    gap: '55px',
  },
  '@media (width <= 768px)': {
    gap: '20px',
  },
  '@media (width <= 375px)': {
    gap: '10px',
  },
}));
