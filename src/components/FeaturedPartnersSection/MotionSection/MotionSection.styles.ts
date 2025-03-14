import { Box, styled } from '@mui/material';
import { motion } from 'framer-motion';

export interface MotionSectionProps {
  images: string[];
}

export const StyledImageBgContainer = styled(Box)(() => ({
  backgroundImage: 'url(/images/background-logo.png)',
  width: '100px',
  height: '100px',
  borderRadius: '50%',
  padding: '20px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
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
}));
