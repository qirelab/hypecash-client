import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { BoxProps, styled } from '@mui/material';

export interface HypeTabsProps extends BoxProps {
  tabs: { label: string; value: string }[];
  children: React.ReactNode;
  value?: string;
  onTabChange?: (value: string) => void;
}

export const StyledTabList = styled(TabList)(() => ({
  '& .MuiTabs-flexContainer': {
    display: 'flex',
    gap: '10px',
    overflow: 'auto',
  },
  '& .Mui-selected': {
    backgroundColor: '#91FF4D',
    color: '#070C16 !important',
  },
  '& .MuiTabs-indicator': {
    display: 'none',
  },
}));

export const StyledTabPanel = styled(TabPanel)<{ padding?: string }>(({
  padding,
}) => ({
  padding: padding ? padding : '40px 0 0 0',
}));
