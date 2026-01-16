import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { BoxProps, styled, Box, Tab } from '@mui/material';

export interface HypeTabsProps extends BoxProps {
  tabs: { label: string; value: string }[];
  children: React.ReactNode;
}

export const StyledBox = styled(Box)(() => ({
  backgroundColor: '#3E4479',
  padding: '4px',
  borderRadius: '14px',
}));

export const StyledTabList = styled(TabList)(() => ({
  '& .MuiTabs-flexContainer': {
    display: 'flex',
  },
  '& .Mui-selected': {
    backgroundColor: '#91FF4D',
    color: '#070C16 !important',
    borderRadius: '14px',
  },
  '& .MuiTabs-indicator': {
    display: 'none',
  },
}));

export const StyledTabPanel = styled(TabPanel)<{ padding?: string }>(
  ({ padding }) => ({
    padding: padding ? padding : '20px 0 0 0',
  })
);

export const StyledTab = styled(Tab)(() => ({
  padding: '10px 50px',
}));

export const StyledBoxContainer = styled(Box)(() => ({
  background: 'rgba(77, 84, 146, 0.3)',
  display: 'flex',
  justifyContent: 'center',
  color: '#91FF4D',
  borderRadius: '16px',
  padding: '10px 20px',
}));
