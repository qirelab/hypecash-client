import React from 'react';
import {Box} from '@mui/material';
import { HeaderTitleProps, StyledMainTitle, StyledSubTitle } from './HeaderTitle.styles';

const HeaderTitle: React.FC<HeaderTitleProps> = ({ children, subtitle, ...props }) => {
  return (
    <Box>
      <StyledMainTitle
        {...props}
      >
        {children}
      </StyledMainTitle>
      {
        subtitle && (
          <StyledSubTitle marginTop="20px">
            {subtitle}
          </StyledSubTitle>
        )
      }
    </Box >
  );
};

export default HeaderTitle;