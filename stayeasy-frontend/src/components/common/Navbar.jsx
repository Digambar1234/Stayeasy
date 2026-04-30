import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Button, Typography, Box, Avatar, Menu, MenuItem, IconButton, Tooltip, Container } from '@mui/material';
import { clearAuthStorage } from '../../utils/token';
import { useState, useEffect } from 'react';
import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const fullName = localStorage.getItem('fullName');

  const [anchorEl, setAnchorEl] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const open = Boolean(anchorEl);
  
  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    handleClose();
    clearAuthStorage();
    navigate('/auth/login');
  };

  const isActive = (path) => location.pathname.startsWith(path) && path !== '/guest';

  const navButtonSx = (path) => ({
    color: isActive(path) ? 'primary.main' : 'text.secondary',
    fontWeight: isActive(path) ? 700 : 500,
    mx: 1,
    fontSize: '0.95rem',
    position: 'relative',
    '&:hover': {
      backgroundColor: 'transparent',
      color: 'primary.main',
    },
    '&::after': isActive(path) ? {
      content: '""',
      position: 'absolute',
      bottom: 4,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 4,
      height: 4,
      borderRadius: '50%',
      backgroundColor: 'primary.main'
    } : {}
  });

  return (
    <AppBar 
      position="sticky" 
      elevation={0} 
      sx={{ 
        top: 0, 
        zIndex: 1100,
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 1)',
        backdropFilter: 'blur(20px)',
        boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.05)' : 'none',
        borderBottom: scrolled ? 'none' : '1px solid rgba(226, 232, 240, 0.8)',
        transition: 'all 0.3s ease'
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ minHeight: '80px !important', px: { xs: 0, md: 2 }, display: 'flex', justifyContent: 'space-between' }}>
          
          <Box display="flex" alignItems="center" component={Link} to="/guest/home" sx={{ textDecoration: 'none', color: 'primary.main' }}>
            <TravelExploreRoundedIcon sx={{ fontSize: 36, mr: 1, color: 'secondary.main' }} />
            <Typography variant="h5" sx={{ fontFamily: '"Outfit", sans-serif', fontWeight: 800, letterSpacing: '-0.5px' }}>
              StayEasy
            </Typography>
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1, position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
            <Button component={Link} to="/guest/home" sx={navButtonSx('/guest/home')} disableRipple>Home</Button>
            <Button component={Link} to="/guest/search" sx={navButtonSx('/guest/search')} disableRipple>Explore</Button>
            {token && (
              <>
                <Button component={Link} to="/guest/cart" sx={navButtonSx('/guest/cart')} disableRipple>Cart</Button>
                <Button component={Link} to="/guest/bookings" sx={navButtonSx('/guest/bookings')} disableRipple>Bookings</Button>
              </>
            )}
            {role === 'Admin' && (
              <Button component={Link} to="/admin/dashboard" sx={navButtonSx('/admin')} disableRipple>Admin</Button>
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {!token ? (
              <Box display="flex" gap={2}>
                <Button component={Link} to="/auth/login" sx={{ color: 'text.primary', fontWeight: 600 }}>Log in</Button>
                <Button variant="contained" color="primary" component={Link} to="/auth/signup" sx={{ borderRadius: 999, fontWeight: 600 }}>Sign up</Button>
              </Box>
            ) : (
              <Box 
                sx={{ 
                  display: 'flex', alignItems: 'center', 
                  border: '1px solid #e2e8f0', borderRadius: 99, 
                  pl: 2, pr: 0.5, py: 0.5,
                  transition: 'box-shadow 0.2s',
                  '&:hover': { boxShadow: '0 2px 8px rgba(0,0,0,0.08)' } 
                }}
              >
                <Box display={{ xs: 'none', sm: 'block' }} mr={1.5}>
                  <Typography variant="body2" fontWeight={700} lineHeight={1.2}>{fullName || 'Guest'}</Typography>
                </Box>
                <Tooltip title="Account settings">
                  <IconButton onClick={handleClick} size="small" sx={{ p: 0 }}>
                    <Avatar sx={{ width: 36, height: 36, bgcolor: 'secondary.main', fontWeight: 700, fontSize: '1rem' }}>
                      {fullName ? fullName.charAt(0).toUpperCase() : 'U'}
                    </Avatar>
                  </IconButton>
                </Tooltip>
              </Box>
            )}
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              onClick={handleClose}
              PaperProps={{
                elevation: 0,
                sx: {
                  overflow: 'visible',
                  filter: 'drop-shadow(0px 8px 24px rgba(0,0,0,0.12))',
                  mt: 1.5,
                  borderRadius: 4,
                  minWidth: 220,
                  p: 1
                },
              }}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <Box px={2} py={1.5}>
                <Typography variant="body1" fontWeight={700}>{fullName || 'Guest'}</Typography>
                <Typography variant="body2" color="text.secondary">{role === 'Admin' ? 'Administrator' : 'Verified Member'}</Typography>
              </Box>
              <Box sx={{ borderBottom: '1px solid rgba(226, 232, 240, 0.8)', my: 1, mx: 1 }} />
              <MenuItem onClick={handleLogout} sx={{ borderRadius: 2, color: 'error.main', fontWeight: 600, py: 1.5, '&:hover': { bgcolor: 'error.50' } }}>
                Log out
              </MenuItem>
            </Menu>
          </Box>
          
        </Toolbar>
      </Container>
    </AppBar>
  );
}
