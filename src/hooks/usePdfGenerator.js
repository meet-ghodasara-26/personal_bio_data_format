import { useState, useCallback } from 'react';
import { generatePDF } from '../utils/pdfGenerator';

export const usePdfGenerator = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const downloadPDF = useCallback(async (lang = 'en') => {
    setIsGenerating(true);
    try {
      await generatePDF(lang);
      setSnackbar({ open: true, message: lang === 'en' ? 'PDF Downloaded Successfully!' : 'PDF સફળતાપૂર્વક ડાઉનલોડ!', severity: 'success' });
    } catch (err) {
      console.error('PDF generation error:', err);
      setSnackbar({ open: true, message: lang === 'en' ? 'Failed to generate PDF. Please try again.' : 'PDF બનાવવામાં ભૂલ. ફરી પ્રયાસ કરો.', severity: 'error' });
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const closeSnackbar = useCallback(() => {
    setSnackbar(prev => ({ ...prev, open: false }));
  }, []);

  return { isGenerating, snackbar, downloadPDF, closeSnackbar };
};
