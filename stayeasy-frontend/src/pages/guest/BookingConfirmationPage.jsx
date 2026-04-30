import { useParams, Link } from 'react-router-dom';
import { Box, Button, Card, CardContent, Typography, Stack } from '@mui/material';

export default function BookingConfirmationPage() {
  const { id } = useParams();

  return (
    <Box display="flex" justifyContent="center">
      <Card className="soft-card" sx={{ width: 760 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" fontWeight={800} color="success.main" mb={2}>
            Booking Confirmed!
          </Typography>

          <Typography variant="h6" mb={2}>
            Booking ID: {id}
          </Typography>

          <Typography variant="body1" mb={1}>
            Your booking has been created successfully.
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={4}>
            Payment simulation completed and your stay is now confirmed in the system.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button variant="contained" component={Link} to="/guest/bookings" sx={{ borderRadius: 999 }}>
              View My Bookings
            </Button>
            <Button variant="outlined" component={Link} to="/guest/itinerary" sx={{ borderRadius: 999 }}>
              Add to Itinerary
            </Button>
            <Button variant="outlined" component={Link} to="/guest/search" sx={{ borderRadius: 999 }}>
              Continue Browsing
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
