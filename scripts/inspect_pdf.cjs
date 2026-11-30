const { PDFDocument } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

async function checkPdf() {
  const filePath = path.join(__dirname, '..', 'public', 'offare-latter.pdf');
  const bytes = fs.readFileSync(filePath);
  const pdfDoc = await PDFDocument.load(bytes);
  console.log('Page count:', pdfDoc.getPageCount());
  pdfDoc.getPages().forEach((p, idx) => {
    const { width, height } = p.getSize();
    console.log('Page ' + (idx + 1) + ': ' + width + ' x ' + height);
  });
}
checkPdf().catch(console.error);
