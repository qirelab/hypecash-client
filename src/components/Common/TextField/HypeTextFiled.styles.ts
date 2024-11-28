import { styled, TextField } from '@mui/material';

export interface CustomInputProps {
  placeholder?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconClick?: () => void;
  inputType?: 'password' | 'text';
  errorState?: boolean;
  backgroundcolor?: string;
}

const StyledTextField = styled(TextField)<CustomInputProps>(({ backgroundcolor }) => ({
  '& .MuiOutlinedInput-root': {
    backgroundColor: backgroundcolor,
  },
}));

export default StyledTextField;