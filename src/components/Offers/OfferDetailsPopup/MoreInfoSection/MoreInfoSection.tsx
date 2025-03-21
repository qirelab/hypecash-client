'use client';
import { Box, Typography } from '@mui/material';
import React, { useState } from 'react';
import Icon from '@/components/Common/Icon/Icon';
import { StyledContainer, StyledActionContainer, MoreInfoSectionProps } from './MoreInfoSection.styles';

const MoreInfoSection: React.FC<MoreInfoSectionProps> = ({
  title, items,
}) => {
  const [open, setOpen] = useState(false);
  return (
    <StyledContainer open={open}>
      <StyledActionContainer onClick={() => setOpen(!open)}>
        <Typography variant="h6" fontWeight={700} lineHeight="27px">{title}</Typography>
        <Icon name={open ? 'CaretUp' : 'CaretDown'} size="20px" fill="#A7B1F4" />
      </StyledActionContainer>
      <Box display="flex" gap="10px">
        {items.map(({ label, content }) => (
          <Box key={label} display="flex" flexDirection="column" gap="10px" width="150px">
            <Typography fontWeight={500} color="primary.light">{label}</Typography>
            <Typography variant="h6" fontWeight={700} lineHeight="27px">{content}</Typography>
          </Box>
        ))}
      </Box>
    </StyledContainer>
  );
};

export default MoreInfoSection;
