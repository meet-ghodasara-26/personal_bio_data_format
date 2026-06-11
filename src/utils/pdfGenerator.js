import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDF = async (lang = 'en') => {
  const element = document.getElementById('biodata-root');
  if (!element) throw new Error('Biodata element not found');

  const filename = lang === 'gu' ? 'biodata-gujarati.pdf' : 'biodata-english.pdf';

  // Hide elements that should not appear in PDF
  const hideSelectors = [
    '#navbar', '#back-to-top', '#fab-bar', '#share-section', '.no-print'
  ];
  const hidden = [];
  hideSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      hidden.push({ el, display: el.style.display });
      el.style.display = 'none';
    });
  });

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#FDFAF5',
      logging: false,
      windowWidth: 1200,
    });

    // const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    const pdfWidth = pdf.internal.pageSize.getWidth();   // 210mm
    const pdfHeight = pdf.internal.pageSize.getHeight(); // 297mm
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = pdfWidth / imgWidth;
    const totalPdfHeight = imgHeight * ratio;

    let yOffset = 0;
    let pageCount = 0;

    while (yOffset < totalPdfHeight) {
      if (pageCount > 0) pdf.addPage();

      // Slice canvas per page
      const sliceHeight = Math.min(pdfHeight, totalPdfHeight - yOffset);
      const canvasSliceY = yOffset / ratio;
      const canvasSliceH = sliceHeight / ratio;

      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = imgWidth;
      pageCanvas.height = canvasSliceH;
      const ctx = pageCanvas.getContext('2d');
      ctx.drawImage(canvas, 0, canvasSliceY, imgWidth, canvasSliceH, 0, 0, imgWidth, canvasSliceH);

      const pageData = pageCanvas.toDataURL('image/jpeg', 0.95);
      pdf.addImage(pageData, 'JPEG', 0, 0, pdfWidth, sliceHeight);

      yOffset += pdfHeight;
      pageCount++;
    }

    pdf.save(filename);
  } finally {
    // Restore hidden elements
    hidden.forEach(({ el, display }) => { el.style.display = display; });
  }
};
