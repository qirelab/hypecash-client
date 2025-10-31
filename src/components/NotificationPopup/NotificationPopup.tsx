import { Box, Typography } from '@mui/material';
import Image from 'next/image';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { ArrowRightSecond } from '@/icons';
import { StyledOfferNotification, StyledReviewNotification, StyledReviewButton } from './NotificationPopup.styles';

const OfferNotificationEl = () => {
  // TODO: remove `htmlContent` when BE will be implemented
  const htmlContent = `
      <div>Offer earnings</div>
      <div>29/11/204</div>
      <div>You have been credited for
      an offer worth $0.16 on CPX
      Reasearch</div>
    `;
  return (
    <StyledOfferNotification>
      <Image src="/images/bg-card-rating.png" alt="logo" width={113} height={113} unoptimized />
      <Box>
        <Box dangerouslySetInnerHTML={{ __html: htmlContent }} />
      </Box>
    </StyledOfferNotification>
  );
};

const ReviewNotificationEl = () => {
  // TODO: remove `htmlContent` when BE will be implemented
  const htmlContent = `
      <div>Offer earnings</div>
      <div>29/11/204</div>
      <div>You have been credited for
      an offer worth $0.16 on CPX
      Reasearch</div>
    `;

  return (
    <StyledReviewNotification>
      <Box>
        <Box dangerouslySetInnerHTML={{ __html: htmlContent }} />
      </Box>
      <Box marginTop="10px">
        <StyledReviewButton
          variant="outlined"
          onClick={() => { }}
          endIcon={<ArrowRightSecond size="20px" fill="#91FF4D" />}
        >
          Leave a review
        </StyledReviewButton>
      </Box>
    </StyledReviewNotification>
  );
};

const mapNotifications = (n: {
  type: 'offer' | 'review',
  data: unknown,
  read: boolean,
}, idx: number) => {
  switch (n.type) {
    case 'offer':
      return <OfferNotificationEl key={idx} {...n} />;
    case 'review':
      return <ReviewNotificationEl key={idx} {...n} />;
    default:
      return null;
  }
};

interface Props {
  notifications: {
    type: 'offer' | 'review',
    data: unknown,
    read: boolean,
  }[],
  onMarkAllRead: () => void;
}

const NotificationPopup: React.FC<Props> = ({ notifications, onMarkAllRead }) => {
  return (
    <Box maxWidth="536px" p="16px">
      <Box mt="36px">
        <Typography fontWeight={700} fontSize="20px">Notification</Typography>
      </Box>
      <Box marginTop="10px">
        <HypeButton onClick={onMarkAllRead}>Mark all as read</HypeButton>
      </Box>
      <Box display="flex" flexDirection="column" gap="20px" marginTop="20px">
        {notifications.map(mapNotifications)}
      </Box>
    </Box>
  );
};

export default NotificationPopup;
