import { useState } from 'react';
import { Box, Paper, Typography, Divider, Chip, Snackbar, Alert } from '@mui/material';
import LabelIcon from '@mui/icons-material/Label';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import LabelList from '../components/LabelList';
import LabelForm from '../components/LabelForm';
import Container from '../components/Container';
import { useLabels } from '../hooks/useGmailLabels';

const Dashboard = () => {
  const { deleteLabelMutation } = useLabels();
  const [selectedLabel, setSelectedLabel] = useState<{ id: string; name: string } | undefined>(undefined);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' | 'info' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const handleEdit = (label: { id: string; name: string }) => {
    setSelectedLabel(label);
  };

  const handleDelete = (labelId: string) => {
    deleteLabelMutation.mutate(labelId, {
      onSuccess: () => {
        setSnackbar({ open: true, message: 'Label deleted successfully!', severity: 'success' });
      },
      onError: () => {
        setSnackbar({ open: true, message: 'Failed to delete label', severity: 'error' });
      },
    });
  };

  const handleFormSuccess = () => {
    if (selectedLabel) {
      setSnackbar({ open: true, message: 'Label updated successfully!', severity: 'success' });
      setSelectedLabel(undefined);
    } else {
      setSnackbar({ open: true, message: 'Label created successfully!', severity: 'success' });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Container>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 2 }}>
          <LabelIcon sx={{ fontSize: 48, color: '#667eea' }} />
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              background: 'linear-gradient(135deg, #ffffffff 0%, #ffffffff 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Gmail Labels Manager
          </Typography>
        </Box>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
          Organize your emails with custom labels
        </Typography>
      </Box>

      <Paper
        elevation={8}
        sx={{
          p: 4,
          mb: 4,
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(10px)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.15)',
          }
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <LabelIcon color="primary" />
          <Typography variant="h5" component="h2" fontWeight={600}>
            Your Labels
          </Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />
        <LabelList handleEdit={handleEdit} handleDelete={handleDelete} />
      </Paper>

      <Paper
        elevation={8}
        sx={{
          p: 4,
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(10px)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.15)',
          }
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          {selectedLabel ? (
            <>
              <EditIcon color="primary" />
              <Typography variant="h5" component="h2" fontWeight={600}>
                Edit Label
              </Typography>
              <Chip
                label={selectedLabel.name}
                color="primary"
                size="small"
                sx={{ ml: 1 }}
              />
            </>
          ) : (
            <>
              <AddIcon color="primary" />
              <Typography variant="h5" component="h2" fontWeight={600}>
                Create New Label
              </Typography>
            </>
          )}
        </Box>
        <Divider sx={{ mb: 3 }} />
        <LabelForm label={selectedLabel} onSuccess={handleFormSuccess} />
      </Paper>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{
            width: '100%',
            fontWeight: 600,
            fontSize: '0.95rem',
            borderRadius: 2,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Dashboard;
