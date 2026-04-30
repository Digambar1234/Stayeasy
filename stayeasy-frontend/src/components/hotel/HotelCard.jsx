import { Card, CardContent, Typography, Box, IconButton, Chip } from '@mui/material';
import { Link } from 'react-router-dom';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

export default function HotelCard({ hotel }) {
  if (!hotel) return null;

  const hotelId = hotel.hotelId ?? hotel.HotelId ?? hotel.id;
  const hotelName = hotel.name ?? hotel.Name;
  // Use provided ImageUrl, or generate a deterministic beautiful Unsplash fallback using hotelName and hotelId
  const imgUrl = hotel.imageUrl ?? hotel.ImageUrl ?? (hotelName ? `https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800&seed=${hotelId}` : 'https://images.unsplash.com/photo-1542314831-c6a4d140e628?auto=format&fit=crop&q=80&w=800');

  // We now have pricePerNight on the hotel object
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
      component={Link}
      to={`/guest/hotels/${hotelId}`}
      sx={{
        textDecoration: 'none',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRadius: 6,
        overflow: 'hidden',
        border: 'none',
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        '& .card-image': {
          transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
        },
        '&:hover': {
           boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)',
        },
        '&:hover .card-image': {
          transform: 'scale(1.05)',
        }
      }}
    >
      <Box sx={{ position: 'relative', width: '100%', paddingTop: '65%', overflow: 'hidden' }}>
        <Box 
          className="card-image"
          sx={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: `url(${imgUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundColor: '#e2e8f0', // fallback background 
          }}
        />
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, pt: 2, px: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            {!(hotel.isActive ?? hotel.IsActive) ? (
              <Chip label="Unavailable" color="error" size="small" sx={{ fontWeight: 700, borderRadius: 2 }} />
            ) : <Box />}
            
            <IconButton 
              sx={{ 
                color: '#fff',
                background: 'rgba(0,0,0,0.2)',
                backdropFilter: 'blur(8px)',
                '&:hover': { background: 'rgba(255,255,255,0.9)', color: 'secondary.main', transform: 'scale(1.1)' },
                transition: 'all 0.2s'
              }}
              onClick={(e) => { e.preventDefault(); }}
            >
              <FavoriteBorderIcon fontSize="small" />
            </IconButton>
        </Box>
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 3, pt: 2.5, display: 'flex', flexDirection: 'column', '&:last-child': { pb: 3 } }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
          <Typography variant="h5" fontWeight={700} color="text.primary" sx={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden', pr: 1 }}>
            {hotelName}
          </Typography>
          <Box display="flex" alignItems="center" gap={0.5} sx={{ bgcolor: 'rgba(59, 130, 246, 0.1)', px: 1.2, py: 0.5, borderRadius: 99 }}>
            <StarRoundedIcon sx={{ fontSize: 16, color: 'secondary.main' }} />
            <Typography variant="body2" fontWeight={800} color="secondary.main">
              {hotel.starRating ?? hotel.StarRating}.0
            </Typography>
          </Box>
        </Box>

        <Typography variant="body2" color="text.secondary" mb={2} display="flex" alignItems="center" gap={0.5} fontWeight={500}>
          <LocationOnOutlinedIcon sx={{ fontSize: 16, opacity: 0.8 }} />
          {hotel.city ?? hotel.City}, {hotel.country ?? hotel.Country}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', mb: 1, lineHeight: 1.6, flexGrow: 1 }}>
          {hotel.description ?? hotel.Description}
        </Typography>
        
        {amenitiesList.length > 0 && (
          <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2 }}>
            {amenitiesList.slice(0, 3).map((am) => (
              <Chip key={am.id} label={am.name} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 20 }} />
            ))}
            {amenitiesList.length > 3 && (
              <Typography variant="caption" color="text.secondary" sx={{ ml: 0.5, alignSelf: 'center' }}>
                +{amenitiesList.length - 3} more
              </Typography>
            )}
          </Box>
        )}

        <Box display="flex" alignItems="baseline" gap={0.75} mt="auto" sx={{ pt: 2, borderTop: '1px solid rgba(226, 232, 240, 0.6)' }}>
          <Typography variant="h5" fontWeight={800} color="text.primary">
            ${displayPrice > 0 && displayPrice !== 999999 ? displayPrice : 'N/A'}
          </Typography>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            / night
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
