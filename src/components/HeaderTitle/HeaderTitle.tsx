import React from 'react';
import { Box } from '@mui/material';
import { HeaderTitleProps, StyledMainTitle, StyledSubTitle } from './HeaderTitle.styles';

const HeaderTitle: React.FC<HeaderTitleProps> = ({ children, subtitle, subtitlePadding, ...props }) => {
  return (
    <Box>
      <StyledMainTitle
        {...props}
      >
        {children}
      </StyledMainTitle>
      {
        subtitle && (
          <StyledSubTitle marginTop={subtitlePadding || '20px'}>
            {subtitle}
          </StyledSubTitle>
        )
      }
    </Box>
  );
};

export default HeaderTitle;