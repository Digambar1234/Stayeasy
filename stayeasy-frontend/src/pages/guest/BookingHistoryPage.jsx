import { Box, Card, CardContent, Grid, Typography, Container, Button, Stack, Divider } from '@mui/material';
import StatusBadge from '../../components/common/StatusBadge';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import BedOutlinedIcon from '@mui/icons-material/BedOutlined';
import { useNavigate } from 'react-router-dom';

const sampleBookings = [
  {
    id: 'BK-1001',
    hotelName: 'Le Grand Paris',
    roomType: 'Deluxe Double Room',
    checkInDate: '2026-04-15',
    checkOutDate: '2026-04-18',
    totalAmount: 555,
    status: 'Confirmed',
    imgUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'BK-1002',
    hotelName: 'Marriott Champs',
    roomType: 'Standard Room',
    checkInDate: '2026-05-01',
    checkOutDate: '2026-05-03',
    totalAmount: 240,
    status: 'Completed',
    imgUrl: 'https://images.unsplash.com/photo-1542314831-c6a4d140e628?auto=format&fit=crop&q=80&w=800'
  }
];

export default function BookingHistoryPage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ bgcolor: 'background.default', pt: 4, pb: 10, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="space-between" alignItems="flex-end" mb={4}>
          <Box>
            <Typography variant="h3" fontWeight={800} mb={1}>
              Trips
            </Typography>
            <Typography variant="h6" color="text.secondary" fontWeight={500}>
              View your upcoming and past reservations
            </Typography>
          </Box>
          <Button variant="outlined" sx={{ borderRadius: 50, px: 3 }} onClick={() => navigate('/guest/search')}>
            Book a new stay
          </Button>
        </Box>

        <Grid container spacing={4}>
          {sampleBookings.map((booking) => (
            <Grid item xs={12} key={booking.id}>
              <Card sx={{ borderRadius: 4, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                {/* Image Section */}
                <Box
                  sx={{
                    width: { xs: '100%', md: 300 },
                    height: { xs: 200, md: 'auto' },
                    backgroundImage: `url(${booking.imgUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                
                {/* Content Section */}
                <CardContent sx={{ flex: 1, p: { xs: 3, md: 4 } }}>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                    <Box>
                      <Typography variant="h5" fontWeight={800}>
                        {booking.hotelName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                        <ReceiptLongOutlinedIcon fontSize="small" /> Booking ID: {booking.id}
                      </Typography>
                    </Box>
                    <StatusBadge status={booking.status} />
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <Stack spacing={2}>
                        <Box display="flex" gap={1.5} alignItems="flex-start">
                          <BedOutlinedIcon color="action" />
                          <Box>
                            <Typography variant="subtitle2" fontWeight={700}>Room Type</Typography>
                            <Typography variant="body2" color="text.secondary">{booking.roomType}</Typography>
                          </Box>
                        </Box>
                        <Box display="flex" gap={1.5} alignItems="flex-start">
                          <CalendarMonthOutlinedIcon color="action" />
                          <Box>
                            <Typography variant="subtitle2" fontWeight={700}>Dates</Typography>
                            <Typography variant="body2" color="text.secondary">
                              {new Date(booking.checkInDate).toLocaleDateString()} - {new Date(booking.checkOutDate).toLocaleDateString()}
                            </Typography>
                          </Box>
                        </Box>
                      </Stack>
                    </Grid>
                    
                    <Grid item xs={12} sm={6}>
                       <Box bgcolor="grey.50" p={2} borderRadius={3} height="100%" display="flex" flexDirection="column" justifyContent="center">
                          <Typography variant="caption" color="text.secondary" fontWeight={600} textTransform="uppercase">
                            Total Paid
                          </Typography>
                          <Typography variant="h4" fontWeight={800} color="primary.main">
                            ${booking.totalAmount}
                          </Typography>
                          <Button variant="contained" size="small" sx={{ mt: 2, borderRadius: 2 }}>
                            View Receipt
                          </Button>
                       </Box>
                    </Grid>
                  </Grid>

                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
