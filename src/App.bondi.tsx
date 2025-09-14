import React from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import theme from './theme/theme';
import Navbar from './components/Navbar/Navbar';
import Landing from './components/Landing/Landing';
import Features from './components/Features/Features';
import OurWork from './components/OurWork/OurWork';
import Stuff from './components/Stuff/Stuff';
import MainButton from './components/MainButton/MainButton';
import { Stack, Box, Typography } from '@mui/material';

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

const App: React.FC = () => {
  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box>
          <Navbar />
          <Landing />
          <Features />
          <OurWork />
          <Stuff />
          
          {/* Demo section for button variations */}
          <Box sx={{ p: 4, backgroundColor: 'background.paper' }}>
            <Typography variant="h4" gutterBottom color="text.primary" textAlign="center">
              Main Button Variations
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" gap={2}>
              <MainButton>Default Button</MainButton>
              <MainButton size="small">Small Button</MainButton>
              <MainButton size="large">Large Button</MainButton>
              <MainButton disabled>Disabled Button</MainButton>
            </Stack>
          </Box>
        </Box>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default App;