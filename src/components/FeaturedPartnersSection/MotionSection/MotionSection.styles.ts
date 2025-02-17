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

export const StyledMotionContainer = styled(motion.div)(() => ({
  display: 'flex',
  gap: '45px',
  width: '100%',
}));
