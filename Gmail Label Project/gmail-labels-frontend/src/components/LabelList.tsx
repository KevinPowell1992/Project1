import { DataGrid, type GridCellParams } from '@mui/x-data-grid';
import { Button, CircularProgress, Box, Chip, Alert } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LabelIcon from '@mui/icons-material/Label';
import { useNavigate } from 'react-router-dom';
import { useLabels } from '../hooks/useGmailLabels';

interface LabelListProps {
  handleEdit: (label: { id: string; name: string }) => void;
  handleDelete: (labelId: string) => void;
}

const LabelList = ({ handleEdit, handleDelete }: LabelListProps) => {
  const { labels, isLoading, isError } = useLabels();
  const navigate = useNavigate();

  const columns = [
    {
      field: 'name',
      headerName: 'Label Name',
      flex: 1,
      minWidth: 200,
      renderCell: (params: GridCellParams) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <LabelIcon sx={{ fontSize: 20, color: 'primary.main' }} />
          <Chip
            label={params.value as string}
            size="small"
            sx={{
              fontWeight: 500,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              '&:hover': {
                background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
              },
            }}
          />
        </Box>
      ),
    },
    {
      field: 'action',
      headerName: 'Actions',
      width: 250,
      sortable: false,
      renderCell: (params: GridCellParams) => (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            onClick={() => handleEdit({ id: params.row.id, name: params.row.name })}
            variant="contained"
            color="primary"
            size="small"
            startIcon={<EditIcon />}
            sx={{
              textTransform: 'none',
              borderRadius: 2,
              px: 2,
              fontWeight: 600,
              boxShadow: '0 2px 8px rgba(25, 118, 210, 0.3)',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(25, 118, 210, 0.4)',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Edit
          </Button>
          <Button
            onClick={() => handleDelete(params.row.id)}
            variant="contained"
            color="error"
            size="small"
            startIcon={<DeleteIcon />}
            sx={{
              textTransform: 'none',
              borderRadius: 2,
              px: 2,
              fontWeight: 600,
              boxShadow: '0 2px 8px rgba(220, 0, 78, 0.3)',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 12px rgba(220, 0, 78, 0.4)',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Delete
          </Button>
        </Box>
      ),
    },
  ];

  if (isLoading) {
    return (
      <Box className="loader">
        <CircularProgress size={60} thickness={4} />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error" sx={{ borderRadius: 2 }}>
        Error fetching labels. Please try again later.
      </Alert>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      <DataGrid
        rows={labels?.map((label) => ({
          id: label.id,
          name: label.name,
        })) || []}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 5 },
          },
        }}
        pageSizeOptions={[5, 10, 25]}
        autoHeight
        disableRowSelectionOnClick
        onRowClick={(params) => navigate(`/label/${params.id}`)}
        sx={{
          border: 'none',
          '& .MuiDataGrid-cell': {
            borderColor: '#f0f0f0',
            py: 2,
          },
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: '#f8f9fa',
            borderRadius: '8px 8px 0 0',
            fontWeight: 700,
            fontSize: '0.95rem',
            color: 'primary.main',
          },
          '& .MuiDataGrid-row': {
            cursor: 'pointer',
            '&:hover': {
              backgroundColor: '#f5f7fa',
              transform: 'scale(1.01)',
              transition: 'all 0.2s ease',
            },
          },
          '& .MuiDataGrid-footerContainer': {
            borderTop: '2px solid #f0f0f0',
            backgroundColor: '#f8f9fa',
            borderRadius: '0 0 8px 8px',
          },
        }}
      />
    </Box>
  );
};

export default LabelList;
