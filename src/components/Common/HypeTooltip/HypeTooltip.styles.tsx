import { styled, Tooltip, TooltipProps, tooltipClasses } from '@mui/material';

export interface HypeTooltipProps extends TooltipProps {
  variant?: 'dark' | 'light';
}

const tooltipStyles = {
  dark: {
    tooltip: {
      backgroundColor: '#070C16',
      maxWidth: '200px',
      borderRadius: '4px',
    },
    popper: {
      [`&.${tooltipClasses.popper}[data-popper-placement*="left"] .${tooltipClasses.tooltip}`]: {
        marginRight: '1px !important',
        marginTop: '-30px !important',
      },
    },
  },
  light: {
    tooltip: {
      backgroundColor: '#3E4479',
      maxWidth: '211px',
      borderRadius: '8px',
      border: '1px solid #A7B1F4',
      textAlign: 'center',
    },
    popper: {
      [`&.${tooltipClasses.popper}[data-popper-placement*="top"] .${tooltipClasses.tooltip}`]: {
        marginBottom: '1px !important',
      },
    },
  },
};

export const StyledTooltip = styled(({ className, ...props }: HypeTooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ variant }) => ({
  [`& .${tooltipClasses.tooltip}`]: tooltipStyles[variant || 'dark'].tooltip,
  ...tooltipStyles[variant || 'dark'].popper,
}));