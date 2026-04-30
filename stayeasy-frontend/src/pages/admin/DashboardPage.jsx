import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Card,
  CardContent,
  Grid,
  Typography
} from '@mui/material';
import StatusBadge from '../../components/common/StatusBadge';
import { getDashboardSummary, getRecentAdminBookings } from '../../services/adminService';

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setError('');
      const [summaryData, recentData] = await Promise.all([
        getDashboardSummary(),
        getRecentAdminBookings()
      ]);

      setSummary(summaryData);
      setRecentBookings(recentData || []);
    } catch {
      setError('Unable to load admin dashboard.');
    }
  };

  const cards = [
    {
      label: 'Total Bookings',
      value: summary?.totalBookings ?? summary?.TotalBookings ?? 0
    },
    {
      label: 'Active Bookings',
      value: summary?.activeBookings ?? summary?.ActiveBookings ?? 0
    },
    {
      label: 'Revenue Today',
      value: `₹ ${summary?.revenueToday ?? summary?.RevenueToday ?? 0}`
    },
    {
      label: 'Cancellation Rate',
      value: `${summary?.cancellationRate ?? summary?.CancellationRate ?? 0}%`
    }
  ];

  return (
    <Box>
      <Typography className="section-title">
        Admin Dashboard
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3} mb={4}>
        {cards.map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.label}>
            <Card
              className="soft-card"
              sx={{
                background: 'linear-gradient(135deg, #ffffff 0%, #eff6ff 100%)'
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  {card.label}
                </Typography>
                <Typography variant="h4" fontWeight={800} mt={1}>
                  {card.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card className="soft-card">
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={800} mb={2}>
            Recent Bookings
          </Typography>

          {!recentBookings.length ? (
            <Typography>No recent bookings found.</Typography>
          ) : (
            recentBookings.map((booking) => (
              <Box
                key={booking.adminBookingId ?? booking.AdminBookingId}
                sx={{
                  py: 1.5,
                  borderBottom: '1px solid #e5e7eb'
                }}
              >
                <Typography fontWeight={700}>
                  {booking.guestName ?? booking.GuestName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {booking.hotelName ?? booking.HotelName} - {booking.roomTypeName ?? booking.RoomTypeName}
                </Typography>
                <Box display="flex" gap={1.5} alignItems="center" flexWrap="wrap">
                  <StatusBadge status={booking.status ?? booking.Status} />
                  <Typography variant="body2">
                    Total: ₹ {booking.totalAmount ?? booking.TotalAmount}
                  </Typography>
                </Box>
              </Box>
            ))
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
