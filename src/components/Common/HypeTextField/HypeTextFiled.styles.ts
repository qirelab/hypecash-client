import { styled, TextField, TextFieldProps } from '@mui/material';

export interface CustomInputProps {
  placeholder?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconClick?: () => void;
  inputType?: 'password' | 'text';
  error?: boolean;
  backgroundcolor?: string;
  helperText?: string;
}

const StyledTextField = styled(TextField)<CustomInputProps & TextFieldProps>(({ 
  backgroundcolor, error, 
}) => ({
  '& .MuiOutlinedInput-root': {
    backgroundColor: backgroundcolor,
  },
  '& path': {
    fill: error ? '#FF8D8D' : '#A7B1F4',
  },
}));

export default StyledTextField;