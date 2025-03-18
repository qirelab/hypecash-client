import { styled } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledTabsButton = styled(HypeButton)<{ active: boolean }>(({ active = false }) => ({
  height: '68px',
  padding: '20px 10px',
  fontWeight: 500,
  fontSize: '20px',
  textTransform: 'uppercase',
  lineHeight: '15px',
  background: active ? 'rgba(145, 255, 77, 0.2)' : 'rgba(77, 84, 146, 0.3)',
  color: active ? '#91FF4D' : '#A7B1F4',
  border: `1px solid ${active ? '#91FF4D' : 'transparent'}`,
  '&:hover': {
    color: '#91FF4D',
  },
}));