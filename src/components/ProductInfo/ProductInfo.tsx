import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import MainButton from '../MainButton/MainButton';

const ProductInfoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  height: '100%',
  
  [theme.breakpoints.down('lg')]: {
    textAlign: 'center',
    marginBottom: theme.spacing(4),
  },
}));

const ProductTitle = styled(Typography)(({ theme }) => ({
  color: 'var(--yallo-color)',
  fontWeight: 'bold',
  textTransform: 'uppercase',
  marginBottom: theme.spacing(3),
}));

const ProductDescription = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  lineHeight: 1.8,
  marginBottom: theme.spacing(2),
  fontSize: '0.95rem',
}));

interface ProductInfoProps {
  title: string;
  descriptions: string[];
  buttonText: string;
  onButtonClick?: () => void;
}

const ProductInfo: React.FC<ProductInfoProps> = ({ 
  title, 
  descriptions, 
  buttonText, 
  onButtonClick 
}) => {
  return (
    <ProductInfoContainer>
      <Stack spacing={3}>
        <ProductTitle variant="h4" component="h4">
          {title}
        </ProductTitle>
        
        <Stack spacing={2}>
          {descriptions.map((description, index) => (
            <ProductDescription key={index}>
              {description}
            </ProductDescription>
          ))}
        </Stack>
        
        <Box sx={{ mt: 3 }}>
          <MainButton onClick={onButtonClick}>
            {buttonText}
          </MainButton>
        </Box>
      </Stack>
    </ProductInfoContainer>
  );
};

export default ProductInfo;