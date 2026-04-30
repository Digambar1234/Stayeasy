import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Alert,
  Divider,
} from '@mui/material';
import { loginUser, sendOtp, verifyOtp, resendOtp } from '../../services/authService';
import { setToken } from '../../utils/token';
import { setRole, setUserInfo } from '../../utils/role';

export default function LoginPage() {
  const navigate = useNavigate();

  // Mode: 'password' or 'otp'
  const [loginMode, setLoginMode] = useState('password');

  // Standard Login State
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // OTP Login State
  const [otpStep, setOtpStep] = useState(1); // 1 = enter email, 2 = enter otp
  const [otpData, setOtpData] = useState({
    emailOrPhone: '',
    otp: ''
  });
  const [resendTimer, setResendTimer] = useState(0);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => setResendTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleOtpChange = (e) => {
    setOtpData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleAuthSuccess = (response) => {
    const isSuccess = response.isSuccess ?? response.IsSuccess;
    const token = response.token ?? response.Token;
    const role = response.role ?? response.Role;
    const fullName = response.fullName ?? response.FullName;
    const email = response.email ?? response.Email;

    setToken(token);
    setRole(role);
    setUserInfo({ fullName, email, role });

    navigate(role === 'Admin' ? '/admin/dashboard' : '/guest/search');
  };

  const handleStandardSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      setLoading(true);
      const response = await loginUser(formData);
      
      if (!(response.isSuccess ?? response.IsSuccess)) {
        setError(response.message || response.Message || 'Login failed.');
        return;
      }
      
      handleAuthSuccess(response);
    } catch (err) {
      setError(err?.response?.data?.message || err?.response?.data?.Message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      setLoading(true);
      const response = await sendOtp({ emailOrPhone: otpData.emailOrPhone });
      setSuccess('OTP sent successfully! Please check your email/phone.');
      setOtpStep(2);
      setResendTimer(30);
    } catch (err) {
      setError(err?.response?.data?.message || err?.response?.data?.Message || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setError('');
    setSuccess('');

    try {
      setLoading(true);
      const response = await resendOtp({ emailOrPhone: otpData.emailOrPhone });
      setSuccess('OTP resent successfully!');
      setResendTimer(30);
    } catch (err) {
      setError(err?.response?.data?.message || err?.response?.data?.Message || 'Failed to resend OTP. Please wait.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      setLoading(true);
      const response = await verifyOtp({ 
        emailOrPhone: otpData.emailOrPhone, 
        otp: otpData.otp 
      });
      
      if (!(response.isSuccess ?? response.IsSuccess)) {
        setError(response.message || response.Message || 'Invalid OTP.');
        return;
      }
      
      handleAuthSuccess(response);
    } catch (err) {
      setError(err?.response?.data?.message || err?.response?.data?.Message || 'Invalid or expired OTP.');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = (mode) => {
    setLoginMode(mode);
    setError('');
    setSuccess('');
    setOtpStep(1);
    setOtpData({ emailOrPhone: '', otp: '' });
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="72vh">
      <Card className="soft-card" sx={{ width: 450 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" fontWeight={800} mb={1}>
            Welcome Back
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={3}>
            Login to continue your StayEasy journey
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

          {loginMode === 'password' && (
            <form onSubmit={handleStandardSubmit}>
              <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                margin="normal"
                value={formData.email}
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
                {loading ? 'Logging in...' : 'Login'}
              </Button>
            </form>
          )}

          {loginMode === 'otp' && otpStep === 1 && (
            <form onSubmit={handleSendOtp}>
              <TextField
                fullWidth
                label="Email or Phone Number"
                name="emailOrPhone"
                margin="normal"
                value={otpData.emailOrPhone}
                onChange={handleOtpChange}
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
                {loading ? 'Sending Request...' : 'Send OTP'}
              </Button>
            </form>
          )}

          {loginMode === 'otp' && otpStep === 2 && (
            <form onSubmit={handleVerifyOtp}>
              <TextField
                fullWidth
                label="Enter 6-Digit OTP"
                name="otp"
                inputProps={{ maxLength: 6 }}
                margin="normal"
                value={otpData.otp}
                onChange={handleOtpChange}
                required
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3, mb: 1, borderRadius: 999, py: 1.3 }}
                disabled={loading || !otpData.otp}
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </Button>
              <Button
                fullWidth
                variant="text"
                color="secondary"
                onClick={handleResendOtp}
                disabled={resendTimer > 0 || loading}
              >
                {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP'}
              </Button>
            </form>
          )}

          <Box mt={3} mb={3}>
            <Divider>OR</Divider>
          </Box>

          {loginMode === 'password' ? (
            <Button 
                fullWidth 
                variant="outlined" 
                onClick={() => toggleMode('otp')}
                sx={{ borderRadius: 999, py: 1 }}
            >
              Login with OTP
            </Button>
          ) : (
            <Button 
                fullWidth 
                variant="outlined" 
                onClick={() => toggleMode('password')}
                sx={{ borderRadius: 999, py: 1 }}
            >
              Login with Password
            </Button>
          )}

          <Typography variant="body2" mt={3} align="center">
            Don&apos;t have an account? <Link to="/auth/signup">Create one</Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
