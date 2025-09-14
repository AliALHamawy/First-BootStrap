import React from 'react';
import { Box, Container, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import SectionTitle from '../SectionTitle/SectionTitle';
import FeatureCard from '../FeatureCard/FeatureCard';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import TvOutlinedIcon from '@mui/icons-material/TvOutlined';
import ElectricalServicesOutlinedIcon from '@mui/icons-material/ElectricalServicesOutlined';

const FeaturesContainer = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  paddingTop: theme.spacing(5),
  paddingBottom: theme.spacing(5),
  backgroundColor: '#ffffff',
}));

const CenteredGrid = styled(Grid)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'stretch',
  
  [theme.breakpoints.up('md')]: {
    '& .MuiGrid-item': {
      display: 'flex',
      justifyContent: 'center',
    },
  },
}));

const Features: React.FC = () => {
  const featuresData = [
    {
      number: '1',
      icon: <ModeEditOutlineOutlinedIcon sx={{ fontSize: '4rem' }} />,
      title: 'Graphic Design',
      description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ut quas, maxime impedit ab soluta eligendi.',
    },
    {
      number: '2',
      icon: <TvOutlinedIcon sx={{ fontSize: '4rem' }} />,
      title: 'Web Design',
      description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ut quas, maxime impedit ab soluta eligendi.',
    },
    {
      number: '3',
      icon: <ElectricalServicesOutlinedIcon sx={{ fontSize: '4rem' }} />,
      title: 'Technical Services',
      description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ut quas, maxime impedit ab soluta eligendi.',
    },
  ];

  return (
    <FeaturesContainer>
      <Container maxWidth="lg">
        <SectionTitle
          title="We Are Good At"
          subtitle="some of these stuff under"
          imageSrc="/imegs/title.png"
        />
        
        <CenteredGrid container spacing={4} justifyContent="center">
          {featuresData.map((feature, index) => (
            <Grid 
              item 
              xs={12} 
              md={6} 
              lg={4} 
              key={index}
              sx={{ 
                display: 'flex',
                justifyContent: 'center',
                maxWidth: { md: '50%', lg: '33.333%' }
              }}
            >
              <Box sx={{ width: '100%', maxWidth: '350px' }}>
                <FeatureCard
                  number={feature.number}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              </Box>
            </Grid>
          ))}
        </CenteredGrid>
      </Container>
    </FeaturesContainer>
  );
};

export default Features;