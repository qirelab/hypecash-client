import React from 'react';
import { Box } from '@mui/material';
import { HeaderTitleProps, StyledMainTitle, StyledSubTitle } from './HeaderTitle.styles';

const HeaderTitle: React.FC<HeaderTitleProps> = ({
  children, subtitle, subtitlePadding, subtitleMaxWidth, ...props
}) => {
  return (
    <Box>
      <StyledMainTitle
        {...props}
      >
        {children}
      </StyledMainTitle>
      {
        subtitle && (
          <StyledSubTitle marginTop={subtitlePadding || '20px'} maxWidth={subtitleMaxWidth || '100%'}>
            {subtitle}
          </StyledSubTitle>
        )
      }
    </Box>
  );
};

export default HeaderTitle;