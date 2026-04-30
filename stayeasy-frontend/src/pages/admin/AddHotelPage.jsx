import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, TextField, Button, Paper, Grid, Divider, 
  Chip, FormControl, InputLabel, Select, MenuItem, OutlinedInput,
  IconButton, Alert, CircularProgress, Switch, FormControlLabel,
  Snackbar, InputAdornment
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import SaveIcon from '@mui/icons-material/Save';
import { createHotel } from '../../services/adminService';
import { getAmenities } from '../../services/hotelService';
import { useNavigate } from 'react-router-dom';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const hotelTypes = ['Luxury', 'Budget', 'Resort', 'Villa', 'Apartment', 'Standard'];

export default function AddHotelPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [masterAmenities, setMasterAmenities] = useState([]);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    city: '',
    country: '',
    address: '',
    starRating: 3,
    pricePerNight: '',
    totalRooms: '',
    hotelType: '',
    contactNumber: '',
    email: '',
    checkInTime: '14:00',
    checkOutTime: '11:00',
    status: 'Active',
    amenityIds: [],
    imageUrls: [''],
    primaryImageUrl: ''
  });

  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    fetchAmenities();
  }, []);

  const fetchAmenities = async () => {
    try {
      const data = await getAmenities();
      setMasterAmenities(data);
    } catch (err) {
      console.error('Failed to load amenities', err);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name) errors.name = 'Hotel name is required';
    if (!formData.city) errors.city = 'City is required';
    if (!formData.address) errors.address = 'Address is required';
    
    if (!formData.pricePerNight || formData.pricePerNight <= 0) errors.pricePerNight = 'Valid price is required';
    if (!formData.totalRooms || formData.totalRooms <= 0) errors.totalRooms = 'Valid room count is required';
    
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Invalid email format';
    }
    
    if (formData.contactNumber && formData.contactNumber.length < 5) {
      errors.contactNumber = 'Phone number is too short';
    }
    
    const validImages = formData.imageUrls.filter(u => u.trim() !== '');
    if (validImages.length === 0) {
      errors.images = 'At least one valid image URL is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleAmenitiesChange = (event) => {
    const { target: { value } } = event;
    setFormData(prev => ({ ...prev, amenityIds: typeof value === 'string' ? value.split(',') : value }));
  };

  const handleImageChange = (index, value) => {
    const newImages = [...formData.imageUrls];
    newImages[index] = value;
    setFormData(prev => ({ ...prev, imageUrls: newImages, primaryImageUrl: newImages[0] }));
    if (formErrors.images) setFormErrors(prev => ({ ...prev, images: '' }));
  };

  const addImageUrl = () => {
    setFormData(prev => ({ ...prev, imageUrls: [...prev.imageUrls, ''] }));
  };

  const removeImage = (index) => {
    const newImages = formData.imageUrls.filter((_, i) => i !== index);
    setFormData(prev => ({ 
      ...prev, 
      imageUrls: newImages.length > 0 ? newImages : [''],
      primaryImageUrl: newImages.length > 0 ? newImages[0] : ''
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setErrorMsg('');
    try {
      const validImages = formData.imageUrls.filter(u => u.trim() !== '');
      const payload = {
        ...formData,
        pricePerNight: parseFloat(formData.pricePerNight),
        totalRooms: parseInt(formData.totalRooms, 10),
        imageUrls: validImages,
        primaryImageUrl: validImages[0]
      };

      await createHotel(payload);
      setSuccessMsg('Hotel added successfully!');
      setTimeout(() => navigate('/admin/hotels'), 2000);
    } catch (err) {
      console.error(err);
      setErrorMsg(err.response?.data?.message || 'Failed to add hotel. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 1000, margin: 'auto', mb: 8 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">Add New Hotel</Typography>
        <FormControlLabel
          control={
            <Switch 
              checked={formData.status === 'Active'}
              onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.checked ? 'Active' : 'Draft' }))}
              color="success"
            />
          }
          label={formData.status === 'Active' ? "Published (Active)" : "Draft Mode"}
        />
      </Box>

      {errorMsg && <Alert severity="error" sx={{ mb: 3 }}>{errorMsg}</Alert>}
      
      <form onSubmit={handleSubmit}>
        <Paper elevation={2} sx={{ p: 4, mb: 4, borderRadius: 3 }}>
          <Typography variant="h6" color="primary" gutterBottom>1. Basic Information</Typography>
          <Divider sx={{ mb: 3 }} />
          
          <Grid container spacing={3}>
            <Grid item xs={12} sm={8}>
              <TextField
                fullWidth
                label="Hotel Name *"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={!!formErrors.name}
                helperText={formErrors.name}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
                <InputLabel>Hotel Type</InputLabel>
                <Select
                  name="hotelType"
                  value={formData.hotelType}
                  onChange={handleChange}
                  input={<OutlinedInput label="Hotel Type" />}
                >
                  {hotelTypes.map(type => (
                    <MenuItem key={type} value={type}>{type}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
        </Paper>

        <Paper elevation={2} sx={{ p: 4, mb: 4, borderRadius: 3 }}>
          <Typography variant="h6" color="primary" gutterBottom>2. Location Details</Typography>
          <Divider sx={{ mb: 3 }} />
          
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="City *"
                name="city"
                value={formData.city}
                onChange={handleChange}
                error={!!formErrors.city}
                helperText={formErrors.city}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Country"
                name="country"
                value={formData.country}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Full Address *"
                name="address"
                value={formData.address}
                onChange={handleChange}
                error={!!formErrors.address}
                helperText={formErrors.address}
              />
            </Grid>
          </Grid>
        </Paper>

        <Paper elevation={2} sx={{ p: 4, mb: 4, borderRadius: 3 }}>
          <Typography variant="h6" color="primary" gutterBottom>3. Pricing & Capacity</Typography>
          <Divider sx={{ mb: 3 }} />
          
          <Grid container spacing={3}>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Starting Price Per Night *"
                name="pricePerNight"
                type="number"
                InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
                value={formData.pricePerNight}
                onChange={handleChange}
                error={!!formErrors.pricePerNight}
                helperText={formErrors.pricePerNight || "Used for listing display"}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Total Rooms *"
                name="totalRooms"
                type="number"
                value={formData.totalRooms}
                onChange={handleChange}
                error={!!formErrors.totalRooms}
                helperText={formErrors.totalRooms}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
                <InputLabel>Star Rating</InputLabel>
                <Select
                  name="starRating"
                  value={formData.starRating}
                  onChange={handleChange}
                  input={<OutlinedInput label="Star Rating" />}
                >
                  {[1,2,3,4,5].map(stars => (
                    <MenuItem key={stars} value={stars}>{stars} Stars</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        <Paper elevation={2} sx={{ p: 4, mb: 4, borderRadius: 3 }}>
          <Typography variant="h6" color="primary" gutterBottom>4. Contact & Timing</Typography>
          <Divider sx={{ mb: 3 }} />
          
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Contact Number"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                error={!!formErrors.contactNumber}
                helperText={formErrors.contactNumber}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Contact Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={!!formErrors.email}
                helperText={formErrors.email}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Check-in Time"
                name="checkInTime"
                type="time"
                value={formData.checkInTime}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Check-out Time"
                name="checkOutTime"
                type="time"
                value={formData.checkOutTime}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </Paper>

        <Paper elevation={2} sx={{ p: 4, mb: 4, borderRadius: 3 }}>
          <Typography variant="h6" color="primary" gutterBottom>5. Amenities & Facilities</Typography>
          <Divider sx={{ mb: 3 }} />
          
          <FormControl fullWidth>
            <InputLabel id="amenities-label">Select Amenities</InputLabel>
            <Select
              labelId="amenities-label"
              multiple
              value={formData.amenityIds}
              onChange={handleAmenitiesChange}
              input={<OutlinedInput label="Select Amenities" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => {
                    const am = masterAmenities.find(m => m.id === value);
                    return <Chip key={value} label={am?.name || value} color="primary" variant="outlined" />;
                  })}
                </Box>
              )}
              MenuProps={MenuProps}
            >
              {masterAmenities.map((am) => (
                <MenuItem key={am.id} value={am.id}>
                  {am.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Paper>

        <Paper elevation={2} sx={{ p: 4, mb: 4, borderRadius: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" color="primary">6. Images & Media</Typography>
            <Button startIcon={<AddPhotoAlternateIcon />} onClick={addImageUrl} variant="outlined" size="small">
              Add Image
            </Button>
          </Box>
          <Divider sx={{ mb: 3 }} />
          
          {formErrors.images && <Alert severity="error" sx={{ mb: 2 }}>{formErrors.images}</Alert>}

          {formData.imageUrls.map((url, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'flex-start' }}>
              <TextField
                fullWidth
                label={`Image URL ${index === 0 ? '(Primary)' : ''}`}
                value={url}
                onChange={(e) => handleImageChange(index, e.target.value)}
                placeholder="https://example.com/hotel-image.jpg"
              />
              {index > 0 && (
                 <IconButton onClick={() => removeImage(index)} color="error" sx={{ mt: 1 }}>
                   <DeleteIcon />
                 </IconButton>
              )}
            </Box>
          ))}

          {formData.imageUrls[0] && (
            <Box sx={{ mt: 3 }}>
               <Typography variant="subtitle2" color="textSecondary" gutterBottom>Primary Image Preview:</Typography>
               <img 
                 src={formData.imageUrls[0]} 
                 alt="Preview" 
                 style={{ width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 8 }}
                 onError={(e) => { e.target.src = 'https://via.placeholder.com/800x400?text=Invalid+Image+URL'; }}
               />
            </Box>
          )}
        </Paper>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 4 }}>
          <Button variant="outlined" size="large" onClick={() => navigate('/admin/hotels')}>Cancel</Button>
          <Button 
            type="submit" 
            variant="contained" 
            size="large" 
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : <SaveIcon />}
          >
            {loading ? 'Saving...' : formData.status === 'Active' ? 'Publish Hotel' : 'Save as Draft'}
          </Button>
        </Box>
      </form>

      <Snackbar
        open={!!successMsg}
        autoHideDuration={3000}
        onClose={() => setSuccessMsg('')}
        message={successMsg}
      />
    </Box>
  );
}
