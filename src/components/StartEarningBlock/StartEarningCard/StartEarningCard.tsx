import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { StartEarningCardProps, StyledCardContainer, StyledCardMedia } from './StartEarningCard.styles';

const StartEarningCard: React.FC<StartEarningCardProps> = ({
  id, title, description, imageSrc,
}) => {
  const t = useTranslations();
  return (
    <StyledCardContainer>
      <StyledCardMedia imageSrc={imageSrc} />
      <Box display="flex" flexDirection="column" gap="8px">
        <Typography variant="h6" fontWeight={700} lineHeight="27px">
          <Typography component="span" variant="inherit" color="success">
            {id}.
          </Typography>{' '}
          {t(title)}
        </Typography>
        <Typography variant="subtitle1" fontWeight={500} color="primary.light" lineHeight="22px">
          {t(description)}
        </Typography>
      </Box>
    </StyledCardContainer>
  );
};

export default StartEarningCard;