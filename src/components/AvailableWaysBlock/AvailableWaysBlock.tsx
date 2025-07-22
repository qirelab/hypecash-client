import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Plus } from '@/icons';
import { AvailableWaysBlockProps, StyledManyMoreBox, StyledManyMoreContainer } from './AvailableWaysBlock.styles';

const AvailableWaysBlock: React.FC<AvailableWaysBlockProps> = ({ showMore = false, children, ...props }) => {
  const t = useTranslations('');
  return (
    <StyledManyMoreContainer {...props}>
      {children}
      {showMore && (
        <StyledManyMoreBox>
          <Plus fill="#FFF" />
          <Typography
            fontWeight={700}
            fontSize={29}
            whiteSpace="nowrap">
            {t('many_more')}
          </Typography>
        </StyledManyMoreBox>
      )}
    </StyledManyMoreContainer>
  );
};

export default AvailableWaysBlock;
