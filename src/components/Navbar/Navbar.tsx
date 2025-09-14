import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
  Stack,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import MainButton from '../MainButton/MainButton';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  borderBottom: `1px solid ${theme.palette.background.paper}`,
}));

const Logo = styled('img')({
  width: '2em',
  height: 'auto',
});

const NavLink = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  cursor: 'pointer',
  padding: '0.5rem 1rem',
  transition: 'color 0.3s ease',
  
  '&:hover': {
    color: theme.palette.secondary.main,
  },
  
  '&.active': {
    color: theme.palette.secondary.main,
  },
}));

const SearchContainer = styled(Box)(({ theme }) => ({
  color: theme.palette.secondary.main,
  borderLeft: `1px solid ${theme.palette.text.primary}`,
  paddingLeft: '1rem',
  paddingRight: '1rem',
  display: 'flex',
  alignItems: 'center',
}));

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  const navItems = ['Home', 'Services', 'Portfolio', 'About', 'Contact'];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ width: 250, backgroundColor: theme.palette.background.default, height: '100%' }}>
      <List>
        {navItems.map((item, index) => (
          <ListItem key={item} disablePadding>
            <ListItemButton>
              <ListItemText 
                primary={item} 
                sx={{ 
                  color: index === 0 ? theme.palette.secondary.main : theme.palette.text.primary 
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
        <ListItem>
          <MainButton fullWidth>Login</MainButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <StyledAppBar position="sticky">
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Logo src="/imegs/logo.png" alt="Logo" />
          </Box>

          {isMobile ? (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ color: theme.palette.text.primary }}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Stack direction="row" spacing={2} alignItems="center">
              {navItems.map((item, index) => (
                <NavLink key={item} className={index === 0 ? 'active' : ''}>
                  {item}
                </NavLink>
              ))}
              <SearchContainer>
                <SearchIcon />
              </SearchContainer>
              <MainButton>Login</MainButton>
            </Stack>
          )}
        </Toolbar>
      </StyledAppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: 250,
            backgroundColor: theme.palette.background.default,
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;