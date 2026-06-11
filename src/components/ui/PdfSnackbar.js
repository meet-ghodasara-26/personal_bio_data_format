import React from 'react';
import { Snackbar, Alert } from '@mui/material';

const PdfSnackbar = ({ snackbar, onClose }) => (
  <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={onClose}
    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
    <Alert onClose={onClose} severity={snackbar.severity} variant="filled"
      sx={{
        borderRadius: '14px',
        fontFamily: 'Inter, sans-serif',
        fontWeight: 600,
        background: snackbar.severity === 'success'
          ? 'linear-gradient(135deg, #1A5C5A, #E8831A)' : undefined,
      }}>
      {snackbar.message}
    </Alert>
  </Snackbar>
);

export default PdfSnackbar;
