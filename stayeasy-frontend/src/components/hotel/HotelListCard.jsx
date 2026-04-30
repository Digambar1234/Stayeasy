import { Card, CardContent, Typography, Box, IconButton, Chip, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

export default function HotelListCard({ hotel }) {
  if (!hotel) return null;

  const hotelId = hotel.hotelId ?? hotel.HotelId ?? hotel.id;
  const hotelName = hotel.name ?? hotel.Name;
  const imgUrl = hotel.imageUrl ?? hotel.ImageUrl ?? (hotelName ? `https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800&seed=${hotelId}` : 'https://images.unsplash.com/photo-1542314831-c6a4d140e628?auto=format&fit=crop&q=80&w=800');

  let displayPrice = 0;
  if (hotel.pricePerNight && hotel.pricePerNight > 0) {
      displayPrice = hotel.pricePerNight;
  } else {
      displayPrice = (hotel.roomTypes ?? hotel.RoomTypes)?.reduce((min, room) => {
        const price = room.pricePerNight ?? room.PricePerNight;
        return price < min ? price : min;
      }, 999999) || 0;
  }

  const amenitiesList = hotel.amenities || [];

  return (
    <Card
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        borderRadius: 4,
        overflow: 'hidden',
        border: '1px solid rgba(226, 232, 240, 0.8)',
        boxShadow: '0 4px 10px rgba(0,0,0,0.03)',
        transition: 'box-shadow 0.3s, transform 0.3s',
        '&:hover': {
           boxShadow: '0 15px 30px -10px rgba(0,0,0,0.1)',
           transform: 'translateY(-2px)'
        }
      }}
    >
      {/* Image Block */}
      <Box sx={{ position: 'relative', width: { xs: '100%', sm: '300px', md: '350px' }, flexShrink: 0, height: { xs: 200, sm: 'auto' } }}>
        <Box 
          sx={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: `url(${imgUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundColor: '#e2e8f0', 
          }}
        />
        <Box sx={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', justifyContent: 'space-between' }}>
            {!(hotel.isActive ?? hotel.IsActive) ? (
              <Chip label="Unavailable" color="error" size="small" sx={{ fontWeight: 700, borderRadius: 2 }} />
            ) : <Box />}
            
            <IconButton 
              sx={{ 
                color: '#fff',
                background: 'rgba(0,0,0,0.2)',
                backdropFilter: 'blur(8px)',
                '&:hover': { background: 'rgba(255,255,255,0.9)', color: 'secondary.main' },
              }}
              onClick={(e) => { e.preventDefault(); }}
            >
              <FavoriteBorderIcon fontSize="small" />
            </IconButton>
        </Box>
      </Box>

      {/* Content Block */}
      <CardContent sx={{ flexGrow: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1} flexWrap={{ xs: 'wrap', md: 'nowrap' }}>
          <Box>
            <Typography variant="h5" fontWeight={800} color="primary.main" mb={0.5} sx={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {hotelName}
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={2} display="flex" alignItems="center" gap={0.5} fontWeight={500}>
              <LocationOnOutlinedIcon sx={{ fontSize: 18, opacity: 0.8 }} />
              {hotel.city ?? hotel.City}, {hotel.country ?? hotel.Country}
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={0.5} sx={{ bgcolor: 'rgba(59, 130, 246, 0.1)', px: 1.5, py: 0.5, borderRadius: 99, mt: { xs: 1, md: 0 } }}>
            <StarRoundedIcon sx={{ fontSize: 18, color: 'secondary.main' }} />
            <Typography variant="body2" fontWeight={800} color="secondary.main">
              {hotel.starRating ?? hotel.StarRating}.0
            </Typography>
          </Box>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', mb: 1, lineHeight: 1.6 }}>
          {hotel.description ?? hotel.Description}
        </Typography>

        {amenitiesList.length > 0 && (
          <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2, flexGrow: 1 }}>
            {amenitiesList.slice(0, 4).map((am) => (
              <Chip key={am.id} label={am.name} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 20 }} />
            ))}
            {amenitiesList.length > 4 && (
              <Typography variant="caption" color="text.secondary" sx={{ ml: 0.5, alignSelf: 'center' }}>
                +{amenitiesList.length - 4} more
              </Typography>
            )}
          </Box>
        )}

        <Box display="flex" justifyContent="space-between" alignItems="flex-end" mt="auto" sx={{ pt: 2, borderTop: '1px solid rgba(226, 232, 240, 0.5)' }}>
          <Box>
            <Typography variant="body2" color="text.secondary" fontWeight={500} mb={0.5}>
              Starting from
            </Typography>
            <Box display="flex" alignItems="baseline" gap={0.5}>
              <Typography variant="h5" fontWeight={800} color="text.primary">
                ${displayPrice > 0 && displayPrice !== 999999 ? displayPrice : 'N/A'}
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                / night
              </Typography>
            </Box>
          </Box>
          <Button 
            component={Link} 
            to={`/guest/hotels/${hotelId}`} 
            variant="contained" 
            color="primary" 
            sx={{ px: 3, borderRadius: 99 }}
          >
            View Deals
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
