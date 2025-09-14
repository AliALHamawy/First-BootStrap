import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import SectionTitle from '../SectionTitle/SectionTitle';
import ProductInfo from '../ProductInfo/ProductInfo';
import ProductImage from '../ProductImage/ProductImage';

const StuffContainer = styled(Box)(({ theme }) => ({
  paddingTop: theme.spacing(5),
  paddingBottom: theme.spacing(5),
  backgroundColor: '#ffffff',
}));

const DescriptionText = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(5),
  maxWidth: '800px',
  margin: '0 auto',
  marginBottom: theme.spacing(5),
  lineHeight: 1.7,
}));

const ContentStack = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  
  [theme.breakpoints.up('lg')]: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(6),
  },
  
  [theme.breakpoints.down('lg')]: {
    flexDirection: 'column',
    gap: theme.spacing(4),
  },
}));

const ContentBox = styled(Box)({
  flex: 1,
  width: '100%',
});

const Stuff: React.FC = () => {
  const productData = {
    title: 'Retina Design',
    descriptions: [
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae voluptatem quaerat, totam laudantium ullam ducimus ratione nulla atque delectus facilis nostrum.',
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae voluptatem quaerat, totam laudantium ullam ducimus ratione nulla atque delectus facilis nostrum excepturi.'
    ],
    buttonText: 'Order Me One',
    imageSrc: '/imegs/laptop.png',
    imageAlt: 'Laptop with retina design'
  };

  const handleOrderClick = () => {
    console.log('Order button clicked');
  };

  return (
    <StuffContainer>
      <Container maxWidth="lg">
        <SectionTitle
          title="Some Stuff About Us"
          subtitle="the great team"
          imageSrc="/imegs/title.png"
        />
        
        <DescriptionText>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit repudiandae rem tempore illum, deleniti alias neque id voluptatibus? Atque odio eum voluptate quas. Debitis quia officiis incidunt?
        </DescriptionText>
        
        <ContentStack>
          <ContentBox>
            <ProductInfo
              title={productData.title}
              descriptions={productData.descriptions}
              buttonText={productData.buttonText}
              onButtonClick={handleOrderClick}
            />
          </ContentBox>
          
          <ContentBox>
            <ProductImage
              src={productData.imageSrc}
              alt={productData.imageAlt}
            />
          </ContentBox>
        </ContentStack>
      </Container>
    </StuffContainer>
  );
};

export default Stuff;