import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import MainButton from '../MainButton/MainButton';

const LandingContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  minHeight: 'calc(100vh - 72px)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  textAlign: 'center',
  color: theme.palette.text.primary,
}));

const SubtitleText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(4),
}));

const Landing: React.FC = () => {
  return (
    <LandingContainer>
      <Stack spacing={3} alignItems="center">
        <Typography variant="h2" component="h1" fontWeight="bold">
          Taste The Creativity
        </Typography>
        <SubtitleText variant="h6">
          We make awesome graphic and web design.
        </SubtitleText>
        <MainButton size="large">
          Get Started
        </MainButton>
      </Stack>
    </LandingContainer>
  );
};

export default Landing;