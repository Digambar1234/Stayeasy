import { useEffect, useState } from 'react';
import { Box, Button, Card, Grid, Typography, Alert, Container, TextField, InputAdornment, Divider, useTheme } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { getFeaturedHotels, getDestinations } from '../../services/hotelService';
import HotelCard from '../../components/hotel/HotelCard';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';

export default function HomePage() {
  const navigate = useNavigate();
  const theme = useTheme();
  
  const [featuredHotels, setFeaturedHotels] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [error, setError] = useState('');
  const [searchLocation, setSearchLocation] = useState('');

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    try {
      const [featuredHotelsData, destinationsData] = await Promise.all([
        getFeaturedHotels(),
        getDestinations()
      ]);

      setFeaturedHotels(featuredHotelsData || []);
      setDestinations(destinationsData || []);
    } catch {
      setError('Unable to load home page data.');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/guest/search${searchLocation ? `?location=${searchLocation}` : ''}`);
  };

  const valueProps = [
    { icon: <StarRoundedIcon sx={{ fontSize: 40, color: 'secondary.main' }} />, title: 'Premium Stays', desc: 'Handpicked hotels that meet our strict luxury and quality standards.' },
    { icon: <SecurityRoundedIcon sx={{ fontSize: 40, color: 'secondary.main' }} />, title: 'Secure Booking', desc: 'Your payments and personal data are protected by bank-level encryption.' },
    { icon: <VerifiedUserRoundedIcon sx={{ fontSize: 40, color: 'secondary.main' }} />, title: 'Best Prices', desc: 'We guarantee the lowest luxury prices on our verified featured properties.' },
    { icon: <SupportAgentRoundedIcon sx={{ fontSize: 40, color: 'secondary.main' }} />, title: '24/7 Concierge', desc: 'Our global support team is available anytime to assist your travel.' },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          height: { xs: '85vh', md: '80vh' },
          minHeight: 650,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          overflow: 'hidden',
          pt: { xs: 6, md: 0 },
          borderRadius: { xs: 0, lg: '0 0 40px 40px' },
          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)'
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: 'url(https://images.unsplash.com/photo-1542314831-c6a4d140e628?auto=format&fit=crop&q=80&w=2400)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.85) 0%, rgba(15, 23, 42, 0.4) 100%)',
            }
          }}
        />
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, textAlign: 'center', px: { xs: 3, md: 6 } }}>
          <Typography variant="h1" sx={{ color: '#fff', fontSize: { xs: '3rem', md: '5.5rem' }, lineHeight: 1.05, mb: 3 }}>
            Find your <Box component="span" sx={{ color: 'secondary.light', fontStyle: 'italic' }}>perfect</Box> stay.
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 400, opacity: 0.9, mb: 6, maxWidth: 650, mx: 'auto', lineHeight: 1.6, fontSize: { xs: '1.1rem', md: '1.25rem' } }}>
            Discover top-rated luxury hotels, compare exclusive deals, and book your dream getaway seamlessly with StayEasy.
          </Typography>

          {/* Premium Search Bar */}
          <Card 
            component="form" 
            onSubmit={handleSearch}
            sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: 'center', 
              width: '100%', 
              maxWidth: 960, 
              mx: 'auto', 
              borderRadius: { xs: 6, md: 999 },
              p: 1.5,
              pl: { md: 4 },
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
              transition: 'transform 0.3s',
              '&:focus-within': { transform: 'translateY(-4px)', boxShadow: '0 30px 60px -15px rgba(0,0,0,0.3)' }
            }}
          >
            <Box sx={{ flex: 1.5, width: '100%', display: 'flex', alignItems: 'center' }}>
               <LocationOnOutlinedIcon color="primary" sx={{ mr: 1.5, opacity: 0.7 }} />
               <TextField
                 variant="standard"
                 placeholder="Where are you going?"
                 value={searchLocation}
                 onChange={(e) => setSearchLocation(e.target.value)}
                 InputProps={{ disableUnderline: true, sx: { fontSize: '1.1rem', fontWeight: 500, width: '100%' } }}
                 sx={{ width: '100%' }}
               />
            </Box>
            
            <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' }, mx: 2, my: 1, borderColor: 'rgba(0,0,0,0.1)' }} />
            <Divider orientation="horizontal" flexItem sx={{ display: { xs: 'block', md: 'none' }, my: 2, width: '100%', borderColor: 'rgba(0,0,0,0.1)' }} />
            
            <Box sx={{ flex: 1, width: '100%', display: 'flex', alignItems: 'center' }}>
               <CalendarMonthOutlinedIcon color="primary" sx={{ mr: 1.5, opacity: 0.7 }} />
               <TextField
                 variant="standard"
                 placeholder="Check in - Check out"
                 InputProps={{ disableUnderline: true, sx: { fontSize: '1rem', color: 'text.secondary', fontWeight: 500, width: '100%' } }}
                 sx={{ width: '100%' }}
               />
            </Box>

            <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' }, mx: 2, my: 1, borderColor: 'rgba(0,0,0,0.1)' }} />
            <Divider orientation="horizontal" flexItem sx={{ display: { xs: 'block', md: 'none' }, my: 2, width: '100%', borderColor: 'rgba(0,0,0,0.1)' }} />

            <Box sx={{ flex: 0.8, width: '100%', display: 'flex', alignItems: 'center' }}>
               <PersonOutlineOutlinedIcon color="primary" sx={{ mr: 1.5, opacity: 0.7 }} />
               <TextField
                 variant="standard"
                 placeholder="2 Guests"
                 InputProps={{ disableUnderline: true, sx: { fontSize: '1rem', color: 'text.secondary', fontWeight: 500, width: '100%' } }}
                 sx={{ width: '100%' }}
               />
            </Box>

            <Button 
              type="submit"
              variant="contained" 
              color="secondary"
              sx={{ 
                borderRadius: 999, 
                px: 5, 
                py: 2, 
                ml: { md: 2 }, 
                width: { xs: '100%', md: 'auto' },
                mt: { xs: 2, md: 0 },
                fontSize: '1.05rem'
              }}
            >
              <SearchRoundedIcon sx={{ mr: 1 }} /> Search
            </Button>
          </Card>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ px: { xs: 3, md: 6 } }}>
        {/* Value Propositions */}
        <Box sx={{ mt: { xs: 6, md: 10 }, mb: { xs: 8, md: 14 } }}>
          {error && <Alert severity="error" sx={{ mb: 4, borderRadius: 3 }}>{error}</Alert>}
          <Grid container spacing={4}>
            {valueProps.map((prop, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 4, borderRadius: 6, border: 'none', background: 'transparent', boxShadow: 'none' }}>
                  <Box sx={{ mb: 3, display: 'inline-flex', p: 2.5, borderRadius: 4, bgcolor: '#ffffff', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
                    {prop.icon}
                  </Box>
                  <Typography variant="h5" fontWeight={700} mb={1.5} color="primary.main">{prop.title}</Typography>
                  <Typography variant="body1" color="text.secondary" lineHeight={1.6}>{prop.desc}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Popular Destinations */}
        <Box sx={{ mb: { xs: 10, md: 14 } }}>
          <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'flex-end' }} mb={6} gap={2}>
            <Box maxWidth={600}>
              <Typography variant="h2" mb={2}>Popular Destinations</Typography>
              <Typography variant="h6" color="text.secondary" fontWeight={500} lineHeight={1.5}>Explore amazing cities globally, curated to deliver exceptional experiences and unforgettable memories.</Typography>
            </Box>
          </Box>

          <Grid container spacing={3}>
            {destinations.map((destination, index) => {
              const imgUrl = destination.imageUrl || destination.ImageUrl || `https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800&seed=${index}`;
              return (
                <Grid item xs={12} sm={6} md={3} key={destination.destinationId || destination.DestinationId || index}>
                  <Box
                    component={Link}
                    to={`/guest/search?destination=${destination.cityName || destination.CityName}`}
                    sx={{
                      display: 'block',
                      position: 'relative',
                      height: 400,
                      borderRadius: 6,
                      overflow: 'hidden',
                      textDecoration: 'none',
                      boxShadow: '0 10px 30px -10px rgba(0,0,0,0.15)',
                      '&:hover .dest-bg': { transform: 'scale(1.05)' },
                    }}
                  >
                    <Box
                      className="dest-bg"
                      sx={{
                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundImage: `url(${imgUrl})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        transition: 'transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1)',
                        '&::after': {
                          content: '""', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                          background: 'linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0) 60%)',
                        }
                      }}
                    />
                    <Box sx={{ position: 'absolute', bottom: 0, left: 0, p: 4, width: '100%', color: 'white' }}>
                      <Typography variant="h4" fontWeight={700} mb={0.5}>
                        {destination.cityName || destination.CityName}
                      </Typography>
                      <Typography variant="body1" fontWeight={500} sx={{ opacity: 0.9, display: 'flex', alignItems: 'center' }}>
                         <LocationOnOutlinedIcon sx={{ fontSize: 18, mr: 0.5 }} /> {destination.country || destination.Country}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Box>

        {/* Featured Hotels */}
        <Box sx={{ mb: { xs: 10, md: 14 } }}>
          <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'flex-end' }} mb={6} gap={2}>
            <Box maxWidth={600}>
              <Typography variant="h2" mb={2}>Featured Stays</Typography>
              <Typography variant="h6" color="text.secondary" fontWeight={500} lineHeight={1.5}>Handpicked luxury accommodations tailored for your comfort and aesthetic pleasure.</Typography>
            </Box>
            <Button component={Link} to="/guest/search" variant="outlined" color="primary" sx={{ borderRadius: 99, px: 4, py: 1.5 }}>
              View All Properties
            </Button>
          </Box>

          <Grid container spacing={4}>
            {featuredHotels.map((hotel) => (
              <Grid item xs={12} sm={6} md={4} key={hotel.hotelId || hotel.HotelId}>
                <HotelCard hotel={hotel} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
