import { Box, Card, CardContent, Grid, Typography, Button } from '@mui/material';

const itineraryDays = [
  {
    day: 'Day 1',
    title: 'Arrival and Hotel Check-In',
    description: 'Reach hotel, complete check-in, and relax for the evening.'
  },
  {
    day: 'Day 2',
    title: 'City Tour',
    description: 'Explore top tourist places and local food spots.'
  },
  {
    day: 'Day 3',
    title: 'Shopping and Departure',
    description: 'Local shopping in the morning and checkout later.'
  }
];

export default function ItineraryPage() {
  return (
    <Box>
      <Typography className="section-title">
        Travel Itinerary
      </Typography>

      <Card className="soft-card" sx={{ mb: 4 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h5" fontWeight={800} mb={1}>
            Paris Trip Plan
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Linked with your upcoming hotel booking
          </Typography>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        {itineraryDays.map((item) => (
          <Grid item xs={12} md={4} key={item.day}>
            <Card className="soft-card" sx={{ height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="subtitle2" color="primary" fontWeight={700} mb={1}>
                  {item.day}
                </Typography>
                <Typography variant="h6" fontWeight={800} mb={1}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Button variant="contained" sx={{ mt: 4, borderRadius: 999 }}>
        Save Itinerary
      </Button>
    </Box>
  );
}
