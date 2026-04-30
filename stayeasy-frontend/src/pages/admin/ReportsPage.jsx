import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Card,
  CardContent,
  Grid,
  Typography
} from '@mui/material';
import {
  getRevenueReport,
  getCancellationReport
} from '../../services/adminService';

export default function ReportsPage() {
  const [revenueReport, setRevenueReport] = useState([]);
  const [cancellationReport, setCancellationReport] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      setError('');
      const [revenueData, cancellationData] = await Promise.all([
        getRevenueReport(),
        getCancellationReport()
      ]);

      setRevenueReport(revenueData || []);
      setCancellationReport(cancellationData || []);
    } catch (err) {
      setError('Unable to load reports.');
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Reports
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: 3, height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Revenue Report
              </Typography>

              {!revenueReport.length ? (
                <Typography>No revenue data found.</Typography>
              ) : (
                revenueReport.map((item, index) => (
                  <Box
                    key={`${item.hotelName ?? item.HotelName}-${index}`}
                    sx={{ py: 1.5, borderBottom: '1px solid #e5e7eb' }}
                  >
                    <Typography fontWeight={600}>
                      {item.hotelName ?? item.HotelName}
                    </Typography>
                    <Typography variant="body2">
                      Total Bookings: {item.totalBookings ?? item.TotalBookings}
                    </Typography>
                    <Typography variant="body2">
                      Revenue: ₹ {item.revenue ?? item.Revenue}
                    </Typography>
                  </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: 3, height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Cancellation Report
              </Typography>

              {!cancellationReport.length ? (
                <Typography>No cancellation data found.</Typography>
              ) : (
                cancellationReport.map((item, index) => (
                  <Box
                    key={`${item.hotelName ?? item.HotelName}-${index}`}
                    sx={{ py: 1.5, borderBottom: '1px solid #e5e7eb' }}
                  >
                    <Typography fontWeight={600}>
                      {item.hotelName ?? item.HotelName}
                    </Typography>
                    <Typography variant="body2">
                      Cancelled Bookings: {item.cancelledBookings ?? item.CancelledBookings}
                    </Typography>
                  </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
