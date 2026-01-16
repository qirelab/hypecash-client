import { styled } from '@mui/material';
import HypeInput from '@/components/Common/HypeTextField/HypeTextField';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledInput = styled(HypeInput)(() => ({
  flex: 1,
  width: '100%',
  overflow: 'hidden',

  '& input': {
    position: 'relative',
    zIndex: 2,
    minWidth: '100%',
    color: 'transparent',
    caretColor: 'white',
    overflow: 'hidden',
  },
}));

export const StyledSubmitButton = styled(HypeButton)(() => ({
  padding: '10px 12px',
  '&:disabled': {
    backgroundColor: '#4E548A',
  },
}));

export const HighlightOverlay = styled('div')(() => ({
  position: 'absolute',
  top: '50%',
  left: 0,
  right: 0,
  transform: 'translateY(-50%)',
  pointerEvents: 'none',
  fontSize: '16px',
  fontFamily: 'inherit',
  letterSpacing: 'inherit',
  lineHeight: 'inherit',
  color: 'white',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  zIndex: 1,
  display: 'flex',
  alignItems: 'center',

  '& .start-mention': {
    marginLeft: 0,
  },
}));

export const HighlightedText = styled('span')(() => ({
  color: '#FF9223',
  margin: '0px 4px',
}));
