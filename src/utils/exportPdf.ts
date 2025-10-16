import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export async function exportMonthPdf(date: Date) {
  const root = document.querySelector('.app-main') as HTMLElement | null;
  if (!root) return;
  const canvas = await html2canvas(root, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imgProps = { width: pageWidth, height: (canvas.height * pageWidth) / canvas.width };
  let y = 0;
  if (imgProps.height < pageHeight) {
    pdf.addImage(imgData, 'PNG', 0, 0, imgProps.width, imgProps.height);
  } else {
    // paginate tall content
    let remainingHeight = imgProps.height;
    const sliceHeight = (canvas.width * pageHeight) / pageWidth;
    let position = 0;
    while (remainingHeight > 0) {
      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = canvas.width;
      pageCanvas.height = Math.min(sliceHeight, remainingHeight);
      const ctx = pageCanvas.getContext('2d')!;
      ctx.drawImage(canvas, 0, position, canvas.width, pageCanvas.height, 0, 0, pageCanvas.width, pageCanvas.height);
      const pageImg = pageCanvas.toDataURL('image/png');
      if (y > 0) pdf.addPage();
      pdf.addImage(pageImg, 'PNG', 0, 0, pageWidth, pageHeight);
      position += pageCanvas.height;
      remainingHeight -= pageCanvas.height;
      y += pageHeight;
    }
  }
  const ym = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  pdf.save(`MindTrack-${ym}.pdf`);
}


