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
  Typography
} from '@mui/material';
import StatusBadge from '../../components/common/StatusBadge';
import {
  getAllAdminBookings,
  updateAdminBookingStatus
} from '../../services/adminService';

export default function BookingsManagementPage() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [statusMap, setStatusMap] = useState({});

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      setError('');
      const data = await getAllAdminBookings();
      setBookings(data || []);
    } catch (err) {
      setError('Unable to load bookings.');
    }
  };

  const handleStatusChange = (bookingId, value) => {
    setStatusMap((prev) => ({
      ...prev,
      [bookingId]: value
    }));
  };

  const handleUpdateStatus = async (bookingId) => {
    try {
      setError('');
      setSuccessMessage('');

      const selectedStatus = statusMap[bookingId];
      if (!selectedStatus) {
        setError('Please select a status first.');
        return;
      }

      await updateAdminBookingStatus(bookingId, { status: selectedStatus });
      setSuccessMessage('Booking status updated successfully.');
      await loadBookings();
    } catch (err) {
      setError('Unable to update booking status.');
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Booking Management
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}

      <Grid container spacing={3}>
        {bookings.map((booking) => {
          const bookingId = booking.adminBookingId ?? booking.AdminBookingId;

          return (
            <Grid item xs={12} key={bookingId}>
              <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
                <CardContent>
                  <Typography variant="h6" fontWeight={700}>
                    {booking.guestName ?? booking.GuestName}
                  </Typography>

                  <Typography variant="body1" sx={{ mt: 1 }}>
                    Hotel: <strong>{booking.hotelName ?? booking.HotelName}</strong>
                  </Typography>
                  <Typography variant="body2">
                    Room: {booking.roomTypeName ?? booking.RoomTypeName}
                  </Typography>
                  <Typography variant="body2">
                    Email: {booking.guestEmail ?? booking.GuestEmail}
                  </Typography>
                  <Typography variant="body2">
                    Amount: ₹ {booking.totalAmount ?? booking.TotalAmount}
                  </Typography>
                  <Typography variant="body2">
                    Payment: {booking.paymentMethod ?? booking.PaymentMethod}
                  </Typography>
                  <Typography variant="body2">
                    Transaction: {booking.transactionId ?? booking.TransactionId}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    Current Status: <StatusBadge status={booking.status ?? booking.Status} />
                  </Typography>

                  <Box display="flex" gap={2} flexWrap="wrap">
                    <TextField
                      select
                      label="Update Status"
                      size="small"
                      sx={{ minWidth: 220 }}
                      value={statusMap[bookingId] || ''}
                      onChange={(e) => handleStatusChange(bookingId, e.target.value)}
                    >
                      <MenuItem value="Confirmed">Confirmed</MenuItem>
                      <MenuItem value="CheckedIn">CheckedIn</MenuItem>
                      <MenuItem value="CheckedOut">CheckedOut</MenuItem>
                      <MenuItem value="Completed">Completed</MenuItem>
                      <MenuItem value="Cancelled">Cancelled</MenuItem>
                      <MenuItem value="RefundRequested">RefundRequested</MenuItem>
                      <MenuItem value="Refunded">Refunded</MenuItem>
                    </TextField>

                    <Button
                      variant="contained"
                      onClick={() => handleUpdateStatus(bookingId)}
                    >
                      Update Status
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
