import React from 'react';
import { Box, Typography } from '@mui/material';
import {
  SettingsProps, StyledBackgroundContainer,
  StyledIconContainer, StyledInfoContainer, StyledRow,
} from './SettingsSection.styles';

const SettingsSection: React.FC<SettingsProps> = ({ title, items }) => {
  return (
    <StyledBackgroundContainer>
      <StyledInfoContainer>
        <Typography variant="h6" fontWeight={700}>
          {title}
        </Typography>
        <Box>
          {items.map(({ label, content }, index) => (
            <StyledRow key={index}>
              <Typography color="primary.light" fontWeight={500}>
                {label}
              </Typography>
              <StyledIconContainer>{content}</StyledIconContainer>
            </StyledRow>
          ))}
        </Box>
      </StyledInfoContainer>
    </StyledBackgroundContainer>
  );
};

export default SettingsSection;
