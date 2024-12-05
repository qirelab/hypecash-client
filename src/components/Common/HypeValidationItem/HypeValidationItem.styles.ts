import { ListItem, styled } from '@mui/material';

export interface ValidationItemProps {
  state: 'error' | 'success' | 'info';
  rule: string;
}

export const StyledListItem = styled(ListItem)(() => ({
  display: 'flex',
  alignItems: 'center',
  padding: 0,
  '& .MuiListItemIcon-root': {
      minWidth: 'auto',
      marginRight: '9px',
  },
  '& .MuiTypography-root': {
      fontSize: '14px',
      fontWeight: 500,
  },
}));