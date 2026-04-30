import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography
} from '@mui/material';
import { getAllUsers, updateUserStatus } from '../../services/adminService';

export default function UsersManagementPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setError('');
      const data = await getAllUsers();
      setUsers(data || []);
    } catch (err) {
      setError('Unable to load users.');
    }
  };

  const handleToggleStatus = async (user) => {
    try {
      setError('');
      setSuccessMessage('');

      const currentStatus = user.status ?? user.Status;
      const userId = user.userId ?? user.UserId;
      const isCurrentlyActive = currentStatus === 'Active';

      await updateUserStatus(userId, {
        isActive: !isCurrentlyActive
      });

      setSuccessMessage('User status updated successfully.');
      await loadUsers();
    } catch (err) {
      setError('Unable to update user status.');
    }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Users Management
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}

      <Grid container spacing={3}>
        {users.map((user) => {
          const userId = user.userId ?? user.UserId;
          const firstName = user.firstName ?? user.FirstName;
          const lastName = user.lastName ?? user.LastName;
          const email = user.email ?? user.Email;
          const phoneNumber = user.phoneNumber ?? user.PhoneNumber;
          const role = user.role ?? user.Role;
          const status = user.status ?? user.Status;

          return (
            <Grid item xs={12} key={userId}>
              <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
                <CardContent>
                  <Typography variant="h6" fontWeight={700}>
                    {firstName} {lastName}
                  </Typography>

                  <Typography variant="body2">Email: {email}</Typography>
                  <Typography variant="body2">Phone: {phoneNumber}</Typography>
                  <Typography variant="body2">Role: {role}</Typography>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    Status: <strong>{status}</strong>
                  </Typography>

                  <Button
                    variant="contained"
                    color={status === 'Active' ? 'error' : 'success'}
                    onClick={() => handleToggleStatus(user)}
                  >
                    {status === 'Active' ? 'Deactivate' : 'Activate'}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
