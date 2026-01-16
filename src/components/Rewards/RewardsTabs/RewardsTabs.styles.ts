import { Box, BoxProps, styled, Typography } from '@mui/material';
import { StyledTabPanel } from '@/components/Common/HypeTabs/HypeTabs.styles';

export const StyledTabsContainer = styled(Box)<BoxProps>(() => ({
  width: '100%',
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  paddingTop: '35px',
  '@media (width <= 1024px)': {
    paddingTop: '20px',

    '& > .MuiBox-root': {
      padding: '0px 16px',
    },

    '& .MuiTabPanel-root': {
      padding: '20px 0 0 0',
    },
  },
}));

export const StyledWrapper = styled(Box, {
  shouldForwardProp: (prop: string) => !['tabletWidth'].includes(prop),
})<{ tabletWidth?: string } & BoxProps>(({ tabletWidth }) => ({
  maxWidth: '1104px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  flex: 1,
  justifyContent: 'center',
  '@media (width <= 1024px)': {
    maxWidth: tabletWidth ? tabletWidth : '100%',
  },
}));

export const StyledBaclgroundContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  backgroundColor: '#4D54924D',
  height: '100%',
  padding: '20px',
  borderRadius: '20px 20px 0 0',
  '@media (width <= 640px)': {
    padding: '20px 16px',
  },
}));

export const StyledTabPanelWithFlex = styled(StyledTabPanel)(() => ({
  flex: 1,
  padding: '35px 0 0 0',
}));

export const StyledHeaderTabs = styled(Typography)(() => ({
  fontWeight: 900,
  fontSize: '20px',
  color: '#FFF',
}));
