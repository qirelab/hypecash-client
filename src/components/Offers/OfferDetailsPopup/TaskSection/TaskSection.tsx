import { Box, Typography } from '@mui/material';
import React from 'react';
import { useTranslations } from 'next-intl';
import HypeChip from '@/components/Common/HypeChip/HypeChip';
import { useUtils } from '@/utils/utils';
import Icon from '@/components/Common/Icon/Icon';
import HypeTooltip from '@/components/Common/HypeTooltip/HypeTooltip';
import { StyledContainer, StyledTaskName, Task } from './TaskSection.styles';

const TaskSection: React.FC<Task> = ({
  price, description, status, offerStatus,
}) => {
  const t = useTranslations();
  const { mapStatusToStatusToolTip, isTaskExpired } = useUtils();
  const isExpiredStatus = isTaskExpired(offerStatus, status);
  const { icon, text } = mapStatusToStatusToolTip(isExpiredStatus ? 'expired' : status);

  return (
    <StyledContainer isOpacityBlock={isExpiredStatus}>
      <HypeChip label={`$${price / 1000}`} backgroundcolor="#91FF4D33" textcolor="#91FF4D" width="70px" height="30px" />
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
