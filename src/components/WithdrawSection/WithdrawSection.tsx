import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import Icon from '@/components/Common/Icon/Icon';
import WithdrawBlock, { WithdrawBlockProps } from './WithdrawBlock/WithdrawBlock';

export interface WithdrawSectionProps extends WithdrawBlockProps {
  title: string;
  icon: string;
}

const WithdrawSection: React.FC<WithdrawSectionProps> = ({ title, icon, cards, width = '100%', ...props }) => {
  const t = useTranslations('');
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
        <Typography fontWeight={700} fontSize={29}>
          {t(`${title}`)}
        </Typography>
      </Box>
      <WithdrawBlock cards={cards} />
    </Box>
  );
};

export default WithdrawSection;
