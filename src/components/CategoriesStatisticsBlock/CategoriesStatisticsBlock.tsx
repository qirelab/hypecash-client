'use client';
import React from 'react';
import { useDispatch } from 'react-redux';
import { Box, CardActions, CardContent, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import Icon from '@/components/Common/Icon/Icon';
import { ArrowRight } from '@/icons';
import { openModal } from '@/store/slice/modal';
import SignUpPopup from '../SignUpPopup/SignUpPopup';
import HypeButton from '../Common/HypeButton/HypeButton';
import { CategoriesStatisticsBlockProps } from './CategoriesStatisticsBlock.styles';

const CategoriesStatisticsBlock: React.FC<CategoriesStatisticsBlockProps> = ({ cards }) => {
  const t = useTranslations();
  const dispatch = useDispatch();

  return (
    <Box
      display="grid"
      gridTemplateColumns="repeat(3, 1fr)"
      gap="10px"
      maxWidth="1110px"
      width="100%"
    >
      {cards.map(({ icon, title, description, buttonText }, index) => (
        <HypeCard key={index} width="100%" height="100%">
          <CardContent>
            <Box>
              <Icon name={icon} />
              <Typography>{t(title)}</Typography>
            </Box>
            <Typography>{t(description)}</Typography>
          </CardContent>
          <CardActions>
            <HypeButton
              color="success"
              endIcon={<ArrowRight size="20px" fill="#91FF4D" />}
              disableRipple
              onClick={() => dispatch(openModal({
                content: <SignUpPopup />,
                id: 'signup-popup',
                withoutBackButton: true,
                fullScreenOnMobile: true,
              }))}
            >
              {t(buttonText)}
            </HypeButton>
          </CardActions>
        </HypeCard>
      ))}
    </Box>
  );
};

export default CategoriesStatisticsBlock;
