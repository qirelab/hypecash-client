import React from 'react';
import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import Icon from '@/components/Common/Icon/Icon';
import { WithdrawBlockProps } from './WithdrawBlock/WithdrawBlock';
import { StyledTitle, StyledWithdrawBlock } from './WithdrawSection.styles';

export interface WithdrawSectionProps extends WithdrawBlockProps {
  title: string;
  icon: string;
}

const WithdrawSection: React.FC<WithdrawSectionProps> = ({ title, icon, cards, width = '100%', ...props }) => {
  const t = useTranslations('');

  if (cards.length === 0) {
    return null;
  };

  return (
    <Box
      {...props}
      component="section"
      display="flex"
      justifyContent="center"
      alignItems="center"
      flexDirection="column"
      width={width}
    >
      <Box display="flex" justifyContent="start" alignItems="center" gap="10px" width="100%">
        <Icon size="32px" fill="#91FF4D" name={icon} />
        <StyledTitle>
          {t(`${title}`)}
        </StyledTitle>
      </Box>
      <StyledWithdrawBlock cards={cards} />
    </Box>
  );
};

export default WithdrawSection;
