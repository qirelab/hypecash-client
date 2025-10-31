import { Box, styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledOfferNotification = styled(Box)(() => ({
  position: 'relative',
  display: 'flex',
  gap: '10px',
  padding: '10px',
  backgroundColor: '#4E548A',
  borderRadius: '8px',

  '& > img': {
    borderRadius: '8px',
  },
}));

export const StyledReviewNotification = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  padding: '10px',
  backgroundColor: '#4E548A',
  borderRadius: '8px',
}));

export const StyledReviewButton = styled(HypeButton)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  padding: '10px',
  color: '#91FF4D',
  backgroundColor: '#91FF4D33',
  border: '1px solid #91FF4D',

  '& svg': {
    marginTop: '2px',
  },
}));
