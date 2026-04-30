import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  MenuItem,
  TextField,
  Typography,
  Container,
  Divider,
  Stack
} from '@mui/material';
import HotelListCard from '../../components/hotel/HotelListCard';
import { searchHotels } from '../../services/hotelService';
import TuneIcon from '@mui/icons-material/Tune';

export default function HotelListPage() {
  const [hotels, setHotels] = useState([]);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    destination: '',
    stars: ''
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const destParam = params.get('location') || params.get('destination') || '';
    if (destParam) {
      setFilters(prev => ({ ...prev, destination: destParam }));
      loadHotels({ destination: destParam, stars: '' });
    } else {
      loadHotels();
    }
  }, []);

  const loadHotels = async (customFilters) => {
    try {
      setError('');
      const activeFilters = customFilters || filters;
      const params = {};

      if (activeFilters.destination) params.city = activeFilters.destination; // Use 'city' mapped to 'destination' for the new backend
      if (activeFilters.stars) params.minRating = Number(activeFilters.stars);

      const data = await searchHotels(params);
      let arr = data?.Items || data?.items || data;
      if (!Array.isArray(arr)) {
          arr = [];
      }
      setHotels(arr);
    } catch {
      setError('Unable to load hotels.');
    }
  };

  const handleChange = (e) => {
    setFilters((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSearch = () => {
    loadHotels(filters);
  };

  return (
    <Box sx={{ bgcolor: 'background.default', pt: 4, pb: 10, minHeight: '100vh' }}>
      <Container maxWidth="xl">
        <Typography variant="h3" fontWeight={800} mb={1}>
          Explore Stays
        </Typography>
        <Typography variant="h6" color="text.secondary" fontWeight={500} mb={4}>
          Find the best places for your next trip
        </Typography>

        <Grid container spacing={4}>
          {/* Sidebar Filters */}
          <Grid item xs={12} md={3}>
            <Box sx={{ position: { md: 'sticky' }, top: 100 }}>
              <Card sx={{ p: 2, borderRadius: 4 }}>
                <Box display="flex" alignItems="center" gap={1} mb={2}>
                  <TuneIcon color="primary" />
                  <Typography variant="h6" fontWeight={700}>Filters</Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />

                <Stack spacing={3}>
                  <Box>
                    <Typography variant="subtitle2" fontWeight={700} mb={1}>
                      Destination
                    </Typography>
                    <TextField
                      fullWidth
                      size="small"
                      name="destination"
                      value={filters.destination}
                      onChange={handleChange}
                      placeholder="e.g. Paris, Tokyo"
                    />
                  </Box>

                  <Box>
                    <Typography variant="subtitle2" fontWeight={700} mb={1}>
                      Minimum Star Rating
                    </Typography>
                    <TextField
                      fullWidth
                      select
                      size="small"
                      name="stars"
                      value={filters.stars}
                      onChange={handleChange}
                    >
                      <MenuItem value="">Any Rating</MenuItem>
                      <MenuItem value="3">3 Stars & Up</MenuItem>
                      <MenuItem value="4">4 Stars & Up</MenuItem>
                      <MenuItem value="5">5 Stars only</MenuItem>
                    </TextField>
                  </Box>

                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    onClick={handleSearch}
                    sx={{ mt: 2, borderRadius: 2 }}
                  >
                    Apply Filters
                  </Button>
                </Stack>
              </Card>
            </Box>
          </Grid>

          {/* Results List */}
          <Grid item xs={12} md={9}>
            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

            {!error && hotels.length === 0 ? (
              <Box textAlign="center" py={10}>
                <Typography variant="h5" color="text.secondary" fontWeight={600}>
                  No hotels found matching your criteria.
                </Typography>
                <Typography color="text.secondary" mt={1}>
                  Try adjusting your filters or searching for another destination.
                </Typography>
              </Box>
            ) : (
              <Stack spacing={3}>
                {hotels.map((hotel) => (
                  <HotelListCard key={hotel.hotelId ?? hotel.HotelId} hotel={hotel} />
                ))}
              </Stack>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
