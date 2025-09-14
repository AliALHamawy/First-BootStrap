import React from 'react';
import { Button, ButtonProps } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledMainButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  border: 'none',
  padding: '0.5rem 1rem',
  borderRadius: theme.shape.borderRadius,
  transition: 'all 0.3s ease',
  fontWeight: 500,
  textTransform: 'none',
  
  '&:hover': {
    backgroundColor: theme.palette.primary.contrastText,
    color: theme.palette.primary.main,
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 12px rgba(255, 49, 80, 0.3)',
  },
  
  '&:active': {
    transform: 'translateY(0)',
  },
}));

interface MainButtonProps extends Omit<ButtonProps, 'variant' | 'color'> {
  children: React.ReactNode;
}

const MainButton: React.FC<MainButtonProps> = ({ children, ...props }) => {
  return (
    <StyledMainButton {...props}>
      {children}
    </StyledMainButton>
  );
};

export default MainButton;