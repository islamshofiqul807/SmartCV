import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const downloadPDF = async (elementId, filename = 'resume') => {
  const el = document.getElementById(elementId);
  if (!el) throw new Error('CV element not found');

  // Remove transform scale temporarily for accurate capture
  const prevTransform = el.style.transform;
  const prevTransformOrigin = el.style.transformOrigin;
  el.style.transform = 'none';
  el.style.transformOrigin = 'unset';

  try {
    const canvas = await html2canvas(el, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      width: 794,        // Fixed A4 width at 96dpi
      height: el.scrollHeight,
      windowWidth: 794,
      windowHeight: el.scrollHeight,
    });

    const imgData = canvas.toDataURL('image/png', 1.0);
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageW = 210;
    const pageH = 297;
    const imgW = pageW;
    const imgH = (canvas.height * imgW) / canvas.width;

    let position = 0;
    let remaining = imgH;

    pdf.addImage(imgData, 'PNG', 0, position, imgW, imgH);
    remaining -= pageH;

    while (remaining > 0) {
      position -= pageH;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgW, imgH);
      remaining -= pageH;
    }

    pdf.save(`${filename}.pdf`);
  } finally {
    // Restore transform
    el.style.transform = prevTransform;
    el.style.transformOrigin = prevTransformOrigin;
  }
};
