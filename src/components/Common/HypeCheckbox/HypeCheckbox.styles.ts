import { CheckboxProps} from '@mui/material';

interface CustomCheckboxProps extends CheckboxProps {
  label?: React.ReactNode;
  labelPlacement?: 'end' | 'start' | 'top' | 'bottom' | undefined;
}

export default CustomCheckboxProps;