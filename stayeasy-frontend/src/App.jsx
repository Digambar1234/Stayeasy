import AppRoutes from './app/AppRoutes';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import { Box } from '@mui/material';

function App() {
  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Navbar />
      <Box component="main" flexGrow={1}>
        <AppRoutes />
      </Box>
      <Footer />
    </Box>
  );
}

export default App;
