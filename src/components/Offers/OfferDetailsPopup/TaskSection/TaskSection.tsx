import { Box, Typography } from '@mui/material';
import React from 'react';
import axios from 'axios';
import { useTranslations } from 'next-intl';
import { useUtils } from '@/utils/utils';
import HypeTooltip from '@/components/Common/HypeTooltip/HypeTooltip';
import Icon from '@/components/Common/Icon/Icon';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { useSession } from '@/hooks/use-session';
import { StyledContainer, StyledHypeChip, StyledTaskName, Task } from './TaskSection.styles';


const TaskSection: React.FC<Task> = ({
  taskId, gameId, //must deleted, only for test
  price, description, status, offerStatus,
  isOfferDetailsPopup = false,
}) => {
  const t = useTranslations();
  const { mapStatusToStatusToolTip, isTaskExpired } = useUtils();
  const isExpiredStatus = isTaskExpired(offerStatus, status);
  const { icon, text } = mapStatusToStatusToolTip(isExpiredStatus ? 'expired' : status);
  //must deleted, only for test
  const { user } = useSession();
  const handleStatusChange = async (newStatus: string) => {
    if (!user) return;
    try {
      await axios.get(`${process.env.NEXT_PUBLIC_SERVER}/offers/callback`, {
        params: {
          uid: user.uid,
          offerState: newStatus,
          offerId: gameId,
          taskId,
          reward: price,
          usd: price / 1000,
          tranId: `${Date.now()}-${Math.random()}`,
        },
      });
      console.log(`✅ Task ${taskId} updated to ${newStatus}`);
    } catch (err) {
      console.error(`❌ Failed to update task ${taskId}`, err);
    }
  };

  const handleNotikCallback = async () => {
    if (!user) return;
    try {
      await axios.get(`${process.env.NEXT_PUBLIC_SERVER}/offers/notik`, {
        params: {
          user_id: user.uid,
          offer_id: gameId,
          event_id: taskId,
          amount: price,
          payout: price / 1000,
          txn_id: `${Date.now()}-${Math.random()}`,
          pub_id: process.env.NEXT_PUBLIC_NOTIK_PUB_ID,
          app_id: process.env.NEXT_PUBLIC_NOTIK_APP_ID,
        },
      });
      console.log(`✅ Notik callback sent for task ${taskId}`);
    } catch (err) {
      console.error(`❌ Failed to send Notik callback for task ${taskId}`, err);
    }
  };

  return (
    <StyledContainer isOpacityBlock={isExpiredStatus}>
      <StyledHypeChip label={`$${price / 1000}`} isOfferDetailsPopup={isOfferDetailsPopup} />
      <Box display="flex" width="100%" alignItems="center" justifyContent="space-between">
        <StyledTaskName color="primary.light" isStrikethrough={isExpiredStatus}>{description}</StyledTaskName>
        {/* Box must deleted, only for test  */}
        {(gameId && process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true') &&
          <Box display="flex" justifyContent="right" gap="10px" flex={1} paddingRight="10px">
            <HypeButton variant="contained" color="warning" onClick={() => handleStatusChange('pending')}>
              p
            </HypeButton>
            <HypeButton variant="contained" color="success" onClick={() => handleStatusChange('completed')}>
              c
            </HypeButton>
            <HypeButton variant="contained" color="info" onClick={() => handleStatusChange('reconciled')}>
              r
            </HypeButton>
            <HypeButton variant="contained" color="secondary" onClick={handleNotikCallback}>
              N
            </HypeButton>
          </Box>
        }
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
