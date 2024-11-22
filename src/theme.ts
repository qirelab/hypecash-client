'use client';
import { createTheme } from "@mui/material/styles";

const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        background: {
            default: '#161a3f'
        },
        success: {
            main: '#91FF4D',
            light: '#5bef00',
            dark: '#5bef00',
            contrastText: '#000000'
        },
        error:{
            main: '#FF8D8D'
        },
        primary: {
            main: '#A7B1F4'
        }
    },
});

export default darkTheme;