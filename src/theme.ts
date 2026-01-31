import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0F3D3E'
    },
    secondary: {
      main: '#F26B38'
    },
    background: {
      default: '#F6F2EF',
      paper: '#FFFFFF'
    },
    text: {
      primary: '#1F1B16',
      secondary: '#5B5B5B'
    }
  },
  typography: {
    fontFamily: ['"Poppins"', '"Inter"', 'system-ui', 'sans-serif'].join(',')
  },
  shape: {
    borderRadius: 10
  }
});
