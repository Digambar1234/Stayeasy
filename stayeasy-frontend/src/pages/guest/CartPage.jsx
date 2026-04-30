import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  Typography,
  Container,
  IconButton
} from '@mui/material';
import { addToCart, getCart, removeCartItem } from '../../services/bookingService';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';

export default function CartPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const hotel = location.state?.hotel;
  const room = location.state?.room;

  useEffect(() => {
    if (hotel && room) {
      handleAddIncomingRoom();
    } else {
      loadCart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAddIncomingRoom = async () => {
    try {
      setLoading(true);
      setError('');
      setSuccessMessage('');

      await addToCart({
        hotelId: hotel.hotelId ?? hotel.HotelId,
        roomTypeId: room.roomTypeId ?? room.RoomTypeId,
        hotelName: hotel.name ?? hotel.Name,
        roomTypeName: room.name ?? room.Name,
        checkInDate: '2026-04-15T00:00:00',
        checkOutDate: '2026-04-18T00:00:00',
        guests: 2,
        priceSnapshot: room.pricePerNight ?? room.PricePerNight
      });

      setSuccessMessage('Room added to cart successfully.');
      await loadCart();
      navigate('/guest/cart', { replace: true });
    } catch {
      setError('Unable to add room to cart.');
    } finally {
      setLoading(false);
    }
  };

  const loadCart = async () => {
    try {
      const data = await getCart();
      setCart(data);
    } catch {
      setError('Unable to load cart.');
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await removeCartItem(itemId);
      await loadCart();
    } catch {
      setError('Unable to remove cart item.');
    }
  };

  const handleCheckout = () => {
    navigate('/guest/checkout');
  };

  return (
    <Box sx={{ bgcolor: 'background.default', pt: 4, pb: 10, minHeight: '100vh' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={800} mb={1}>
          Review your trip
        </Typography>
        <Typography variant="h6" color="text.secondary" fontWeight={500} mb={4}>
          Confirm your booking details before checking out
        </Typography>

        {loading && <Typography mb={2}>Processing...</Typography>}
        {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}
        {successMessage && <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>{successMessage}</Alert>}

        {!cart || !(cart.items ?? cart.Items) || (cart.items ?? cart.Items).length === 0 ? (
          <Box textAlign="center" py={10}>
            <Typography variant="h5" color="text.secondary" fontWeight={600}>
              Your cart is empty.
            </Typography>
            <Button variant="contained" sx={{ mt: 3, borderRadius: 999 }} onClick={() => navigate('/guest/search')}>
              Explore Hotels
            </Button>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {/* Cart Items */}
            <Grid item xs={12} md={8}>
              {(cart.items ?? cart.Items).map((item) => (
                <Card key={item.cartItemId ?? item.CartItemId} sx={{ mb: 3, borderRadius: 4, overflow: 'visible' }}>
                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                      <Box>
                        <Typography variant="h5" fontWeight={800} mb={0.5}>
                          {item.hotelName ?? item.HotelName}
                        </Typography>
                        <Typography variant="body1" color="text.secondary" fontWeight={500}>
                          {item.roomTypeName ?? item.RoomTypeName}
                        </Typography>
                      </Box>
                      <IconButton onClick={() => handleRemove(item.cartItemId ?? item.CartItemId)} color="error" sx={{ bgcolor: 'error.50' }}>
                        <DeleteOutlineIcon />
                      </IconButton>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    <Grid container spacing={3} mb={3}>
                      <Grid item xs={12} sm={6}>
                        <Box display="flex" gap={2}>
                          <CalendarTodayOutlinedIcon color="action" />
                          <Box>
                            <Typography variant="subtitle2" fontWeight={700}>Dates</Typography>
                            <Typography variant="body2" color="text.secondary">
                              {new Date(item.checkInDate ?? item.CheckInDate).toLocaleDateString()} – {new Date(item.checkOutDate ?? item.CheckOutDate).toLocaleDateString()}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" display="block">
                              ({item.nights ?? item.Nights} nights)
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Box display="flex" gap={2}>
                          <PersonOutlineOutlinedIcon color="action" />
                          <Box>
                            <Typography variant="subtitle2" fontWeight={700}>Guests</Typography>
                            <Typography variant="body2" color="text.secondary">
                              {item.guests ?? item.Guests} guests
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>

                    <Box bgcolor="grey.50" p={2} borderRadius={3} display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" color="text.secondary">
                        ${item.priceSnapshot ?? item.PriceSnapshot} x {item.nights ?? item.Nights} nights
                      </Typography>
                      <Typography variant="h6" color="primary.main" fontWeight={800}>
                        ${item.subtotal ?? item.Subtotal}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Grid>

            {/* Order Summary */}
            <Grid item xs={12} md={4}>
              <Box sx={{ position: { md: 'sticky' }, top: 100 }}>
                <Card sx={{ borderRadius: 4, bgcolor: '#ffffff' }}>
                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Typography variant="h5" fontWeight={800} mb={3}>
                      Price details
                    </Typography>

                    <Box display="flex" justifyContent="space-between" mb={2} color="text.secondary">
                      <Typography>Subtotal</Typography>
                      <Typography>${cart.totalAmount ?? cart.TotalAmount}</Typography>
                    </Box>
                    <Box display="flex" justifyContent="space-between" mb={2} color="text.secondary">
                      <Typography>Taxes & Fees</Typography>
                      <Typography>$0.00</Typography>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    <Box display="flex" justifyContent="space-between" mb={3}>
                      <Typography variant="h6" fontWeight={800}>Total (USD)</Typography>
                      <Typography variant="h6" fontWeight={800} color="primary.main">
                        ${cart.totalAmount ?? cart.TotalAmount}
                      </Typography>
                    </Box>

                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      sx={{ py: 2, fontSize: '1.1rem', borderRadius: 2 }}
                      onClick={handleCheckout}
                    >
                      Proceed to Checkout
                    </Button>
                  </CardContent>
                </Card>
              </Box>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
}
