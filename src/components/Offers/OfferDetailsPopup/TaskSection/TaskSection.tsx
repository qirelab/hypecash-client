import { Box, Typography } from '@mui/material';
import React from 'react';
import { useTranslations } from 'next-intl';
import { useUtils } from '@/utils/utils';
import HypeTooltip from '@/components/Common/HypeTooltip/HypeTooltip';
import Icon from '@/components/Common/Icon/Icon';
import { StyledContainer, StyledHypeChip, StyledTaskName, Task } from './TaskSection.styles';


const TaskSection: React.FC<Task> = ({
  price, description, status, offerStatus,
  isOfferDetailsPopup = false,
}) => {
  const t = useTranslations();
  const { mapStatusToStatusToolTip, isTaskExpired } = useUtils();
  const isExpiredStatus = isTaskExpired(offerStatus, status);
  const { icon, text } = mapStatusToStatusToolTip(isExpiredStatus ? 'expired' : status);

  return (
    <StyledContainer isOpacityBlock={isExpiredStatus}>
      <StyledHypeChip label={`$${price / 1000}`} isOfferDetailsPopup={isOfferDetailsPopup} />
      <Box display="flex" width="100%" alignItems="center" justifyContent="space-between">
        <StyledTaskName color="primary.light" isStrikethrough={isExpiredStatus}>{description}</StyledTaskName>
        {
          text && (
            icon ? (
              <HypeTooltip variant="dark" placement="left-start" title={t(text)}>
                <Icon size="20px" name={icon} />
              </HypeTooltip>
            ) : (
              <Typography fontWeight={500} color="primary.light">{t(text)}</Typography>
            )
          )
        }
      </Box>
    </StyledContainer>
  );
};

export default TaskSection;
