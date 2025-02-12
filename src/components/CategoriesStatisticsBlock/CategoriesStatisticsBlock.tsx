import React from 'react';
import { Box, CardActions, CardContent, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import Icon from '@/components/Common/Icon/Icon';
import { ArrowRight } from '@/icons';
import HypeButton from '../Common/HypeButton/HypeButton';
import { CategoriesStatisticsBlockProps } from './CategoriesStatisticsBlock.styles';


const CategoriesStatisticsBlock: React.FC<CategoriesStatisticsBlockProps> = ({ cards }) => {
  const t = useTranslations();
  return (
    <Box display="flex" flexWrap="wrap" gap="10px" justifyContent="center" maxWidth="1110px">
      {cards.map(({ icon, title, description, buttonText }, index) => (
        <HypeCard width="360px" height="175px" key={index}>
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