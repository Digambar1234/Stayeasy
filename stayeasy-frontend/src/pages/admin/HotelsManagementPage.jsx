import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  Chip
} from '@mui/material';
import { getHotels, deleteHotel } from '../../services/adminService';
import { useNavigate } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function HotelsManagementPage() {
  const [hotels, setHotels] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadHotels();
  }, []);

  const loadHotels = async () => {
    try {
      setError('');
      // Use pagination payload or search
      const data = await getHotels({ page: 1, pageSize: 100 });
      let arr = data?.Items || data?.items || data;
      if (!Array.isArray(arr)) {
          arr = [];
      }
      setHotels(arr);
    } catch (err) {
      setError('Unable to load hotels.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hotel?")) return;
    try {
      await deleteHotel(id);
      loadHotels();
    } catch (err) {
      setError('Failed to delete hotel.');
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Hotels Management
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={() => navigate('/admin/add-hotel')}
          size="large"
        >
          Add New Hotel
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Typography variant="h6" fontWeight={700} mb={2}>
        Existing Hotels
      </Typography>

      <Grid container spacing={3}>
        {hotels.map((hotel) => {
          const hotelId = hotel.hotelId ?? hotel.HotelId ?? hotel.id;
          const name = hotel.name ?? hotel.Name;
          const city = hotel.city ?? hotel.City;
          const country = hotel.country ?? hotel.Country;
          const address = hotel.address ?? hotel.Address;
          const starRating = hotel.starRating ?? hotel.StarRating;
          const description = hotel.description ?? hotel.Description;
          const status = hotel.status ?? hotel.Status;
          const price = hotel.pricePerNight ?? hotel.PricePerNight;
          const image = hotel.imageUrl ?? hotel.ImageUrl;

          return (
            <Grid item xs={12} md={6} lg={4} key={hotelId}>
              <Card sx={{ borderRadius: 3, boxShadow: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                {image && (
                  <Box 
                    sx={{ 
                      height: 160, 
                      backgroundImage: `url(${image})`, 
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }} 
                  />
                )}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Typography variant="h6" fontWeight={700} noWrap sx={{ maxWidth: '75%' }}>
                      {name}
                    </Typography>
                    <Chip 
                      label={status} 
                      color={status === 'Active' ? 'success' : 'default'}
                      size="small" 
                    />
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    {city}, {country}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 'medium' }}>
                    {Array(starRating).fill('⭐').join('')}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1 }} color="text.secondary" noWrap>
                    {address}
                  </Typography>
                  
                  {price && (
                    <Typography variant="subtitle1" fontWeight={700} sx={{ mt: 2, color: 'primary.main' }}>
                      ${price} / night
                    </Typography>
                  )}
                  
                  <Box sx={{ display: 'flex', gap: 1, mt: 3 }}>
                    <Button 
                      size="small" 
                      startIcon={<EditIcon />} 
                      variant="outlined" 
                    >
                      Edit
                    </Button>
                    <Button 
                      size="small" 
                      color="error" 
                      startIcon={<DeleteIcon />} 
                      variant="outlined"
                      onClick={() => handleDelete(hotelId)}
                    >
                      Delete
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
