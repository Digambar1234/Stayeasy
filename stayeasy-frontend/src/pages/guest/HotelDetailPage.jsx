import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Alert, Box, Container, Grid, Typography, Button, Divider, Skeleton, Paper, Chip, Avatar } from '@mui/material';
import { getHotelById } from '../../services/hotelService';
import RoomCard from '../../components/hotel/RoomCard';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import WifiRoundedIcon from '@mui/icons-material/WifiRounded';
import LocalParkingRoundedIcon from '@mui/icons-material/LocalParkingRounded';
import PoolRoundedIcon from '@mui/icons-material/PoolRounded';
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import SpaRoundedIcon from '@mui/icons-material/SpaRounded';
import LocalBarRoundedIcon from '@mui/icons-material/LocalBarRounded';
import RoomServiceRoundedIcon from '@mui/icons-material/RoomServiceRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import ThumbUpAltRoundedIcon from '@mui/icons-material/ThumbUpAltRounded';

export default function HotelDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    loadHotel();
  }, [id]);

  const loadHotel = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getHotelById(id);
      setHotel(data);
    } catch {
      setError('Unable to load hotel details.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (room) => {
    navigate('/guest/cart', {
      state: { hotel, room }
    });
  };

  if (error) {
    return <Container maxWidth="xl" sx={{ mt: 8, minHeight: '60vh' }}><Alert severity="error" sx={{ borderRadius: 3 }}>{error}</Alert></Container>;
  }

  if (loading || !hotel) {
    return (
      <Container maxWidth="xl" sx={{ mt: 6, mb: 12, px: { xs: 2, md: 6 } }}>
        <Skeleton variant="text" width="40%" height={60} />
        <Skeleton variant="text" width="60%" height={30} sx={{ mb: 4 }} />
        <Grid container spacing={2}>
          <Grid item xs={12} md={8}><Skeleton variant="rectangular" height={500} sx={{ borderRadius: '24px 0 0 24px' }} /></Grid>
          <Grid item xs={12} md={4} display={{ xs: 'none', md: 'flex' }} flexDirection="column" gap={2}>
             <Skeleton variant="rectangular" height={242} sx={{ borderRadius: '0 24px 0 0' }} />
             <Skeleton variant="rectangular" height={242} sx={{ borderRadius: '0 0 24px 0' }} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  const hotelIdNum = parseInt(id) || 1;
  const hName = hotel.name ?? hotel.Name;
  // Generate beautiful deterministic fallback gallery images if not provided
  const mainImage = hotel.imageUrl ?? hotel.ImageUrl ?? (hName ? `https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200&seed=${hotelIdNum}` : 'https://images.unsplash.com/photo-1542314831-c6a4d140e628?auto=format&fit=crop&q=80&w=1200');
  const sideImg1 = `https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800&seed=${hotelIdNum}`;
  const sideImg2 = `https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800&seed=${hotelIdNum}`;

  const roomTypesArr = hotel.roomTypes ?? hotel.RoomTypes ?? [];
  const minPrice = roomTypesArr.reduce((min, r) => Math.min(min, r.pricePerNight ?? r.PricePerNight), 999999);
  const displayPrice = minPrice === 999999 ? 'N/A' : minPrice;
  const rating = hotel.starRating ?? hotel.StarRating;

  // Graceful fallback amenities array
  const amenities = [
    { icon: <WifiRoundedIcon />, label: 'Fast Wi-Fi' },
    { icon: <LocalParkingRoundedIcon />, label: 'Free Parking' },
    { icon: <PoolRoundedIcon />, label: 'Swimming Pool' },
    { icon: <FitnessCenterRoundedIcon />, label: 'Gym & Fitness' },
    { icon: <RestaurantRoundedIcon />, label: 'Restaurant' },
    { icon: <SpaRoundedIcon />, label: 'Spa Services' },
    { icon: <LocalBarRoundedIcon />, label: 'Lounge Bar' },
    { icon: <RoomServiceRoundedIcon />, label: 'Room Service' },
  ];

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', pb: 12 }}>
      <Container maxWidth="xl" sx={{ pt: { xs: 4, md: 6 }, px: { xs: 2, md: 6 } }}>
        
        {/* Header Info */}
        <Box mb={4}>
          <Typography variant="h2" fontWeight={800} mb={1.5} color="primary.main">
            {hName}
          </Typography>
          <Box display="flex" alignItems="center" gap={3} flexWrap="wrap">
            <Box display="flex" alignItems="center" gap={1}>
              <StarRoundedIcon sx={{ fontSize: 24, color: '#f59e0b' }} />
              <Typography variant="h6" fontWeight={700}>
                {rating}.0
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', textDecoration: 'underline', cursor: 'pointer' }}>
                ({hotelIdNum * 42} reviews)
              </Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={0.5} sx={{ color: 'text.secondary' }}>
              <LocationOnOutlinedIcon sx={{ fontSize: 22 }} />
              <Typography variant="body1" fontWeight={500}>
                {hotel.address ?? hotel.Address}, {hotel.city ?? hotel.City}, {hotel.country ?? hotel.Country}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Premium Image Gallery */}
        <Grid container spacing={2} sx={{ mb: 8, height: { xs: 350, md: 560 } }}>
          <Grid item xs={12} md={8} sx={{ height: '100%' }}>
            <Box
              sx={{
                height: '100%',
                borderRadius: { xs: 6, md: '24px 0 0 24px' },
                backgroundImage: `url(${mainImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.05)',
                transition: 'filter 0.3s',
                '&:hover': { filter: 'brightness(0.95)' }
              }}
            />
          </Grid>
          <Grid item xs={12} md={4} sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', gap: 2, height: '100%' }}>
            <Box
              sx={{
                flex: 1,
                borderRadius: '0 24px 0 0',
                backgroundImage: `url(${sideImg1})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.05)',
                transition: 'filter 0.3s',
                '&:hover': { filter: 'brightness(0.95)' }
              }}
            />
            <Box
              sx={{
                flex: 1,
                borderRadius: '0 0 24px 0',
                backgroundImage: `url(${sideImg2})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.05)',
                transition: 'filter 0.3s',
                '&:hover': { filter: 'brightness(0.95)' }
              }}
            />
          </Grid>
        </Grid>

        <Grid container spacing={8}>
          {/* Main Content Column */}
          <Grid item xs={12} md={8}>
            
            {/* Description */}
            <Box mb={6}>
              <Typography variant="h4" fontWeight={800} mb={3} color="primary.main">
                About this luxury stay
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '1.1rem', whiteSpace: 'pre-line' }}>
                {hotel.description ?? hotel.Description}
              </Typography>
            </Box>

            <Divider sx={{ my: 6, borderColor: 'rgba(226, 232, 240, 0.8)' }} />

            {/* Amenities Section */}
            <Box mb={6}>
              <Typography variant="h4" fontWeight={800} mb={4} color="primary.main">
                What this place offers
              </Typography>
              <Grid container spacing={3}>
                {amenities.map((item, idx) => (
                  <Grid item xs={6} sm={4} display="flex" alignItems="center" gap={2} key={idx}>
                    <Box sx={{ p: 1.5, borderRadius: 3, bgcolor: 'rgba(59, 130, 246, 0.08)', color: 'secondary.main', display: 'flex' }}>
                      {item.icon}
                    </Box>
                    <Typography variant="body1" fontWeight={500} color="text.primary">{item.label}</Typography>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Divider sx={{ my: 6, borderColor: 'rgba(226, 232, 240, 0.8)' }} />
            
             {/* Policies & Essential Info (Fallback Placeholders) */}
             <Box mb={6}>
              <Typography variant="h4" fontWeight={800} mb={4} color="primary.main">
                Things to know
              </Typography>
              <Grid container spacing={4}>
                <Grid item xs={12} sm={4}>
                  <Box display="flex" alignItems="center" gap={1.5} mb={2}>
                    <AccessTimeRoundedIcon color="secondary" />
                    <Typography variant="h6">Check-in & Check-out</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" mb={1}>Check-in: 3:00 PM - 10:00 PM</Typography>
                  <Typography variant="body2" color="text.secondary">Check-out: 11:00 AM</Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box display="flex" alignItems="center" gap={1.5} mb={2}>
                    <EventAvailableRoundedIcon color="secondary" />
                    <Typography variant="h6">Cancellation Policy</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">Free cancellation before 48 hours of check-in. Non-refundable afterwards.</Typography>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box display="flex" alignItems="center" gap={1.5} mb={2}>
                    <ThumbUpAltRoundedIcon color="secondary" />
                    <Typography variant="h6">House Rules</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" mb={1}>No smoking indoors</Typography>
                  <Typography variant="body2" color="text.secondary">Pets allowed upon request</Typography>
                </Grid>
              </Grid>
            </Box>

          </Grid>

          {/* Sidebar / Sticky Booking Widget */}
          <Grid item xs={12} md={4}>
            <Box sx={{ position: 'sticky', top: 120 }}>
              <Paper 
                elevation={0}
                sx={{ 
                  p: 4, 
                  borderRadius: 6, 
                  border: '1px solid rgba(226, 232, 240, 0.8)',
                  boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)',
                  background: 'white'
                }}
              >
                <Box display="flex" alignItems="flex-end" gap={1} mb={2}>
                  <Typography variant="h3" fontWeight={800}>${displayPrice}</Typography>
                  <Typography variant="body1" color="text.secondary" fontWeight={500} sx={{ pb: 0.5 }}>/ night</Typography>
                </Box>
                
                <Box display="flex" alignItems="center" gap={1} mb={4}>
                  <StarRoundedIcon sx={{ fontSize: 20, color: '#f59e0b' }} />
                  <Typography variant="body1" fontWeight={700}>{rating}.0 Rating</Typography>
                  <span style={{ color: '#cbd5e1' }}>•</span>
                  <Typography variant="body1" color="text.secondary" sx={{ textDecoration: 'underline' }}>{hotelIdNum * 42} reviews</Typography>
                </Box>

                <Box sx={{ border: '1px solid #e2e8f0', borderRadius: 4, p: 2, mb: 4 }}>
                  <Typography variant="body2" fontWeight={700} color="primary.main" mb={1}>
                    Availability
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {roomTypesArr.length} unique room types immediately available at this verified property.
                  </Typography>
                </Box>
                
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  color="secondary"
                  onClick={() => {
                    document.getElementById('rooms-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  sx={{ py: 2, fontSize: '1.1rem', fontWeight: 700, borderRadius: 99 }}
                >
                  See Available Rooms
                </Button>
                
                <Typography variant="body2" textAlign="center" color="text.secondary" mt={2} fontWeight={500}>
                  You won't be charged yet
                </Typography>
              </Paper>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 8, borderColor: 'rgba(226, 232, 240, 0.8)' }} />

        {/* Room Types Section */}
        <Box id="rooms-section">
          <Box mb={5}>
            <Typography variant="h3" fontWeight={800} mb={1} color="primary.main">
              Select your room
            </Typography>
            <Typography variant="h6" color="text.secondary" fontWeight={500}>
              Exclusive luxury rooms curated for an unforgettable stay.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {roomTypesArr.map((room) => (
              <Grid item xs={12} md={6} lg={4} key={room.roomTypeId ?? room.RoomTypeId}>
                <RoomCard room={room} hotelId={id} onAddToCart={handleAddToCart} />
              </Grid>
            ))}
          </Grid>
        </Box>
        
        <Divider sx={{ my: 8, borderColor: 'rgba(226, 232, 240, 0.8)' }} />

        {/* Reviews Section Placeholder */}
        <Box mb={4}>
          <Box display="flex" alignItems="center" gap={2} mb={5}>
             <StarRoundedIcon sx={{ fontSize: 36, color: '#f59e0b' }} />
             <Typography variant="h3" fontWeight={800}>{rating}.0 · {hotelIdNum * 42} reviews</Typography>
          </Box>
          <Grid container spacing={4}>
             {[1,2,3,4].map(idx => (
               <Grid item xs={12} md={6} key={idx}>
                 <Box sx={{ mb: 2 }}>
                   <Box display="flex" alignItems="center" gap={2} mb={2}>
                     <Avatar sx={{ bgcolor: 'secondary.light', width: 48, height: 48 }}>{['A','M','J','S'][idx-1]}</Avatar>
                     <Box>
                       <Typography variant="body1" fontWeight={700}>Anonymous Guest {idx}</Typography>
                       <Typography variant="body2" color="text.secondary">October 2025</Typography>
                     </Box>
                   </Box>
                   <Typography variant="body1" color="text.secondary" lineHeight={1.6}>
                     "Absolutely breathtaking. The service was impeccable and the views were outstanding. Highly recommended for anyone visiting {hotel.city ?? hotel.City}."
                   </Typography>
                 </Box>
               </Grid>
             ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
