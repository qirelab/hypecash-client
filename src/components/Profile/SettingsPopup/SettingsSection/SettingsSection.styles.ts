import { Box } from '@mui/material';
import { styled } from '@mui/system';

export interface SettingsItem {
  label: string;
  content: React.ReactNode;
};

export interface SettingsProps {
  title: string;
  items: SettingsItem[];
}

export const StyledIconContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
}));

export const StyledInfoContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '20px',
  padding: '20px',
  backgroundColor: '#313668',
  borderRadius: '16px',
  flexDirection: 'column',
}));

export const StyledRow = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  padding: '10px 0 10px 0',
  '&:not(:last-child)': {
    borderBottom: `1px solid #3E4479`,
  },
}));

export const StyledBackgroundContainer = styled(Box)(() => ({
  padding: '2px',
  borderRadius: '16px',
  background: 'linear-gradient(180deg, #373c6f, #313668)',
  width: '50%',
}));

