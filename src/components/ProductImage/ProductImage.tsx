import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const ImageContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100%',
  
  [theme.breakpoints.down('lg')]: {
    marginBottom: theme.spacing(4),
  },
}));

const ProductImg = styled('img')(({ theme }) => ({
  width: '100%',
  height: 'auto',
  maxWidth: '500px',
  display: 'block',
  
  [theme.breakpoints.down('md')]: {
    maxWidth: '400px',
  },
  
  [theme.breakpoints.down('sm')]: {
    maxWidth: '300px',
  },
}));

interface ProductImageProps {
  src: string;
  alt: string;
}

const ProductImage: React.FC<ProductImageProps> = ({ src, alt }) => {
  return (
    <ImageContainer>
      <ProductImg src={src} alt={alt} />
    </ImageContainer>
  );
};

export default ProductImage;