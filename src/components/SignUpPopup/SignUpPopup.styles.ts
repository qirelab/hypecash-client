import { Box, styled } from '@mui/material';

export const StyledImageContainer = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'showpasswordvalidation',
})<{ showpasswordvalidation: boolean }>(({
  showpasswordvalidation,
}) => ({
  backgroundImage: 'url(/images/sign-popup.png)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  width: '50%',
  backgroundColor: '#0E112D',
  borderRadius: ' 0 16px 16px 0',
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  gap: '10px',
  paddingTop: showpasswordvalidation ? '290px' : '205px',
  transition: 'padding-top 0.7s ease',
}));

export const StyledMoneyContainer = styled(Box)(() => ({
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
