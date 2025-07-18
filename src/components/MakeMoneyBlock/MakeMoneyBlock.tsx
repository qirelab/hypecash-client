'use client';

import { Box, CardActions, CardContent, Grid2, Typography, useMediaQuery } from '@mui/material';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import { LimitedTypography } from '@/components/Common/HypeCard/HypeCard.styles';
import Icon from '@/components/Common/Icon/Icon';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { MakeMoneyBlockProps, StyledGridMakeMoney } from './MakeMoneyBlock.styles';

const MakeMoneyBlock: React.FC<MakeMoneyBlockProps> = ({ cards, maxWidth = '1105px', ...props }) => {
  const t = useTranslations('ui');
  return (
    <Grid2 {...props} container spacing="10px" rowSpacing="10px" width="100%" maxWidth={maxWidth}>
      {cards.slice(0, 5).map(({ id, image, title, description }) => {
        const [isExpanded, setIsExpanded] = useState(false);
        const isMobile = useMediaQuery('(max-width: 540px)');
        const isTablet = useMediaQuery('(max-width: 1024px)');
        return (
          <StyledGridMakeMoney key={id} size={isMobile ? 12 : isTablet ? id > 4 ? 12 : 6 : id > 3 ? 6 : 4}>
            <HypeCard width="100%" align="center" height="100%">
              <CardContent>
                <Box>
                  <Icon name={image} />
                  <Typography>{title}</Typography>
                </Box>
                <LimitedTypography
                  maxheight="170px"
                  isExpanded={isExpanded}
                >
                  {description}
                </LimitedTypography>
              </CardContent>
              <CardActions>
                <HypeButton
                  color="success"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  disableRipple
                >
                  {isExpanded ? t('vision_button_off') : t('vision_button_on')}
                </HypeButton>
              </CardActions>
            </HypeCard>
          </StyledGridMakeMoney>
        );
      })}
    </Grid2>
  );
};

export default MakeMoneyBlock;