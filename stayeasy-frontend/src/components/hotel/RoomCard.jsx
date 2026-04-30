import { Card, CardContent, Typography, Button, Box, Divider, Grid } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import SingleBedIcon from '@mui/icons-material/SingleBed';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';

export default function RoomCard({ room, hotelId, onAddToCart }) {
  if (!room) return null;

  const roomId = room.roomTypeId ?? room.RoomTypeId;
  const imageSeed = (hotelId || 1) + (roomId || 1);
  const images = [
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=600',
  ];
  const roomImage = images[imageSeed % images.length];

  return (
    <Card sx={{ borderRadius: 4, overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: 'none', transition: 'all 0.3s ease', '&:hover': { borderColor: 'primary.main', boxShadow: '0 10px 25px -5px rgba(37,99,235,0.1)' } }}>
      <Grid container>
        <Grid item xs={12} md={4}>
          <Box
            sx={{
              height: { xs: 200, md: '100%' },
              minHeight: 200,
              backgroundImage: `url(${roomImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </Grid>
        <Grid item xs={12} md={8}>
          <CardContent sx={{ p: { xs: 2, md: 3 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
              <Box>
                <Typography variant="h5" fontWeight={800} mb={1}>
                  {room.name ?? room.Name}
                </Typography>
                <Box display="flex" gap={2} mb={1.5}>
                  <Box display="flex" alignItems="center" gap={0.5} sx={{ color: 'text.secondary' }}>
                    <PersonIcon fontSize="small" />
                    <Typography variant="body2" fontWeight={600}>Max {room.maxGuests ?? room.MaxGuests} Guests</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={0.5} sx={{ color: 'text.secondary' }}>
                    <SingleBedIcon fontSize="small" />
                    <Typography variant="body2" fontWeight={600}>1 King Bed / 2 Twin Beds</Typography>
                  </Box>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {room.description ?? room.Description}
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} mt="auto">
              <Box mb={{ xs: 2, sm: 0 }}>
                <Box display="flex" alignItems="center" gap={0.5} mb={0.5}>
                  <CheckCircleOutlinedIcon sx={{ fontSize: 16, color: 'success.main' }} />
                  <Typography variant="caption" fontWeight={700} color="success.main">
                    Free cancellation available
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: 'error.main', fontWeight: 600 }}>
                  Only {room.totalRooms ?? room.TotalRooms} rooms left
                </Typography>
              </Box>
              
              <Box textAlign={{ xs: 'left', sm: 'right' }}>
                <Box display="flex" alignItems="baseline" justifyContent={{ xs: 'flex-start', sm: 'flex-end' }} gap={0.5} mb={1}>
                  <Typography variant="h5" color="primary.main" fontWeight={800}>
                    ₹ {room.pricePerNight ?? room.PricePerNight}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    / night
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary" display="block" mb={1.5}>
                  Excludes taxes & fees
                </Typography>
                <Button 
                  variant="contained" 
                  color="primary" 
                  size="large"
                  onClick={() => onAddToCart(room)} 
                  sx={{ borderRadius: 2, px: 4, py: 1 }}
                >
                  Reserve
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Grid>
      </Grid>
    </Card>
  );
}
