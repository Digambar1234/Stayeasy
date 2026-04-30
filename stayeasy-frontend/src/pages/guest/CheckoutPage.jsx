import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  MenuItem,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
  Container,
  Divider
} from '@mui/material';
import { checkoutBooking, getCart, simulatePayment } from '../../services/bookingService';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';

const steps = ['Review', 'Guest Details', 'Address', 'Payment', 'Done'];

export default function CheckoutPage() {
  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState(0);
  const [cart, setCart] = useState(null);
  const [bookingId, setBookingId] = useState(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [guestDetails, setGuestDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    country: '',
    zip: ''
  });

  const [payment, setPayment] = useState({
    method: 'UPI',
    simulateSuccess: true
  });

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const data = await getCart();
      setCart(data);
    } catch (err) {
      setError('Unable to load cart for checkout.');
    }
  };

  const handleNext = async () => {
    setError('');
    setSuccessMessage('');

    try {
      if (activeStep === 3) {
        let finalBookingId = bookingId;

        if (!finalBookingId) {
          const checkoutResponse = await checkoutBooking();

          if (!(checkoutResponse.isSuccess ?? checkoutResponse.IsSuccess)) {
            setError(checkoutResponse.message ?? checkoutResponse.Message ?? 'Checkout failed.');
            return;
          }

          finalBookingId = checkoutResponse.bookingId ?? checkoutResponse.BookingId;
          setBookingId(finalBookingId);
        }

        const paymentResponse = await simulatePayment({
          bookingId: finalBookingId,
          method: payment.method,
          simulateSuccess: payment.simulateSuccess
        });

        if (!(paymentResponse.isSuccess ?? paymentResponse.IsSuccess)) {
          setError(paymentResponse.message ?? paymentResponse.Message ?? 'Payment failed.');
          return;
        }

        setSuccessMessage('Payment successful.');
        setActiveStep(4);

        setTimeout(() => {
          navigate(`/guest/booking-confirmation/${finalBookingId}`);
        }, 800);

        return;
      }

      setActiveStep((prev) => prev + 1);
    } catch (err) {
      setError(err?.response?.data?.message || 'Something went wrong during checkout.');
    }
  };

  const handleBack = () => {
    setError('');
    setSuccessMessage('');
    setActiveStep((prev) => prev - 1);
  };

  return (
    <Box sx={{ bgcolor: 'background.default', pt: 4, pb: 10, minHeight: '100vh' }}>
      <Container maxWidth="md">
        <Typography variant="h3" fontWeight={800} mb={4} textAlign="center">
          Secure Checkout
        </Typography>

        <Card sx={{ borderRadius: 4, p: { xs: 2, md: 4 }, mb: 4, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Card>

        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}
        {successMessage && <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>{successMessage}</Alert>}

        <Card sx={{ borderRadius: 4, boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }}>
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            {activeStep === 0 && (
              <Box>
                <Typography variant="h5" fontWeight={800} mb={3}>
                  Review your Booking
                </Typography>

                {!cart || !(cart.items ?? cart.Items)?.length ? (
                  <Typography>Your cart is empty.</Typography>
                ) : (
                  <>
                    {(cart.items ?? cart.Items).map((item) => (
                      <Box key={item.cartItemId ?? item.CartItemId} mb={3} p={3} borderRadius={3} bgcolor="grey.50">
                        <Typography variant="h6" fontWeight={700}>{item.hotelName ?? item.HotelName}</Typography>
                        <Typography color="text.secondary" mb={2}>{item.roomTypeName ?? item.RoomTypeName}</Typography>
                        <Divider sx={{ mb: 2 }} />
                        <Grid container spacing={2}>
                          <Grid item xs={6}>
                            <Typography variant="body2" color="text.secondary">Check-in / Check-out</Typography>
                            <Typography fontWeight={500}>
                              {new Date(item.checkInDate ?? item.CheckInDate).toLocaleDateString()} - {new Date(item.checkOutDate ?? item.CheckOutDate).toLocaleDateString()}
                            </Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="body2" color="text.secondary">Details</Typography>
                            <Typography fontWeight={500}>
                              {item.nights ?? item.Nights} nights, {item.guests ?? item.Guests} guests
                            </Typography>
                          </Grid>
                        </Grid>
                        <Box display="flex" justifyContent="space-between" mt={2} pt={2} borderTop="1px dashed #cbd5e1">
                          <Typography fontWeight={600}>Subtotal</Typography>
                          <Typography fontWeight={700}>${item.subtotal ?? item.Subtotal}</Typography>
                        </Box>
                      </Box>
                    ))}

                    <Box display="flex" justifyContent="space-between" mt={4} p={3} bgcolor="primary.50" borderRadius={3}>
                      <Typography variant="h5" fontWeight={700} color="primary.dark">
                        Grand Total
                      </Typography>
                      <Typography variant="h5" fontWeight={800} color="primary.main">
                        ${cart.totalAmount ?? cart.TotalAmount}
                      </Typography>
                    </Box>
                  </>
                )}
              </Box>
            )}

            {activeStep === 1 && (
              <Box>
                <Typography variant="h5" fontWeight={800} mb={3}>
                  Guest Details
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      value={guestDetails.fullName}
                      onChange={(e) => setGuestDetails((prev) => ({ ...prev, fullName: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      value={guestDetails.email}
                      onChange={(e) => setGuestDetails((prev) => ({ ...prev, email: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Phone"
                      value={guestDetails.phone}
                      onChange={(e) => setGuestDetails((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Special Requests (Optional)"
                      multiline
                      rows={3}
                      value={guestDetails.specialRequests}
                      onChange={(e) => setGuestDetails((prev) => ({ ...prev, specialRequests: e.target.value }))}
                    />
                  </Grid>
                </Grid>
              </Box>
            )}

            {activeStep === 2 && (
              <Box>
                <Typography variant="h5" fontWeight={800} mb={3}>
                  Billing Address
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Street Address"
                      value={address.street}
                      onChange={(e) => setAddress((prev) => ({ ...prev, street: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="City"
                      value={address.city}
                      onChange={(e) => setAddress((prev) => ({ ...prev, city: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="State"
                      value={address.state}
                      onChange={(e) => setAddress((prev) => ({ ...prev, state: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Country"
                      value={address.country}
                      onChange={(e) => setAddress((prev) => ({ ...prev, country: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="ZIP Code"
                      value={address.zip}
                      onChange={(e) => setAddress((prev) => ({ ...prev, zip: e.target.value }))}
                    />
                  </Grid>
                </Grid>
              </Box>
            )}

            {activeStep === 3 && (
              <Box>
                <Typography variant="h5" fontWeight={800} mb={3}>
                  Payment
                </Typography>

                <Grid container spacing={4}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      select
                      fullWidth
                      label="Payment Method"
                      value={payment.method}
                      onChange={(e) => setPayment((prev) => ({ ...prev, method: e.target.value }))}
                    >
                      <MenuItem value="UPI">UPI</MenuItem>
                      <MenuItem value="Credit Card">Credit Card</MenuItem>
                      <MenuItem value="Debit Card">Debit Card</MenuItem>
                      <MenuItem value="Net Banking">Net Banking</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      select
                      fullWidth
                      label="Simulation Result"
                      value={payment.simulateSuccess ? 'success' : 'failure'}
                      onChange={(e) =>
                        setPayment((prev) => ({
                          ...prev,
                          simulateSuccess: e.target.value === 'success'
                        }))
                      }
                    >
                      <MenuItem value="success">Simulate Success</MenuItem>
                      <MenuItem value="failure">Simulate Failure</MenuItem>
                    </TextField>
                  </Grid>
                </Grid>

                <Box mt={4} p={3} bgcolor="grey.50" borderRadius={3} display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="body1" color="text.secondary">Total to Pay</Typography>
                  <Typography variant="h4" fontWeight={800}>
                    ${(cart?.totalAmount ?? cart?.TotalAmount) || 0}
                  </Typography>
                </Box>
              </Box>
            )}

            {activeStep === 4 && (
              <Box textAlign="center" py={4}>
                <CheckCircleOutlineIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
                <Typography variant="h4" fontWeight={800} color="success.main" mb={1}>
                  Booking Confirmed!
                </Typography>
                <Typography color="text.secondary">
                  Your payment was successful and your reservation is complete. Redirecting...
                </Typography>
              </Box>
            )}

            <Divider sx={{ my: 4 }} />

            <Box display="flex" justifyContent="space-between">
              <Button
                variant="outlined"
                size="large"
                sx={{ borderRadius: 2, px: 4 }}
                onClick={handleBack}
                disabled={activeStep === 0 || activeStep === 4}
              >
                Back
              </Button>

              {activeStep < 4 && (
                <Button 
                  variant="contained" 
                  size="large" 
                  sx={{ borderRadius: 2, px: 6 }} 
                  onClick={handleNext}
                >
                  {activeStep === 3 ? 'Pay Now' : 'Continue'}
                </Button>
              )}
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
