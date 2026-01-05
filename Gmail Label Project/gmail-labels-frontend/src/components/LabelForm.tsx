import { useState, useEffect } from 'react';
import { TextField, Button, CircularProgress, Box, InputAdornment } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import LabelIcon from '@mui/icons-material/Label';
import { useLabels } from '../hooks/useGmailLabels';
import { useForm, type SubmitHandler } from 'react-hook-form';

interface Label {
  id: string;
  name: string;
}

interface FormData {
  name: string;
}

interface LabelFormProps {
  label?: Label;
  onSuccess?: () => void;
}

const LabelForm = ({ label, onSuccess }: LabelFormProps) => {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const [labelName, setLabelName] = useState(label ? label.name : '');
  const { createLabelMutation, updateLabelMutation, isLoading } = useLabels();

  useEffect(() => {
    if (label) {
      setLabelName(label.name);
      reset({ name: label.name });
    } else {
      setLabelName('');
      reset({ name: '' });
    }
  }, [label, reset]);

  const onSubmitHandler: SubmitHandler<FormData> = (data) => {
    if (label) {
      updateLabelMutation.mutate({ labelId: label.id, labelName: data.name }, {
        onSuccess: () => {
          setLabelName('');
          reset({ name: '' });
          onSuccess?.();
        }
      });
    } else {
      createLabelMutation.mutate(data.name, {
        onSuccess: () => {
          setLabelName('');
          reset({ name: '' });
          onSuccess?.();
        }
      });
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmitHandler)}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
      }}
    >
      <TextField
        {...register('name', { required: 'Label Name is required' })}
        label="Label Name"
        variant="outlined"
        fullWidth
        value={labelName}
        onChange={(e) => setLabelName(e.target.value)}
        placeholder="Enter label name..."
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <LabelIcon color="primary" />
              </InputAdornment>
            ),
          },
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            '&:hover fieldset': {
              borderColor: 'primary.main',
              borderWidth: 2,
            },
            '&.Mui-focused fieldset': {
              borderWidth: 2,
            },
          },
        }}
      />
      <Button
        type="submit"
        color="primary"
        variant="contained"
        fullWidth
        disabled={isLoading || !labelName.trim()}
        startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : label ? <SaveIcon /> : <AddCircleIcon />}
        sx={{
          py: 1.5,
          borderRadius: 2,
          fontSize: '1rem',
          fontWeight: 600,
          textTransform: 'none',
          boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
          background: 'linear-gradient(135deg, #1976d2 0%, #115293 100%)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)',
            background: 'linear-gradient(135deg, #115293 0%, #0d3c6b 100%)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
          '&:disabled': {
            background: '#ccc',
            color: '#666',
          },
        }}
      >
        {isLoading ? 'Processing...' : label ? 'Update Label' : 'Create Label'}
      </Button>
    </Box>
  );
};

export default LabelForm;
