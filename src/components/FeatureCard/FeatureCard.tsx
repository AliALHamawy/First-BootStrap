import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

const FeatureContainer = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  padding: theme.spacing(2),
}));

const IconHolder = styled(Box)(({ theme }) => ({
  position: 'relative',
  height: '200px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: theme.spacing(2),
}));

const NumberIcon = styled(Typography)(({ theme }) => ({
  position: 'absolute',
  fontSize: '12rem',
  color: '#eff7fa', // section-color from CSS
  fontWeight: 'bold',
  zIndex: 1,
  lineHeight: 1,
}));

const MainIcon = styled(Box)(({ theme }) => ({
  position: 'absolute',
  color: theme.palette.secondary.main, // green-color
  zIndex: 2,
  fontSize: '4rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const FeatureTitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.contrastText, // yellow-color
  marginBottom: theme.spacing(3),
  marginTop: theme.spacing(3),
  textTransform: 'uppercase',
  fontWeight: 'bold',
}));

const FeatureDescription = styled(Typography)(({ theme }) => ({
  color: 'rgba(0, 0, 0, 0.5)',
  lineHeight: 1.8,
}));

interface FeatureCardProps {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ number, icon, title, description }) => {
  return (
    <FeatureContainer>
      <IconHolder>
        <NumberIcon variant="h1" component="div">
          {number}
        </NumberIcon>
        <MainIcon>
          {icon}
        </MainIcon>
      </IconHolder>
      <Stack spacing={2}>
        <FeatureTitle variant="h5" component="h4">
          {title}
        </FeatureTitle>
        <FeatureDescription variant="body1">
          {description}
        </FeatureDescription>
      </Stack>
    </FeatureContainer>
  );
};

export default FeatureCard;