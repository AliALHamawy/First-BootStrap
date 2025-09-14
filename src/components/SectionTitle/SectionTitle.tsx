import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

const TitleContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  marginTop: theme.spacing(5),
  marginBottom: theme.spacing(5),
  textAlign: 'center',
  
  '&::after': {
    content: '""',
    position: 'absolute',
    width: '120px',
    height: '1px',
    left: '50%',
    bottom: '-10px',
    backgroundColor: theme.palette.background.paper,
    transform: 'translateX(-50%)',
  },
}));

const TitleImage = styled('img')({
  marginBottom: '1rem',
  width: 'auto',
  height: '40px',
});

interface SectionTitleProps {
  title: string;
  subtitle: string;
  imageSrc?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, imageSrc }) => {
  return (
    <TitleContainer>
      <Stack spacing={2} alignItems="center">
        {imageSrc && <TitleImage src={imageSrc} alt="" />}
        <Typography variant="h3" component="h2" color="text.primary" fontWeight="bold">
          {title}
        </Typography>
        <Typography 
          variant="body1" 
          color="text.secondary" 
          sx={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}
        >
          {subtitle}
        </Typography>
      </Stack>
    </TitleContainer>
  );
};

export default SectionTitle;