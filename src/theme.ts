'use client';
import { createTheme } from '@mui/material/styles';
import '@fontsource/nunito-sans/200.css';
import '@fontsource/nunito-sans/300.css';
import '@fontsource/nunito-sans/400.css';
import '@fontsource/nunito-sans/500.css';
import '@fontsource/nunito-sans/600.css';
import '@fontsource/nunito-sans/700.css';
import '@fontsource/nunito-sans/800.css';
import '@fontsource/nunito-sans/900.css';

const darkTheme = createTheme({
  typography: {
    fontFamily: 'Nunito Sans',
  },
  palette: {
    mode: 'dark',
    background: {
      default: '#161a3f',
    },
    common: {
      black: '#070C16',
      white: '#FFFFFF',
    },
    success: {
      main: '#91FF4D',
      light: '#5bef00',
      dark: '#5bef00',
      contrastText: '#070C16',
    },
    error: {
      main: '#FF8D8D',
      contrastText: '#070C16',
    },
    primary: {
      light: '#A7B1F4',
      main: '#4D5492',
      dark: '#3E4479',
    },
    secondary: {
      light: '#4E548A',
      main: '#252A55',
      dark: '#1C2147',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#A7B1F4',
    },
    action: {
      disabledBackground: 'var(--variant-containedBg)',
      disabled: 'var(--variant-containedColor)',
    },
  },
  components: {
    MuiModal: {
      styleOverrides: {
        root: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          padding: '10px 40px',
          'svg': {
            width: '20px',
            height: '20px',
            'path': {
              fill: '#A7B1F4',
            },
          },
          '& .MuiTypography-root': {
            fontSize: '14px',
            fontWeight: 700,
            textTransform: 'uppercase',
            color: '#A7B1F4',
          },
          '& .MuiListItemIcon-root': {
            minWidth: 'auto',
            marginRight: '10px',
            'svg': {
              width: '20px',
              height: '20px',
              'path': {
                fill: '#A7B1F4',
              },
            },
          },
          '&[color="success"]': {
            '& .MuiTypography-root': {
              color: '#FFFFFF',
            },
            '& .MuiListItemIcon-root svg path': {
              fill: '#91FF4D',
            },
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          minWidth: 'auto',
          fontWeight: '900',
          fontSize: '16px',
          padding: 0,
          width: 'auto',
          height: 'auto',
          borderRadius: '8px',
          textTransform: 'none',
          gap: '8px',
          lineHeight: '22px',
          '&.Mui-disabled': {
            opacity: 0.5,
          },
          '& .MuiButton-icon': {
            margin: 0,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          backgroundColor: '#3E4479',
          width: '460px',
          height: '48px',
          padding: '10px 12px',
          '& .MuiInputAdornment-root': {
            margin: 0,
            paddingLeft: '10px',
            position: 'relative',
          },
          '& .MuiInputAdornment-root p:hover': {
            color: '#5bef00',
          },
          '& > .MuiBox-root': {
            display: 'flex',
            alignItems: 'center',
            '& span': {
              width: '1px',
              height: '12px',
              margin: '0 12px',
              backgroundColor: 'rgb(167, 177, 244, 0.2)',
            },
          },
          '& .MuiOutlinedInput-notchedOutline': {
            border: '1px solid transparent',
            transition: 'border-color 0.1s ease',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#A7B1F4',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '2px solid #A7B1F4',
          },
          '&.Mui-error .MuiOutlinedInput-notchedOutline': {
            border: '1px solid #FF8D8D',
          },
          '&.Mui-focused.Mui-error .MuiOutlinedInput-notchedOutline': {
            border: '2px solid #FF8D8D',
          },
          '& input::placeholder': {
            color: '#A7B1F4',
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          '& svg': {
            width: '20px',
            height: '20px',
          },
          '&.Mui-checked': {
            '& rect': {
              fill: '#91FF4D',
            },
          },
          '&.MuiCheckbox-colorError': {
            '&:not(.Mui-checked)': {
              '& rect': {
                stroke: '#FF8D8D',
              },
            },
            '&.Mui-checked': {
              '& rect': {
                fill: '#FF8D8D',
              },
            },
          },
          '&.MuiCheckbox-colorSuccess': {
            '&.Mui-checked': {
              '& rect': {
                fill: '#91FF4D',
              },
            },
          },
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: {
          width: '20px',
          height: '20px',
          padding: 0,
        },
      },
    },
  },
});

export default darkTheme;