'use client';
import React from 'react';
import { Box } from '@mui/material';
import { ArrowLeft } from '@/icons';
import { useRouter } from '@/i18n/routing';
import HypeButton from '../Common/HypeButton/HypeButton';
import { StyledContainer, StyledTypography } from './BackAppBar.styles';

const BackAppBar: React.FC = () => {
  const router = useRouter();
  return (
    <StyledContainer>
      <Box display="flex" alignItems="center" gap="15px">
        <HypeButton width="40px" height="40px"
          startIcon={<ArrowLeft size="24px" fill="#A7B1F4" />}
          variant="contained"
          color="secondary"
          onClick={() => router.push('/dashboard/earn')}
        />
        <img src="/images/logo-new.svg" height="100%" />
        <StyledTypography fontWeight={900} fontSize={36}>
          Hype<span>Cash</span>
        </StyledTypography>
      </Box>
    </StyledContainer>
  );
};

export default BackAppBar;
