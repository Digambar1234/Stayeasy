import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Alert
} from '@mui/material';
import { signupUser } from '../../services/authService';
import { setToken } from '../../utils/token';
import { setRole, setUserInfo } from '../../utils/role';

export default function SignupPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    try {
      setLoading(true);

      const response = await signupUser(formData);

      const isSuccess = response.isSuccess ?? response.IsSuccess;
      const token = response.token ?? response.Token;
      const role = response.role ?? response.Role;
      const fullName = response.fullName ?? response.FullName;
      const email = response.email ?? response.Email;
      const message = response.message ?? response.Message;

      if (!isSuccess) {
        setError(message || 'Signup failed.');
        return;
      }

      setToken(token);
      setRole(role);
      setUserInfo({ fullName, email, role });
      setSuccessMessage('Account created successfully.');

      setTimeout(() => {
        navigate('/guest/search');
      }, 800);
    } catch (err) {
      setError(err?.response?.data?.message || err?.response?.data?.Message || 'Signup failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="75vh">
      <Card className="soft-card" sx={{ width: 560 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" fontWeight={800} mb={1}>
            Create Account
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={3}>
            Join StayEasy and start booking smarter
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}

          <form onSubmit={handleSubmit}>
            <Box display="grid" gridTemplateColumns={{ xs: '1fr', md: '1fr 1fr' }} gap={2}>
              <TextField
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                fullWidth
              />
              <TextField
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                fullWidth
              />
            </Box>

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              margin="normal"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <TextField
              fullWidth
              label="Phone Number"
              name="phoneNumber"
              margin="normal"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              margin="normal"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 3, borderRadius: 999, py: 1.3 }}
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <Typography variant="body2" mt={3}>
            Already have an account? <Link to="/auth/login">Login</Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
