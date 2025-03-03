import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import HypeCard from '@/components/Common/HypeCard/HypeCard';
import Icon from '@/components/Common/Icon/Icon';
import { StatisticCardsSection, StyledCardContent, StyledStatisticBox } from './StatisticsBlock.styles';

const StatisticsBlock: React.FC<StatisticCardsSection> = ({
  typographyWidth = '171px',
  cards,
  minHeight = '173px',
  ...props
}) => {
  const t = useTranslations('');
  return (
    <StyledStatisticBox minHeight={minHeight} {...props}>
      {cards.map((card, index) => (
        <HypeCard key={index} width="100%" align="center" height="100%">
          <StyledCardContent>
            <Box>
              {card.icon && <Icon name={card.icon} />}
              <Typography>{
                card.fetch ?
                  card.fetch === 'title' ? card.title : t(`${card.title}`)
                  : t(`${card.title}`)}
              </Typography>
            </Box>
            <Typography maxWidth={typographyWidth}>
              {t(`${card.description}`)}
            </Typography>
            {card.addition &&
              <Typography maxWidth={typographyWidth} lineHeight="30px">
                {t(`${card.addition}`)}
              </Typography>}
            {card.range &&
              <Typography fontSize={20} fontWeight={700} marginTop="-5px" color="#91FF4D !important">
                {t(`${card.range}`)}
              </Typography>}
          </StyledCardContent>
        </HypeCard>
      ))}
    </StyledStatisticBox>
  );
};

export default StatisticsBlock;