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
import components from './components/index';

const customTheme = (bgImage: string, bgColor: string) =>
  createTheme({
    typography: {
      fontFamily: 'Nunito Sans',
      h1: {
        fontSize: '40px',
        fontWeight: 900,
        lineHeight: '55px',
      },
      h2: {
        fontSize: '40px',
        fontWeight: 900,
        lineHeight: '55px',
      },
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
        main: '#313668',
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
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: bgColor,
            backgroundImage: bgImage,
            backgroundSize: '100vw',
            backgroundRepeat: 'no-repeat',
          },
          a: {
            textDecoration: 'none',
            color: '#91FF4D',
          },
        },
      },
      ...components,
    },
  });

export default customTheme;