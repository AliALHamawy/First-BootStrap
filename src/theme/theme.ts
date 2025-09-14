import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#ff3150', // red-color
      contrastText: '#ffc400', // yellow-color
    },
    secondary: {
      main: '#33d1cc', // green-color
      contrastText: '#ffffff',
    },
    background: {
      default: '#19283f', // dark-color
      paper: '#3f68a4', // alt-dark-color
    },
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255, 255, 255, 0.7)',
    },
  },
  typography: {
    fontFamily: '"Roboto", sans-serif',
  },
  shape: {
    borderRadius: 25, // for rounded-pill effect
  },
});

export default theme;