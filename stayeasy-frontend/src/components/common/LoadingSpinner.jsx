import { Box, CircularProgress, Typography } from '@mui/material';

export default function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      py={4}
    >
      <CircularProgress />
      <Typography variant="body2" color="text.secondary" mt={2}>
        {text}
      </Typography>
    </Box>
  );
}
