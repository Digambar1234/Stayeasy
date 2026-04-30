import { Box, Typography, Grid, IconButton, InputBase, Button, Divider, Container } from '@mui/material';
import { Link } from 'react-router-dom';
import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

export default function Footer() {
  const footerLinkSx = {
    color: '#94a3b8',
    textDecoration: 'none',
    mb: 1.5,
    display: 'block',
    fontSize: '0.95rem',
    fontWeight: 500,
    transition: 'color 0.2s',
    '&:hover': {
      color: '#ffffff'
    }
  };

  return (
    <Box sx={{ background: '#0f172a', color: 'white', pt: { xs: 8, md: 10 }, pb: 4, mt: 'auto' }}>
      <Container maxWidth="xl" sx={{ px: { xs: 3, md: 6 } }}>
        <Grid container spacing={6} mb={8}>
          <Grid item xs={12} md={4}>
            <Box display="flex" alignItems="center" mb={3}>
              <TravelExploreRoundedIcon sx={{ fontSize: 32, mr: 1, color: '#3b82f6' }} />
              <Typography variant="h5" sx={{ fontFamily: '"Outfit", sans-serif', fontWeight: 800, letterSpacing: '-0.5px' }}>
                StayEasy
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ color: '#94a3b8', mb: 4, maxWidth: 320, lineHeight: 1.7 }}>
              Discover top hotels, compare rooms, manage bookings, and plan your perfect travel experience from one premium platform.
            </Typography>
            <Box display="flex" gap={1}>
              <IconButton sx={{ color: '#94a3b8', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}><FacebookIcon /></IconButton>
              <IconButton sx={{ color: '#94a3b8', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}><TwitterIcon /></IconButton>
              <IconButton sx={{ color: '#94a3b8', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}><InstagramIcon /></IconButton>
              <IconButton sx={{ color: '#94a3b8', bgcolor: 'rgba(255,255,255,0.05)', '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}><LinkedInIcon /></IconButton>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle1" fontWeight={700} mb={3} color="white">
              Company
            </Typography>
            <Typography component={Link} to="#" sx={footerLinkSx}>About Us</Typography>
            <Typography component={Link} to="#" sx={footerLinkSx}>Careers</Typography>
            <Typography component={Link} to="#" sx={footerLinkSx}>Press</Typography>
            <Typography component={Link} to="#" sx={footerLinkSx}>Blog</Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle1" fontWeight={700} mb={3} color="white">
              Support
            </Typography>
            <Typography component={Link} to="#" sx={footerLinkSx}>Help Center</Typography>
            <Typography component={Link} to="#" sx={footerLinkSx}>Safety Information</Typography>
            <Typography component={Link} to="#" sx={footerLinkSx}>Cancellation Options</Typography>
            <Typography component={Link} to="#" sx={footerLinkSx}>Contact Us</Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" fontWeight={700} mb={3} color="white">
              Newsletter
            </Typography>
            <Typography variant="body2" sx={{ color: '#94a3b8', mb: 3, lineHeight: 1.6 }}>
              Subscribe to get the latest luxury offers and travel inspiration.
            </Typography>
            <Box display="flex" sx={{ background: 'rgba(255,255,255,0.08)', borderRadius: 999, p: 0.75, border: '1px solid rgba(255,255,255,0.1)', transition: 'border 0.3s', '&:focus-within': { borderColor: '#3b82f6' } }}>
              <InputBase
                placeholder="Email address"
                sx={{ color: 'white', ml: 2, flex: 1, fontSize: '0.95rem' }}
              />
              <Button variant="contained" color="secondary" sx={{ borderRadius: 999, px: 3, py: 1.25, boxShadow: 'none' }}>
                Subscribe
              </Button>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 4 }} />

        <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center">
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
            © {new Date().getFullYear()} StayEasy Inc. All rights reserved. Built for evaluation.
          </Typography>
          <Box display="flex" gap={4} mt={{ xs: 3, md: 0 }}>
            <Typography component={Link} to="#" sx={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none', '&:hover': { color: 'white' } }}>Privacy Policy</Typography>
            <Typography component={Link} to="#" sx={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none', '&:hover': { color: 'white' } }}>Terms of Service</Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
