import { Chip } from '@mui/material';

export default function StatusBadge({ status }) {
  const normalized = String(status || '').toLowerCase();

  let color = 'warning';

  if (
    normalized.includes('confirmed') ||
    normalized.includes('active') ||
    normalized.includes('completed') ||
    normalized.includes('checkedin') ||
    normalized.includes('checkedout') ||
    normalized.includes('success')
  ) {
    color = 'success';
  } else if (
    normalized.includes('cancelled') ||
    normalized.includes('failed') ||
    normalized.includes('inactive') ||
    normalized.includes('refunded')
  ) {
    color = 'error';
  }

  return (
    <Chip 
      label={status || 'Unknown'} 
      color={color} 
      size="small" 
      sx={{ fontWeight: 700, borderRadius: 2 }} 
    />
  );
}
