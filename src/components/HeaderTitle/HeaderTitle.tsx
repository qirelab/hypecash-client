import React from 'react';
import { Box } from '@mui/material';
import { HeaderTitleProps, StyledMainTitle, StyledSubTitle } from './HeaderTitle.styles';

const HeaderTitle: React.FC<HeaderTitleProps> = ({ maxWidth = '100%', children, subtitle, subtitlePadding, ...props }) => {
  return (
    <Box className="header-title">
      <StyledMainTitle maxWidth={maxWidth}
        {...props}
      >
        {children}
      </StyledMainTitle>
      {
        subtitle && (
          <StyledSubTitle maxWidth={maxWidth} marginTop={subtitlePadding || '20px'}
            dangerouslySetInnerHTML={{ __html: subtitle }} />
        )
      }
    </Box>
  );
};

export default HeaderTitle;