import { useParams, useNavigate } from 'react-router-dom';
import { Box, Paper, Typography, Chip, Button, Divider, CircularProgress } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LabelIcon from '@mui/icons-material/Label';
import InfoIcon from '@mui/icons-material/Info';
import Container from './Container';
import { useLabels } from '../hooks/useGmailLabels';

const LabelDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { labels, isLoading } = useLabels();

  if (isLoading) {
    return (
      <Container>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <CircularProgress size={60} thickness={4} />
        </Box>
      </Container>
    );
  }

  const label = labels?.find((l) => l.id === id);

  if (!label) {
    return (
      <Container>
        <Paper elevation={8} sx={{ p: 4, borderRadius: 4, textAlign: 'center' }}>
          <Typography variant="h5" color="error">
            Label not found
          </Typography>
          <Button
            variant="contained"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/')}
            sx={{ mt: 3 }}
          >
            Back to Dashboard
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container>
      <Button
        variant="outlined"
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/')}
        sx={{
          mb: 3,
          borderRadius: 2,
          textTransform: 'none',
          fontWeight: 600,
          color: 'white',
          borderColor: 'white',
          '&:hover': {
            transform: 'translateX(-4px)',
            transition: 'transform 0.2s ease',
            borderColor: 'white',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
          },
        }}
      >
        Back to Dashboard
      </Button>

      <Paper
        elevation={8}
        sx={{
          p: 5,
          borderRadius: 4,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <InfoIcon sx={{ fontSize: 40, color: 'primary.main' }} />
          <Typography variant="h4" component="h1" fontWeight={700}>
            Label Details
          </Typography>
        </Box>

        <Divider sx={{ mb: 4 }} />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
              border: '1px solid #e0e0e0',
            }}
          >
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
              Label ID
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontFamily: 'monospace',
                fontWeight: 600,
                color: '#2c3e50',
              }}
            >
              {label.id}
            </Typography>
          </Box>

          <Box
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)',
            }}
          >
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600, color: 'white' }}>
              Label Name
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <LabelIcon sx={{ fontSize: 32, color: 'white' }} />
              <Chip
                label={label.name}
                sx={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  py: 3,
                  px: 2,
                  height: 'auto',
                  background: 'white',
                  color: '#667eea',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                }}
              />
            </Box>
          </Box>

          <Box
            sx={{
              p: 3,
              borderRadius: 3,
              background: '#f8f9fa',
              border: '2px dashed #dee2e6',
            }}
          >
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
              Status
            </Typography>
            <Chip
              label="Active"
              color="success"
              sx={{
                fontWeight: 600,
                fontSize: '0.95rem',
              }}
            />
          </Box>
        </Box>

        <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/')}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1.2,
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Close
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate('/')}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1.2,
              textTransform: 'none',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 16px rgba(102, 126, 234, 0.4)',
              },
            }}
          >
            Edit Label
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default LabelDetails;
