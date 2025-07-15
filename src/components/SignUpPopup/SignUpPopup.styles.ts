import { Box, styled } from '@mui/material';
import HeaderTitle from '../HeaderTitle/HeaderTitle';

export const StyledExpansionForBgContainer = styled(Box)(() => ({
  background: 'url(/images/bg-mountains.png) no-repeat bottom / 100% auto',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '56px',
    width: '395px',
    height: '150px',
    background: 'url("/images/coins-and-star.png") no-repeat center / contain',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    width: '100%',
    height: '205px',
    bottom: 0,
    background: 'url("/images/brands-icons.png") no-repeat bottom / 100% auto',
  },
}));

export const StyledAfterForMoneyContainer = styled(Box)(() => ({
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    width: '100%',
    height: '100px',
    bottom: '-130%',
    background: 'url(\'/images/bg-arrows.svg\') no-repeat center / contain',
  },
}));

export const StyledImageContainer = styled(StyledExpansionForBgContainer, {
  shouldForwardProp: (prop) => prop !== 'showpasswordvalidation',
})<{ showpasswordvalidation: boolean }>(({
  showpasswordvalidation,
}) => ({
  width: '50%',
  backgroundColor: '#0E112D',
  borderRadius: ' 0 16px 16px 0',
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  gap: '10px',
  paddingTop: showpasswordvalidation ? '290px' : '205px',
  transition: 'padding-top 0.7s ease',
  '@media (width <= 1024px)': {
    display: 'none',
  },
}));

export const StyledMoneyContainer = styled(StyledAfterForMoneyContainer)(() => ({
  width: '290px',
  height: '95px',
  padding: '10px 20px',
  backgroundColor: '#91FF4D',
  borderRadius: '16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

export const StyledContainerCheckBoxSignUpPopup = styled(Box)(() => ({
  '& label': {
    marginLeft: 0,
  },
}));

export const StyledMainContainer = styled(Box)(() => ({
  '@media (width <= 1024px)': {
    width: '565px',
  },
}));

export const StyledMainTitle = styled(HeaderTitle)(() => ({
  '@media (width <= 1024px)': {
    fontSize: '20px',
  },
}));

export const StyledLeftContainer = styled(Box)(() => ({
  '@media (width <= 1024px)': {
    width: '100%',
  },
}));
